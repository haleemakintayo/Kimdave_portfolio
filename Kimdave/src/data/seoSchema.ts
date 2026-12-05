import { siteSettings } from './siteSettings';
import { services } from './services';
import type { FAQItem, Project } from './types';

export type JsonLdObject = Record<string, unknown>;

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = siteSettings.siteUrl.replace(/\/+$/, '');
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${cleanPath}`;
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
): JsonLdObject {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildOrganizationAndPersonNodes(): JsonLdObject[] {
  const baseUrl = siteSettings.siteUrl.replace(/\/+$/, '');
  const ogImage = toAbsoluteUrl(siteSettings.ogImagePath);
  const socialSameAs = siteSettings.socialProfiles
    .map((p) => p.url)
    .filter((url): url is string => Boolean(url));

  const personNode: JsonLdObject = {
    '@type': 'Person',
    '@id': `${baseUrl}/#person`,
    name: siteSettings.founderName,
    alternateName: [siteSettings.brandName, siteSettings.businessName],
    jobTitle: 'Photographer, Visual Storyteller & Creative Artist',
    description:
      'Ayinde David Oluwatimileyin is a Nigerian photographer, visual storyteller, and creative artist behind Kim Dave Photography—working across documentary, portrait, wedding, lifestyle, and corporate photography, digital art (@kimdavetoons), visual communication, and UI/UX design while pursuing a degree in Computer Science.',
    url: `${baseUrl}/about`,
    image: ogImage,
    sameAs: socialSameAs,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lagos',
      addressRegion: 'Lagos State',
      addressCountry: 'NG',
    },
    knowsAbout: [
      'Documentary Photography',
      'Editorial Portrait Photography',
      'Nigerian Traditional Wedding Photography',
      'Lifestyle Photography',
      'University Convocation Photography',
      'Corporate Event Photography',
      'Naming Ceremony Photography',
      'Live Concert Photography',
      'Digital Art',
      'Visual Communication',
      'UI/UX Design',
    ],
  };

  const businessNode: JsonLdObject = {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `${baseUrl}/#business`,
    name: siteSettings.businessName,
    alternateName: siteSettings.brandName,
    description:
      'Documentary, portrait, wedding, lifestyle, convocation, and corporate photography studio led by Ayinde David Oluwatimileyin (Kim Dave) in Lagos, covering Lagos, Ogun State, Nigeria, and international commissions.',
    url: `${baseUrl}/`,
    image: ogImage,
    founder: { '@id': `${baseUrl}/#person` },
    sameAs: socialSameAs,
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
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Photography Services',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
          serviceType: service.categoryTag,
          areaServed: ['Lagos', 'Ogun State', 'Nigeria', 'Worldwide'],
        },
      })),
    },
  };

  const websiteNode: JsonLdObject = {
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: `${baseUrl}/`,
    name: siteSettings.businessName,
    description: siteSettings.tagline,
    inLanguage: 'en-NG',
    publisher: { '@id': `${baseUrl}/#business` },
  };

  return [websiteNode, personNode, businessNode];
}

export function buildHomeJsonLd(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@graph': [...buildOrganizationAndPersonNodes()],
  };
}

export function buildEnquireJsonLd(faqItems: FAQItem[]): JsonLdObject {
  const baseUrl = siteSettings.siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${baseUrl}/enquire#webpage`,
        url: `${baseUrl}/enquire`,
        name: 'Book a Shoot & Check Availability | Kim Dave Photography',
        description:
          'Check availability and send a 30-second photography brief to Kim Dave Photography in Lagos, Nigeria.',
        isPartOf: { '@id': `${baseUrl}/#website` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/enquire#faq`,
        mainEntity: faqItems.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Enquire', path: '/enquire' },
      ]),
    ],
  };
}

export function buildWorkJsonLd(publishedProjects: Project[]): JsonLdObject {
  const baseUrl = siteSettings.siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/work#webpage`,
        url: `${baseUrl}/work`,
        name: `Selected Photographic Work | ${siteSettings.businessName}`,
        description:
          'Curated portfolio archive of weddings, OOU 35th Convocation, naming ceremonies, live worship concerts, and editorial photography by Kim Dave across Lagos and Ogun State.',
        isPartOf: { '@id': `${baseUrl}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: publishedProjects.length,
          itemListElement: publishedProjects.map((project, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: project.title,
            url: toAbsoluteUrl(`/work/${project.slug}`),
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Work', path: '/work' },
      ]),
    ],
  };
}

export function buildProjectJsonLd(project: Project): JsonLdObject {
  const baseUrl = siteSettings.siteUrl.replace(/\/+$/, '');
  const projectUrl = toAbsoluteUrl(`/work/${project.slug}`);
  const coverUrl = toAbsoluteUrl(project.coverImage.lightboxJpg || project.coverImage.src);

  return {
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
        creator: { '@id': `${baseUrl}/#person`, '@type': 'Person', name: siteSettings.founderName },
        publisher: { '@id': `${baseUrl}/#business`, '@type': 'Organization', name: siteSettings.businessName },
        image: coverUrl,
        ...(project.details?.location
          ? { contentLocation: { '@type': 'Place', name: project.details.location } }
          : {}),
        associatedMedia: project.images.slice(0, 12).map((img) => ({
          '@type': 'ImageObject',
          contentUrl: toAbsoluteUrl(img.lightboxJpg || img.src),
          description: img.alt,
          ...(img.caption ? { caption: img.caption } : {}),
        })),
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Work', path: '/work' },
        { name: project.title, path: `/work/${project.slug}` },
      ]),
    ],
  };
}

export function buildAboutJsonLd(): JsonLdObject {
  const baseUrl = siteSettings.siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildOrganizationAndPersonNodes(),
      {
        '@type': 'ProfilePage',
        '@id': `${baseUrl}/about#webpage`,
        url: `${baseUrl}/about`,
        name: `About ${siteSettings.founderName} (${siteSettings.brandName})`,
        mainEntity: { '@id': `${baseUrl}/#person` },
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  };
}

export function buildSimplePageJsonLd(
  type: 'ContactPage' | 'WebPage',
  title: string,
  description: string,
  path: string,
  crumbLabel: string
): JsonLdObject {
  const baseUrl = siteSettings.siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type,
        '@id': `${toAbsoluteUrl(path)}#webpage`,
        url: toAbsoluteUrl(path),
        name: title,
        description,
        isPartOf: { '@id': `${baseUrl}/#website` },
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: crumbLabel, path },
      ]),
    ],
  };
}
