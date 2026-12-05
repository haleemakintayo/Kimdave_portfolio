import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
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

const PRACTICE_PILLARS = [
  {
    num: '01',
    title: 'Intentional Visual Storytelling',
    body: 'Across documentary, portrait, wedding, lifestyle, and corporate commissions in Lagos, Ogun State, Nigeria, and worldwide, every frame is observed with patience to preserve real emotion and lasting memory.',
  },
  {
    num: '02',
    title: 'Creativity & Technology',
    body: 'Bridging photography with digital art (@kimdavetoons), visual communication, UI/UX design, and Computer Science—bringing structured problem-solving and visual clarity to every project.',
  },
  {
    num: '03',
    title: 'Purpose, Growth & Connection',
    body: 'Grounded in continuous learning, collaboration, and meaningful human connection—creating photographic and visual work that carries both craft and purpose.',
  },
] as const;

export const AboutPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="About Ayinde David Oluwatimileyin (Kim Dave) | Kim Dave Photography"
        description="Ayinde David Oluwatimileyin is a Nigerian photographer, visual storyteller, and creative artist behind Kim Dave Photography—working across documentary, portrait, wedding, lifestyle, and corporate photography, digital art, and UI/UX design."
        path="/about"
        image={mainPortrait.lightboxJpg || mainPortrait.src}
        imageAlt={mainPortrait.alt}
        type="profile"
        jsonLd={buildAboutJsonLd()}
      />

      <header className="page-hero surface-dark">
        <div className="container">
          <div className="page-hero-inner">
            <h1 className="page-hero-title">
              Ayinde David <em>Oluwatimileyin</em>
            </h1>
            <p className="page-hero-lead">
              Nigerian photographer, visual storyteller, and creative artist whose work sits at the intersection of creativity, technology, and human experience.
            </p>
          </div>
        </div>
      </header>

      <section className="editorial-section surface-ivory" aria-label="Biography">
        <div className="container">
          <div className="about-monograph">
            <div className="about-portrait-frame">
              <ResponsivePhoto
                image={mainPortrait}
                sizes="(min-width: 1024px) 540px, 94vw"
                className="photographer-photo"
                loading="eager"
                style={{ objectPosition: mainPortrait.focalPoint }}
              />
            </div>

            <div className="about-bio-col">
              <h2 className="about-subhead">
                Images that do more than look beautiful—they preserve experiences.
              </h2>
              <div className="about-prose">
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
              <div className="about-cta-row">
                <Link to="/enquire" className="btn btn-solid">
                  <span>Check Date Availability</span>
                  <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pull-Quote Band */}
      <section className="editorial-section surface-dark" aria-label="Personal philosophy">
        <div className="container">
          <div className="quotes-monograph">
            <blockquote className="quote-primary">
              <p className="quote-primary-text">“{siteSettings.personalQuote}”</p>
              <footer className="quote-attribution">— {siteSettings.founderName}</footer>
            </blockquote>

            <aside className="quote-secondary" aria-label="Favourite quote">
              <p className="quote-secondary-text">“{siteSettings.favouriteQuote.text}”</p>
              <span className="quote-attribution">— {siteSettings.favouriteQuote.author}</span>
            </aside>
          </div>
        </div>
      </section>

      {/* Practice Pillars & Behind the Brand */}
      <section className="editorial-section surface-ivory" aria-label="Creative approach and studio life">
        <div className="container">
          <div className="pillars-grid">
            {PRACTICE_PILLARS.map((pillar) => (
              <div key={pillar.num} className="pillar-item">
                <span className="experience-num tabular-nums">{pillar.num}</span>
                <h2 className="pillar-title">{pillar.title}</h2>
                <p className="pillar-body">{pillar.body}</p>
              </div>
            ))}
          </div>

          <div className="about-studio-block">
            <div className="section-intro">
              <h2 className="display-heading">In the Studio and Beyond</h2>
            </div>

            <div className="about-diptych">
              <figure className="about-diptych-item">
                <div className="about-diptych-media">
                  <ResponsivePhoto
                    image={studioBtsPhoto}
                    sizes="(min-width: 768px) 600px, 94vw"
                    className="story-photo"
                    loading="lazy"
                    style={{ objectPosition: studioBtsPhoto.focalPoint }}
                  />
                </div>
                <figcaption className="story-figure-caption">
                  <span className="story-figure-num tabular-nums">01</span>
                  <span>
                    Between lighting checks under the studio softbox, keeping the atmosphere light before stepping behind the camera.
                  </span>
                </figcaption>
              </figure>

              <figure className="about-diptych-item">
                <div className="about-diptych-media">
                  <ResponsivePhoto
                    image={galleryPortraitPhoto}
                    sizes="(min-width: 768px) 600px, 94vw"
                    className="story-photo"
                    loading="lazy"
                    style={{ objectPosition: galleryPortraitPhoto.focalPoint }}
                  />
                </div>
                <figcaption className="story-figure-caption">
                  <span className="story-figure-num tabular-nums">02</span>
                  <span>
                    Studying a mosaic wall of classic Nigerian portraits. Looking closely at archival portraiture informs David’s framing and black-and-white work.
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="about-socials-block" aria-labelledby="connect-follow-title">
            <div className="section-intro">
              <h2 id="connect-follow-title" className="display-heading">
                Connect &amp; Follow
              </h2>
              <div className="section-intro-aside">
                <p className="section-intro-text">
                  Follow David’s photography stories, digital art experiments, and creative process across platforms.
                </p>
              </div>
            </div>

            <div className="socials-index">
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
                      className="social-index-row"
                    >
                      <span className="social-index-platform">{label}</span>
                      <span className="social-index-handle">{profile.handle}</span>
                      <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  );
                }

                return (
                  <div key={profile.id} className="social-index-row social-index-row--static">
                    <span className="social-index-platform">{label}</span>
                    <span className="social-index-handle">{profile.handle}</span>
                    <span className="social-index-note">Facebook</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="project-enquiry surface-dark" aria-label="Book a session">
        <div className="container">
          <div className="project-enquiry-inner">
            <h2 className="project-enquiry-title">
              Let’s create something <em>meaningful.</em>
            </h2>
            <p className="project-enquiry-lead">
              Share your shoot type, preferred date, and city. David reviews every enquiry personally and replies within 24 to 48 hours.
            </p>
            <div className="closing-actions">
              <Link to="/enquire" className="btn btn-solid">
                <span>Book a Session</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={`https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(siteSettings.whatsappPrefillText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
