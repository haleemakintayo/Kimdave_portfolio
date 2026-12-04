import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Camera, Cpu, Sparkles, MessageCircle } from 'lucide-react';
import { siteSettings } from '../data/siteSettings';
import { ResponsivePhoto } from '../components/ui/ResponsivePhoto';
import { toProjectImage } from '../data/generated/curatedAssets';
import { SeoHead } from '../components/seo/SeoHead';
import { buildAboutJsonLd } from '../data/seoSchema';

const mainPortrait = toProjectImage('about-main', {
  alt: 'Studio portrait of Ayinde David Oluwatimileyin (Kim Dave) wearing a deep crimson suit and grey patterned tie against a dark espresso backdrop',
  focalPoint: '50% 18%',
  isCover: true,
});

const studioBtsPhoto = toProjectImage('about-studio-bts', {
  alt: 'Ayinde David Oluwatimileyin smiling candidly during a studio lighting check beneath an overhead softbox',
  focalPoint: '50% 22%',
});

const galleryPortraitPhoto = toProjectImage('about-gallery-bw', {
  alt: 'Black-and-white photograph of Ayinde David Oluwatimileyin standing in profile studying a mosaic exhibition wall of Nigerian portraits',
  focalPoint: '50% 42%',
});

export const AboutPage: React.FC = () => {
  return (
    <div className="section-py" style={{ minHeight: '80vh' }}>
      <SeoHead
        title="About Ayinde David Oluwatimileyin (Kim Dave) | Kim Dave Photography"
        description="Ayinde David Oluwatimileyin is a Nigerian photographer, visual storyteller, and creative artist behind Kim Dave Photography—working across documentary, portrait, wedding, lifestyle, and corporate photography, digital art, and UI/UX design."
        path="/about"
        image={mainPortrait.lightboxJpg || mainPortrait.src}
        imageAlt={mainPortrait.alt}
        type="profile"
        jsonLd={buildAboutJsonLd()}
      />
      <div className="container">
        {/* Editorial Introduction Header */}
        <header style={{ maxWidth: '860px', marginBottom: '3.5rem' }}>
          <span className="section-label">About Kim Dave</span>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 4.1rem)', marginBottom: '1.5rem', lineHeight: '1.08' }}>
            Ayinde David Oluwatimileyin, photographer, visual storyteller &amp; creative artist.
          </h1>
          <p style={{ fontSize: '1.22rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Ayinde David Oluwatimileyin is a Nigerian photographer, visual storyteller, and creative artist whose work sits at the intersection of creativity, technology, and human experience.
          </p>
        </header>

        {/* Main Portrait and Biography */}
        <div className="about-teaser" style={{ marginBottom: '4rem' }}>
          <div className="about-teaser-img-wrapper">
            <ResponsivePhoto
              image={mainPortrait}
              sizes="(min-width: 1024px) 560px, (min-width: 840px) 46vw, 94vw"
              className="about-teaser-img"
              loading="eager"
              style={{ objectPosition: mainPortrait.focalPoint }}
            />
          </div>

          <div className="about-teaser-content">
            <h2 style={{ fontSize: '2rem', lineHeight: '1.2' }}>
              Images that do more than look beautiful—they preserve experiences
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: '1.72' }}>
              <p>
                As the creative behind Kim Dave Photography, David works across documentary, portrait, wedding, lifestyle, and corporate photography. His approach is centered on observing people and moments with intention, creating images that do more than look beautiful—they preserve experiences, communicate emotion, and tell stories.
              </p>
              <p>
                His creative journey extends beyond photography. David explores digital art, visual communication, and UI/UX design while pursuing a degree in Computer Science. This combination of creative and technical disciplines continues to shape how he sees problems, develops ideas, and communicates visually.
              </p>
              <p>
                David is passionate about continuous learning, creativity, personal development, collaboration, and meaningful connections. He believes that every person has something worth developing and every creative gift has the potential to communicate something meaningful.
              </p>
              <p>
                His broader pursuit is to continually become better—creatively, professionally, personally, and spiritually—while using his gifts to create work that carries both beauty and purpose.
              </p>
            </div>

            <div style={{ marginTop: '0.5rem' }}>
              <Link to="/enquire" className="btn btn-primary">
                <span>Check Date Availability</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Editorial Pull-Quote & Favourite Quote Banner */}
        <section className="about-quotes-band" aria-label="Personal Philosophy and Favourite Quote">
          <blockquote className="about-quote-primary">
            <span className="section-label">In His Own Words</span>
            <p className="about-quote-headline">
              “{siteSettings.personalQuote}”
            </p>
            <footer className="about-quote-attribution">
              — {siteSettings.founderName}
            </footer>
          </blockquote>

          <aside className="about-quote-companion" aria-label="Favourite Quote">
            <span className="about-quote-kicker">Favourite Quote</span>
            <p className="about-quote-secondary">
              “{siteSettings.favouriteQuote.text}”
            </p>
            <span className="about-quote-author">
              — {siteSettings.favouriteQuote.author}
            </span>
          </aside>
        </section>

        {/* Multidisciplinary Pillars */}
        <div className="about-pillars-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Camera size={20} style={{ color: 'var(--text-primary)' }} aria-hidden="true" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Intentional Visual Storytelling</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Across documentary, portrait, wedding, lifestyle, and corporate commissions in Lagos, Ogun State, Nigeria, and worldwide, every frame is observed with patience to preserve real emotion and lasting memory.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Cpu size={20} style={{ color: 'var(--text-primary)' }} aria-hidden="true" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Creativity &amp; Technology</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Bridging photography with digital art (@kimdavetoons), visual communication, UI/UX design, and Computer Science—bringing structured problem-solving and visual clarity to every project.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Sparkles size={20} style={{ color: 'var(--text-primary)' }} aria-hidden="true" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Purpose, Growth &amp; Connection</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Grounded in continuous learning, collaboration, and meaningful human connection—creating photographic and visual work that carries both craft and purpose.
            </p>
          </div>
        </div>

        {/* Behind the Brand: Studio & Visual Roots */}
        <section aria-label="In the Studio and Beyond">
          <div className="section-header">
            <span className="section-label">Behind the Brand</span>
            <h2 className="section-title">In the Studio and Beyond</h2>
          </div>

          <div className="about-story-grid">
            <figure className="about-story-card">
              <div className="about-story-media">
                <ResponsivePhoto
                  image={studioBtsPhoto}
                  sizes="(min-width: 768px) 580px, 94vw"
                  className="about-story-img"
                  loading="lazy"
                  style={{ objectPosition: studioBtsPhoto.focalPoint }}
                />
              </div>
              <figcaption className="about-story-caption">
                Between lighting checks under the studio softbox, keeping the atmosphere light before stepping behind the camera.
              </figcaption>
            </figure>

            <figure className="about-story-card">
              <div className="about-story-media">
                <ResponsivePhoto
                  image={galleryPortraitPhoto}
                  sizes="(min-width: 768px) 580px, 94vw"
                  className="about-story-img"
                  loading="lazy"
                  style={{ objectPosition: galleryPortraitPhoto.focalPoint }}
                />
              </div>
              <figcaption className="about-story-caption">
                Studying a mosaic wall of classic Nigerian portraits. Looking closely at archival portraiture informs David’s framing and black-and-white work.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Connect & Follow Across Platforms */}
        <section className="about-socials-section" aria-labelledby="connect-follow-title">
          <div className="section-header" style={{ marginBottom: '2rem' }}>
            <span className="section-label">Social Profiles</span>
            <h2 id="connect-follow-title" className="section-title">Connect &amp; Follow</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '620px' }}>
              Follow David’s photography stories, digital art experiments, and creative process across platforms.
            </p>
          </div>

          <div className="about-socials-grid">
            {siteSettings.socialProfiles.map((profile) => {
              const label = profile.category
                ? `${profile.platform} · ${profile.category}`
                : profile.platform;

              if (profile.url) {
                return (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="about-social-card"
                  >
                    <div className="about-social-meta">
                      <span className="about-social-platform">{label}</span>
                      <span className="about-social-handle">{profile.handle}</span>
                    </div>
                    <ArrowUpRight size={17} className="about-social-arrow" aria-hidden="true" />
                  </a>
                );
              }

              return (
                <div
                  key={profile.id}
                  className="about-social-card about-social-card--static"
                >
                  <div className="about-social-meta">
                    <span className="about-social-platform">{label}</span>
                    <span className="about-social-handle">{profile.handle}</span>
                  </div>
                  <span className="about-social-note">Search on Facebook</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA */}
        <div style={{ marginTop: '5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            Planning a portrait session, campaign, or upcoming event?
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Share your shoot type, preferred date, and city. David reviews every enquiry personally and replies within 24 to 48 hours.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/enquire" className="btn btn-primary">
              <span>Send Your Shoot Brief</span>
            </Link>
            <a
              href={`https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(siteSettings.whatsappPrefillText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Message David on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
