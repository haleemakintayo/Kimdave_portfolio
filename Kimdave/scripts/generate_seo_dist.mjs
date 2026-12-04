import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DIST_ASSETS_DIR = path.join(DIST_DIR, 'assets');

function loadTsModule(relPath, mocks = {}) {
  const fullPath = path.join(ROOT, relPath);
  const source = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;

  const mod = { exports: {} };
  const customRequire = (specifier) => {
    if (specifier in mocks) return mocks[specifier];
    return {};
  };
  const fn = new Function('require', 'module', 'exports', transpiled);
  fn(customRequire, mod, mod.exports);
  return mod.exports;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(str) {
  return escapeHtml(str).replace(/'/g, '&apos;');
}

function toAbsoluteUrl(siteUrl, pathOrUrl) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = siteUrl.replace(/\/+$/, '');
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${clean}`;
}

function buildAssetMap() {
  const manifestPath = path.join(ROOT, 'scripts', 'curated_manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const distFiles = fs.existsSync(DIST_ASSETS_DIR) ? fs.readdirSync(DIST_ASSETS_DIR) : [];

  const assetUrlById = {};
  for (const project of manifest.projects) {
    for (const item of project.items) {
      const prefix = `${item.slug}-1600-`;
      const jpgMatch = distFiles.find((f) => f.startsWith(prefix) && f.endsWith('.jpg'));
      const webpMatch = distFiles.find((f) => f.startsWith(prefix) && f.endsWith('.webp'));
      const chosen = jpgMatch || webpMatch;
      if (chosen) {
        assetUrlById[item.id] = `/assets/${chosen}`;
      }
    }
  }
  return assetUrlById;
}

function injectRouteHeadAndNoscript(baseHtml, routeMeta) {
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(routeMeta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(routeMeta.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(routeMeta.canonicalUrl)}" />`
  );

  const metaReplacements = [
    ['property="og:type"', routeMeta.ogType || 'website'],
    ['property="og:url"', routeMeta.canonicalUrl],
    ['property="og:title"', routeMeta.title],
    ['property="og:description"', routeMeta.description],
    ['property="og:image"', routeMeta.ogImage],
    ['property="og:image:alt"', routeMeta.ogImageAlt],
    ['name="twitter:title"', routeMeta.title],
    ['name="twitter:description"', routeMeta.description],
    ['name="twitter:image"', routeMeta.ogImage],
  ];

  for (const [attr, value] of metaReplacements) {
    const regex = new RegExp(`<meta\\s+${attr}\\s+content="[^"]*"\\s*\\/?>`, 'i');
    html = html.replace(regex, `<meta ${attr} content="${escapeHtml(value)}" />`);
  }

  // Remove any previously injected JSON-LD block
  html = html.replace(/<script\s+type="application\/ld\+json"\s+data-seo-jsonld="true">[\s\S]*?<\/script>\s*/gi, '');

  const jsonLdScript = routeMeta.jsonLd
    ? `    <script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(routeMeta.jsonLd)}</script>\n`
    : '';
  html = html.replace('</head>', `${jsonLdScript}  </head>`);

  // Inject semantic noscript fallback inside body for non-JS crawlers
  html = html.replace(/<noscript data-seo-fallback="true">[\s\S]*?<\/noscript>\s*/gi, '');
  if (routeMeta.noscriptHtml) {
    const noscriptBlock = `    <noscript data-seo-fallback="true">\n${routeMeta.noscriptHtml}\n    </noscript>\n`;
    html = html.replace('<div id="root"></div>', `<div id="root"></div>\n${noscriptBlock}`);
  }

  return html;
}

function writeRouteHtml(routePath, html) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html, 'utf8');
    return;
  }
  const cleanRel = routePath.replace(/^\/+/, '');
  const targetDir = path.join(DIST_DIR, cleanRel);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ directory does not exist. Run vite build first.');
  }

  const assetUrlById = buildAssetMap();
  const { siteSettings } = loadTsModule('src/data/siteSettings.ts');
  const { services } = loadTsModule('src/data/services.ts');
  const { faqs } = loadTsModule('src/data/faqs.ts');
  const { projects } = loadTsModule('src/data/projects.ts', {
    './generated/curatedAssets': {
      toProjectImage: (id, opts = {}) => ({
        id,
        src: assetUrlById[id] || siteSettings.ogImagePath,
        lightboxJpg: assetUrlById[id] || siteSettings.ogImagePath,
        ...opts,
      }),
    },
  });

  const publishedProjects = projects.filter((p) => p.published);
  const siteUrl = siteSettings.siteUrl.replace(/\/+$/, '');
  const defaultOgImage = toAbsoluteUrl(siteUrl, siteSettings.ogImagePath);
  const todayIso = new Date().toISOString().split('T')[0];

  // 1. robots.txt (allows traditional + AI search crawlers)
  const robotsTxt = [
    '# Kim Dave Photography — Search & AI Crawler Access',
    'User-agent: *',
    'Allow: /',
    '',
    '# Traditional Search Engines',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    '# AI Search & Generative Answer Engines (GEO)',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: Claude-Web',
    'Allow: /',
    '',
    'User-agent: anthropic-ai',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');

  // 2. sitemap.xml (with image extensions)
  const staticUrls = [
    { path: '/', priority: '1.0', changefreq: 'weekly', image: defaultOgImage, imageTitle: siteSettings.businessName },
    { path: '/work', priority: '0.9', changefreq: 'weekly', image: defaultOgImage, imageTitle: 'Selected Photographic Work — Kim Dave Photography' },
    { path: '/about', priority: '0.8', changefreq: 'monthly', image: toAbsoluteUrl(siteUrl, assetUrlById['about-main'] || siteSettings.ogImagePath), imageTitle: `Portrait of ${siteSettings.founderName} (${siteSettings.brandName})` },
    { path: '/enquire', priority: '0.9', changefreq: 'monthly' },
    { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
  ];

  const sitemapEntries = [
    ...staticUrls.map((u) => {
      const imgBlock = u.image
        ? `\n    <image:image>\n      <image:loc>${escapeXml(u.image)}</image:loc>\n      <image:title>${escapeXml(u.imageTitle)}</image:title>\n    </image:image>`
        : '';
      return `  <url>\n    <loc>${escapeXml(toAbsoluteUrl(siteUrl, u.path))}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>${imgBlock}\n  </url>`;
    }),
    ...publishedProjects.map((project) => {
      const coverAbs = toAbsoluteUrl(siteUrl, project.coverImage.lightboxJpg || project.coverImage.src);
      return [
        '  <url>',
        `    <loc>${escapeXml(toAbsoluteUrl(siteUrl, `/work/${project.slug}`))}</loc>`,
        `    <lastmod>${todayIso}</lastmod>`,
        '    <changefreq>monthly</changefreq>',
        '    <priority>0.8</priority>',
        '    <image:image>',
        `      <image:loc>${escapeXml(coverAbs)}</image:loc>`,
        `      <image:title>${escapeXml(project.title)}</image:title>`,
        `      <image:caption>${escapeXml(project.coverImage.alt || project.summary)}</image:caption>`,
        '    </image:image>',
        '  </url>',
      ].join('\n');
    }),
  ];

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...sitemapEntries,
    '</urlset>',
    '',
  ].join('\n');

  const socialSameAs = (siteSettings.socialProfiles || [])
    .map((p) => p.url)
    .filter(Boolean);

  // 3. llms.txt (structured GEO source document for LLMs & AI search engines)
  const llmsTxt = [
    `# ${siteSettings.businessName}`,
    '',
    `> ${siteSettings.founderName} (${siteSettings.brandName}) is a Nigerian photographer, visual storyteller, and creative artist whose work sits at the intersection of creativity, technology, and human experience. As the creative behind ${siteSettings.businessName}, he works across documentary, portrait, wedding, lifestyle, and corporate photography across Lagos, Ogun State, Nigeria, and worldwide, while exploring digital art (@kimdavetoons), visual communication, and UI/UX design alongside a degree in Computer Science.`,
    '',
    '## Key Facts',
    `- **Photographer & Founder**: ${siteSettings.founderName} (${siteSettings.brandName})`,
    `- **Studio Name**: ${siteSettings.businessName}`,
    `- **Disciplines**: Documentary, portrait, wedding, lifestyle, convocation, and corporate photography; digital art, visual communication, and UI/UX design`,
    `- **Signature Quote**: "${siteSettings.personalQuote}"`,
    `- **Favourite Quote**: "${siteSettings.favouriteQuote.text}" — ${siteSettings.favouriteQuote.author}`,
    `- **Primary Coverage Areas**: Lagos State, Ogun State (including Ago-Iwoye / OOU), across Nigeria (Abuja, Ibadan, Port Harcourt), and international destination commissions`,
    `- **Official Website**: ${siteUrl}/`,
    '- **Social Profiles**:',
    ...(siteSettings.socialProfiles || []).map((p) => {
      const label = p.category ? `${p.platform} (${p.category})` : p.platform;
      return p.url ? `  - ${label}: ${p.handle} (${p.url})` : `  - ${label}: ${p.handle}`;
    }),
    `- **Booking & Enquiries**: ${siteUrl}/enquire (30-second interactive brief via WhatsApp, Instagram DM, or email; response ${siteSettings.responseExpectation.toLowerCase()})`,
    '- **Delivery Standards**: Curated preview galleries delivered within 48–72 hours; final colour-graded archives within 10–14 business days; 50% retainer secures confirmed shoot dates.',
    '',
    '## Core Pages',
    `- [Homepage](${siteUrl}/): Overview, selected work, services, process, and FAQs.`,
    `- [Selected Work Archive](${siteUrl}/work): Full index of ${publishedProjects.length} curated photography series.`,
    `- [About ${siteSettings.founderName}](${siteUrl}/about): Full biography, personal philosophy, studio portraits, and social profiles.`,
    `- [Book a Shoot / Enquire](${siteUrl}/enquire): Interactive 3-tap Shoot Brief Builder for instant WhatsApp, Instagram DM, or email availability checks.`,
    `- [Privacy Notice](${siteUrl}/privacy): Client image rights and direct-contact privacy policy.`,
    '',
    '## Photography Services',
    ...services.map(
      (s) => `- **${s.title}** (${s.categoryTag}): ${s.description} Typical inclusions: ${s.inclusions.join('; ')}.`
    ),
    '',
    `## Published Portfolio Series (${publishedProjects.length} Real Commissions)`,
    ...publishedProjects.map(
      (p) =>
        `- [${p.title}](${siteUrl}/work/${p.slug}) (${p.category}${p.details?.date ? `, ${p.details.date}` : ''}${p.details?.location ? ` — ${p.details.location}` : ''}): ${p.summary}`
    ),
    '',
    '## Frequently Asked Questions',
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, '']),
  ].join('\n');

  for (const dir of [DIST_DIR, PUBLIC_DIR]) {
    fs.writeFileSync(path.join(dir, 'robots.txt'), robotsTxt, 'utf8');
    fs.writeFileSync(path.join(dir, 'sitemap.xml'), sitemapXml, 'utf8');
    fs.writeFileSync(path.join(dir, 'llms.txt'), llmsTxt, 'utf8');
  }

  // 4. Shared Schema.org graph builders for static route HTML
  const basePersonAndBusiness = [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: siteSettings.businessName,
      description: siteSettings.tagline,
      inLanguage: 'en-NG',
      publisher: { '@id': `${siteUrl}/#business` },
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: siteSettings.founderName,
      alternateName: [siteSettings.brandName, siteSettings.businessName],
      jobTitle: 'Photographer, Visual Storyteller & Creative Artist',
      url: `${siteUrl}/about`,
      image: defaultOgImage,
      sameAs: socialSameAs.length ? socialSameAs : [siteSettings.instagramUrl],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lagos',
        addressRegion: 'Lagos State',
        addressCountry: 'NG',
      },
    },
    {
      '@type': ['ProfessionalService', 'LocalBusiness'],
      '@id': `${siteUrl}/#business`,
      name: siteSettings.businessName,
      alternateName: siteSettings.brandName,
      url: `${siteUrl}/`,
      image: defaultOgImage,
      founder: { '@id': `${siteUrl}/#person` },
      sameAs: socialSameAs.length ? socialSameAs : [siteSettings.instagramUrl],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lagos',
        addressRegion: 'Lagos State',
        addressCountry: 'NG',
      },
      areaServed: [
        { '@type': 'City', name: 'Lagos' },
        { '@type': 'AdministrativeArea', name: 'Ogun State' },
        { '@type': 'Country', name: 'Nigeria' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
    },
  ];

  const makeBreadcrumbs = (items) => ({
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(siteUrl, item.path),
    })),
  });

  const baseHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

  const routeConfigs = [
    {
      path: '/',
      title: 'Kim Dave Photography — Lagos & Ogun State Photographer | Weddings, Events & Editorial Portraits',
      description:
        'Kim Dave Photography by Ayinde David Oluwatimileyin — editorial portraits, Nigerian traditional weddings, university convocations, corporate events, naming ceremonies, and live concerts across Lagos, Ogun State, Nigeria & worldwide.',
      ogImage: defaultOgImage,
      ogImageAlt: 'Portrait photographed by Kim Dave Photography in Lagos, Nigeria',
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ...basePersonAndBusiness,
          {
            '@type': 'FAQPage',
            '@id': `${siteUrl}/#faq`,
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
      },
      noscriptHtml: `<main><h1>${escapeHtml(siteSettings.businessName)} — ${escapeHtml(siteSettings.tagline)}</h1><p>Led by ${escapeHtml(siteSettings.founderName)} in Lagos, Nigeria, covering Lagos, Ogun State, Nigeria, and worldwide across weddings, university convocations, corporate events, naming ceremonies, concerts, and editorial portraits.</p><ul>${publishedProjects.map((p) => `<li><a href="/work/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.summary)}</li>`).join('')}</ul></main>`,
    },
    {
      path: '/work',
      title: 'Selected Work — Weddings, Convocations & Events | Kim Dave Photography',
      description:
        'Explore curated photography series by Kim Dave (Ayinde David Oluwatimileyin): Nigerian traditional weddings, OOU 35th Convocation, naming ceremonies, live worship concerts, and editorial stories across Lagos and Ogun State.',
      ogImage: defaultOgImage,
      ogImageAlt: 'Selected Photographic Work by Kim Dave Photography',
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${siteUrl}/work#webpage`,
            url: `${siteUrl}/work`,
            name: `Selected Photographic Work | ${siteSettings.businessName}`,
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: publishedProjects.length,
              itemListElement: publishedProjects.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: p.title,
                url: toAbsoluteUrl(siteUrl, `/work/${p.slug}`),
              })),
            },
          },
          makeBreadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
          ]),
        ],
      },
      noscriptHtml: `<main><h1>Selected Photographic Work — ${escapeHtml(siteSettings.businessName)}</h1><ul>${publishedProjects.map((p) => `<li><a href="/work/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> (${escapeHtml(p.category)}): ${escapeHtml(p.summary)}</li>`).join('')}</ul></main>`,
    },
    {
      path: '/about',
      title: 'About Ayinde David Oluwatimileyin (Kim Dave) | Kim Dave Photography',
      description:
        'Meet Ayinde David Oluwatimileyin, the Lagos-based Nigerian photographer behind Kim Dave Photography—crafting editorial portraits, corporate events, weddings, convocations, and milestone stories across Lagos, Ogun State, Nigeria, and worldwide.',
      ogImage: toAbsoluteUrl(siteUrl, assetUrlById['about-main'] || siteSettings.ogImagePath),
      ogImageAlt: `Studio portrait of ${siteSettings.founderName} (${siteSettings.brandName})`,
      ogType: 'profile',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ...basePersonAndBusiness,
          {
            '@type': 'ProfilePage',
            '@id': `${siteUrl}/about#webpage`,
            url: `${siteUrl}/about`,
            name: `About ${siteSettings.founderName} (${siteSettings.brandName})`,
            mainEntity: { '@id': `${siteUrl}/#person` },
          },
          makeBreadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ],
      },
      noscriptHtml: `<main><h1>About ${escapeHtml(siteSettings.founderName)} (${escapeHtml(siteSettings.brandName)})</h1><p>Lagos-based Nigerian photographer covering editorial portraits, birthdays, corporate events, weddings, university convocations, concerts, and cultural celebrations across Lagos, Ogun State, Nigeria, and worldwide.</p></main>`,
    },
    {
      path: '/enquire',
      title: 'Book a Shoot & Check Availability | Kim Dave Photography',
      description:
        'Build a 30-second shoot brief and check availability directly with Kim Dave Photography via WhatsApp, Instagram DM (@kim.dave_photography), or email for weddings, convocations, portraits, and corporate events in Lagos, Ogun State & worldwide.',
      ogImage: defaultOgImage,
      ogImageAlt: 'Book a photography session with Kim Dave Photography',
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ContactPage',
            '@id': `${siteUrl}/enquire#webpage`,
            url: `${siteUrl}/enquire`,
            name: 'Book a Shoot & Check Availability | Kim Dave Photography',
          },
          makeBreadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Enquire', path: '/enquire' },
          ]),
        ],
      },
      noscriptHtml: `<main><h1>Book a Shoot — ${escapeHtml(siteSettings.businessName)}</h1><p>Check availability for weddings, convocations, portraits, corporate events, and concerts via WhatsApp, Instagram (${escapeHtml(siteSettings.instagramHandle)}), or email (${escapeHtml(siteSettings.email)}).</p></main>`,
    },
    {
      path: '/privacy',
      title: 'Privacy Notice | Kim Dave Photography',
      description: 'Privacy notice, image rights policy, and direct contact terms for Kim Dave Photography in Lagos, Nigeria.',
      ogImage: defaultOgImage,
      ogImageAlt: 'Kim Dave Photography Privacy Notice',
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${siteUrl}/privacy#webpage`,
            url: `${siteUrl}/privacy`,
            name: 'Privacy Notice | Kim Dave Photography',
          },
          makeBreadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Privacy', path: '/privacy' },
          ]),
        ],
      },
      noscriptHtml: `<main><h1>Privacy Notice — ${escapeHtml(siteSettings.businessName)}</h1><p>This portfolio does not store enquiry forms in a database. Messages are sent directly by visitors via WhatsApp, Instagram DM, or email.</p></main>`,
    },
    ...publishedProjects.map((project) => {
      const routePath = `/work/${project.slug}`;
      const projectUrl = toAbsoluteUrl(siteUrl, routePath);
      const coverUrl = toAbsoluteUrl(siteUrl, project.coverImage.lightboxJpg || project.coverImage.src);
      return {
        path: routePath,
        title: `${project.title} | Kim Dave Photography`,
        description: project.summary,
        ogImage: coverUrl,
        ogImageAlt: project.coverImage.alt || project.title,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': ['ImageGallery', 'CreativeWork'],
              '@id': `${projectUrl}#gallery`,
              url: projectUrl,
              name: project.title,
              headline: project.title,
              description: project.summary,
              genre: project.category,
              inLanguage: 'en-NG',
              creator: { '@id': `${siteUrl}/#person`, '@type': 'Person', name: siteSettings.founderName },
              publisher: { '@id': `${siteUrl}/#business`, '@type': 'Organization', name: siteSettings.businessName },
              image: coverUrl,
              ...(project.details?.location
                ? { contentLocation: { '@type': 'Place', name: project.details.location } }
                : {}),
            },
            makeBreadcrumbs([
              { name: 'Home', path: '/' },
              { name: 'Work', path: '/work' },
              { name: project.title, path: routePath },
            ]),
          ],
        },
        noscriptHtml: `<article><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.summary)}</p><p>Category: ${escapeHtml(project.category)}${project.details?.date ? ` • ${escapeHtml(project.details.date)}` : ''}${project.details?.location ? ` • ${escapeHtml(project.details.location)}` : ''}</p></article>`,
      };
    }),
  ];

  for (const cfg of routeConfigs) {
    const canonicalUrl = toAbsoluteUrl(siteUrl, cfg.path);
    const routeHtml = injectRouteHeadAndNoscript(baseHtml, { ...cfg, canonicalUrl });
    writeRouteHtml(cfg.path, routeHtml);
  }

  console.log(
    `[seo-geo] Generated robots.txt, sitemap.xml (${publishedProjects.length + staticUrls.length} URLs), llms.txt, and ${routeConfigs.length} static route HTML files for ${siteUrl}`
  );
}

main();
