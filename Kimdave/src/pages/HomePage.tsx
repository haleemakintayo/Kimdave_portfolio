import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { projects } from '../data/projects';
import { disciplines, heroPortraitImage, groupEditorialImage } from '../data/disciplines';
import { siteSettings } from '../data/siteSettings';
import { ResponsivePhoto } from '../components/ui/ResponsivePhoto';
import { SeoHead } from '../components/seo/SeoHead';
import { buildHomeJsonLd } from '../data/seoSchema';
import { toProjectImage } from '../data/generated/curatedAssets';
import { useInViewReveal } from '../hooks/useInViewReveal';
import { useParallax } from '../hooks/useParallax';
import type { Project, ProjectImage } from '../data/types';

interface HeroPlate {
  id: string;
  label: string;
  location: string;
  image: ProjectImage;
  focalDesktop: string;
  focalMobile: string;
}

const HERO_PLATES: HeroPlate[] = [
  {
    id: 'sacred-union',
    label: 'Sacred Union — Traditional Ceremony',
    location: 'Lagos, Nigeria',
    image: toProjectImage('aug24-02', {
      alt: 'Seated bride and groom in traditional plum embroidered agbada and emerald lace iro and buba under golden studio lighting',
      focalPoint: '50% 18%',
    }),
    focalDesktop: '56% 18%',
    focalMobile: '52% 18%',
  },
  {
    id: 'studio-portrait',
    label: 'Editorial Studio Portraiture',
    location: 'Lagos, Nigeria',
    image: heroPortraitImage,
    focalDesktop: '54% 18%',
    focalMobile: '50% 18%',
  },
  {
    id: 'ensemble-portrait',
    label: 'Contemporary Editorial Ensemble',
    location: 'Lagos, Nigeria',
    image: groupEditorialImage,
    focalDesktop: '50% 22%',
    focalMobile: '50% 24%',
  },
];

const aboutMainPortrait = toProjectImage('about-main', {
  alt: 'Studio portrait of Ayinde David Oluwatimileyin (Kim Dave), Lagos portrait and editorial photographer',
  focalPoint: '50% 18%',
});

const aboutGalleryFrame = toProjectImage('about-gallery-bw', {
  alt: 'Black-and-white photograph of Ayinde David Oluwatimileyin studying an exhibition wall of Nigerian portraits',
  focalPoint: '50% 42%',
});

const closingBackdrop = toProjectImage('aug24-03', {
  alt: '',
  focalPoint: '50% 28%',
});

const EXPERIENCE_STEPS = [
  {
    num: '01',
    title: 'The Conversation',
    body: 'Every commission begins with a calm, unhurried conversation—sharing your date, your city, and what the occasion truly means to you.',
  },
  {
    num: '02',
    title: 'Understanding the Story',
    body: 'We align on atmosphere, light, timing, and the people who matter most, so when the day arrives nothing feels rushed or improvised.',
  },
  {
    num: '03',
    title: 'The Photography Experience',
    body: 'Quiet observation when moments unfold naturally, and gentle, clear direction whenever portraits call for poise and presence.',
  },
  {
    num: '04',
    title: 'The Final Collection',
    body: 'Each photograph is individually sequenced and hand-finished into a cohesive private gallery built to hold its weight for decades.',
  },
] as const;

interface EditorialStoryCardProps {
  project: Project;
  variant: 'lead' | 'wide' | 'tall' | 'portrait' | 'landscape';
  sizes: string;
  indexLabel: string;
}

const EditorialStoryCard: React.FC<EditorialStoryCardProps> = ({
  project,
  variant,
  sizes,
  indexLabel,
}) => {
  const { ref, isVisible } = useInViewReveal<HTMLElement>();

  if (variant === 'lead') {
    return (
      <article
        ref={ref}
        className={`story-lead reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <Link to={`/work/${project.slug}`} className="story-lead-media">
          <ResponsivePhoto
            image={project.coverImage}
            sizes={sizes}
            className="story-photo"
            loading="eager"
            style={{ objectPosition: project.coverImage.focalPoint || '50% 22%' }}
          />
        </Link>

        <div className="story-lead-body">
          <div className="story-meta-row">
            <span className="story-index tabular-nums">{indexLabel}</span>
            <span className="story-category">{project.category}</span>
          </div>
          <h3 className="story-lead-title">
            <Link to={`/work/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="story-summary">{project.summary}</p>
          <p className="story-dateline">
            {project.details?.date}
            {project.details?.location ? ` · ${project.details.location}` : ''}
          </p>
          <Link to={`/work/${project.slug}`} className="editorial-link">
            <span>Explore Story</span>
            <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article
      ref={ref}
      className={`story-plate story-plate--${variant} reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <Link to={`/work/${project.slug}`} className="story-plate-link">
        <div className={`story-plate-media story-plate-media--${variant}`}>
          <ResponsivePhoto
            image={project.coverImage}
            sizes={sizes}
            className="story-photo"
            loading="lazy"
            style={{ objectPosition: project.coverImage.focalPoint || '50% 24%' }}
          />
        </div>
        <div className="story-plate-info">
          <div className="story-meta-row">
            <span className="story-index tabular-nums">{indexLabel}</span>
            <span className="story-category">{project.category}</span>
            {project.details?.date && (
              <span className="story-date tabular-nums">{project.details.date}</span>
            )}
          </div>
          <h3 className="story-plate-title">{project.title}</h3>
          <div className="story-plate-foot">
            <span className="story-location">
              {project.details?.location || 'Lagos, Nigeria'}
            </span>
            <span className="story-explore-cue">
              <span>Explore Story</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
};

export const HomePage: React.FC = () => {
  const [activePlateIndex, setActivePlateIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [activeDisciplineIndex, setActiveDisciplineIndex] = useState(0);

  const portraitParallaxRef = useParallax<HTMLDivElement>(18);
  const insetParallaxRef = useParallax<HTMLDivElement>(-16);
  const { ref: photographerRef, isVisible: isPhotographerVisible } =
    useInViewReveal<HTMLDivElement>();
  const { ref: experienceRef, isVisible: isExperienceVisible } =
    useInViewReveal<HTMLDivElement>();
  const { ref: closingRef, isVisible: isClosingVisible } =
    useInViewReveal<HTMLDivElement>();

  useEffect(() => {
    if (isHeroPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActivePlateIndex((prev) => (prev + 1) % HERO_PLATES.length);
    }, 6800);

    return () => window.clearInterval(timer);
  }, [isHeroPaused]);

  const curatedStories = projects.filter((p) => p.published);
  const [leadStory, story2, story3, story4, story5, story6, story7] = curatedStories;
  const activePlate = HERO_PLATES[activePlateIndex];
  const activeDiscipline = disciplines[activeDisciplineIndex];

  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('selected-work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SeoHead
        title="Kim Dave Photography — Lagos & Ogun State Photographer | Weddings, Events & Editorial Portraits"
        description="Kim Dave Photography by Ayinde David Oluwatimileyin — editorial portraits, Nigerian traditional weddings, university convocations, corporate events, naming ceremonies, and live concerts across Lagos, Ogun State, Nigeria & worldwide."
        path="/"
        jsonLd={buildHomeJsonLd()}
      />

      {/* SECTION A: IMMERSIVE CINEMATIC HERO */}
      <section
        className="hero-cinema surface-dark"
        aria-label="Kim Dave Photography Showcase"
        onMouseEnter={() => setIsHeroPaused(true)}
        onMouseLeave={() => setIsHeroPaused(false)}
      >
        <div className="hero-stage" aria-hidden="true">
          {HERO_PLATES.map((plate, index) => {
            const isActive = index === activePlateIndex;
            return (
              <div
                key={plate.id}
                className={`hero-plate ${isActive ? 'hero-plate--active' : ''}`}
              >
                <ResponsivePhoto
                  image={plate.image}
                  sizes="100vw"
                  className="hero-plate-img"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding={index === 0 ? 'sync' : 'async'}
                  style={
                    {
                      '--focal-desktop': plate.focalDesktop,
                      '--focal-mobile': plate.focalMobile,
                    } as React.CSSProperties
                  }
                />
              </div>
            );
          })}
          <div className="hero-scrim" />
        </div>

        <div className="container hero-inner">
          <div className="hero-copy">
            <h1 className="hero-headline">
              <span className="hero-headline-line">
                Portraits with <em>presence.</em>
              </span>
              <span className="hero-headline-line">
                Stories worth <em>keeping.</em>
              </span>
            </h1>
            <p className="hero-lead">
              Photographs that hold more than a moment. They preserve the atmosphere, emotion and stories that make it unforgettable.
            </p>
            <div className="hero-cta-row">
              <a
                href="#selected-work"
                onClick={handleScrollToWork}
                className="btn btn-solid"
              >
                <span>Explore the Work</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <Link to="/enquire" className="btn btn-outline">
                <span>Book a Session</span>
              </Link>
            </div>
          </div>

          <div className="hero-controls">
            <div className="hero-plate-caption">
              <span className="hero-plate-title">{activePlate.label}</span>
              <span className="hero-plate-location">Lagos, Nigeria · Available Worldwide</span>
            </div>
            <div className="hero-switcher" role="tablist" aria-label="Featured hero photographs">
              {HERO_PLATES.map((plate, index) => {
                const isActive = index === activePlateIndex;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${plate.label}`}
                    className={`hero-switch-btn tabular-nums ${isActive ? 'hero-switch-btn--active' : ''}`}
                    onClick={() => setActivePlateIndex(index)}
                  >
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span className="hero-switch-bar" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: SELECTED WORK — ASYMMETRIC EDITORIAL MONOGRAPH */}
      <section id="selected-work" className="editorial-section surface-ivory" aria-labelledby="selected-work-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="selected-work-heading" className="display-heading">
              Selected Work
            </h2>
            <div className="section-intro-aside">
              <p className="section-intro-text">
                Seven curated photographic stories across weddings, convocations, family milestones, and live worship—photographed in Lagos and Ogun State.
              </p>
              <Link to="/work" className="editorial-link">
                <span>View Full Archive</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="selected-work-flow">
            {leadStory && (
              <EditorialStoryCard
                project={leadStory}
                variant="lead"
                sizes="(min-width: 1200px) 780px, (min-width: 768px) 62vw, 96vw"
                indexLabel="01"
              />
            )}

            <div className="editorial-pair editorial-pair--7-5">
              {story2 && (
                <EditorialStoryCard
                  project={story2}
                  variant="wide"
                  sizes="(min-width: 1200px) 720px, (min-width: 768px) 56vw, 96vw"
                  indexLabel="02"
                />
              )}
              {story3 && (
                <EditorialStoryCard
                  project={story3}
                  variant="tall"
                  sizes="(min-width: 1200px) 520px, (min-width: 768px) 40vw, 96vw"
                  indexLabel="03"
                />
              )}
            </div>

            <div className="editorial-pair editorial-pair--5-7">
              {story4 && (
                <EditorialStoryCard
                  project={story4}
                  variant="portrait"
                  sizes="(min-width: 1200px) 520px, (min-width: 768px) 40vw, 96vw"
                  indexLabel="04"
                />
              )}
              {story5 && (
                <EditorialStoryCard
                  project={story5}
                  variant="wide"
                  sizes="(min-width: 1200px) 720px, (min-width: 768px) 56vw, 96vw"
                  indexLabel="05"
                />
              )}
            </div>

            <div className="editorial-pair editorial-pair--7-5">
              {story6 && (
                <EditorialStoryCard
                  project={story6}
                  variant="landscape"
                  sizes="(min-width: 1200px) 720px, (min-width: 768px) 56vw, 96vw"
                  indexLabel="06"
                />
              )}
              {story7 && (
                <EditorialStoryCard
                  project={story7}
                  variant="portrait"
                  sizes="(min-width: 1200px) 520px, (min-width: 768px) 40vw, 96vw"
                  indexLabel="07"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: PHOTOGRAPHY DISCIPLINES */}
      <section id="disciplines" className="editorial-section surface-dark" aria-labelledby="disciplines-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="disciplines-heading" className="display-heading">
              Disciplines
            </h2>
            <div className="section-intro-aside">
              <p className="section-intro-text">
                Each commission is shaped around the atmosphere of the room—whether an intimate studio portrait, a traditional wedding, or a full auditorium.
              </p>
            </div>
          </div>

          {/* Desktop interactive exhibition index */}
          <div className="disciplines-desktop">
            <div className="disciplines-stage">
              <div className="disciplines-frame">
                {disciplines.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`disciplines-slide ${idx === activeDisciplineIndex ? 'disciplines-slide--active' : ''}`}
                    aria-hidden={idx !== activeDisciplineIndex}
                  >
                    <ResponsivePhoto
                      image={item.image}
                      sizes="(min-width: 1200px) 480px, 40vw"
                      className="disciplines-photo"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      style={{ objectPosition: item.image.focalPoint || '50% 24%' }}
                    />
                  </div>
                ))}
              </div>
              <div className="disciplines-stage-caption">
                <span className="tabular-nums">{activeDiscipline.number} / 06</span>
                <span>{activeDiscipline.note}</span>
              </div>
            </div>

            <div className="disciplines-list" role="list">
              {disciplines.map((item, idx) => {
                const isActive = idx === activeDisciplineIndex;
                return (
                  <div
                    key={item.id}
                    role="listitem"
                    className={`discipline-row ${isActive ? 'discipline-row--active' : ''}`}
                    onMouseEnter={() => setActiveDisciplineIndex(idx)}
                  >
                    <button
                      type="button"
                      className="discipline-trigger"
                      onClick={() => setActiveDisciplineIndex(idx)}
                      onFocus={() => setActiveDisciplineIndex(idx)}
                      aria-expanded={isActive}
                    >
                      <span className="discipline-num tabular-nums">{item.number}</span>
                      <span className="discipline-title">{item.title}</span>
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.4}
                        className="discipline-arrow"
                        aria-hidden="true"
                      />
                    </button>
                    <div className="discipline-detail">
                      <p className="discipline-desc">{item.description}</p>
                      <div className="discipline-links">
                        <Link
                          to={`/enquire?service=${item.enquirySlug}`}
                          className="editorial-link"
                        >
                          <span>Enquire for this discipline</span>
                          <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                        </Link>
                        {item.relatedProjectSlug && (
                          <Link
                            to={`/work/${item.relatedProjectSlug}`}
                            className="editorial-link editorial-link--muted"
                          >
                            <span>View Related Story</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet photographic spreads */}
          <div className="disciplines-mobile">
            {disciplines.map((item) => (
              <article key={item.id} className="discipline-mobile-spread">
                <div className="discipline-mobile-media">
                  <ResponsivePhoto
                    image={item.image}
                    sizes="94vw"
                    className="disciplines-photo"
                    loading="lazy"
                    style={{ objectPosition: item.image.focalPoint || '50% 24%' }}
                  />
                </div>
                <div className="discipline-mobile-body">
                  <span className="discipline-num tabular-nums">{item.number}</span>
                  <h3 className="discipline-mobile-title">{item.title}</h3>
                  <p className="discipline-desc">{item.description}</p>
                  <div className="discipline-links">
                    <Link
                      to={`/enquire?service=${item.enquirySlug}`}
                      className="editorial-link"
                    >
                      <span>Enquire</span>
                      <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                    {item.relatedProjectSlug && (
                      <Link
                        to={`/work/${item.relatedProjectSlug}`}
                        className="editorial-link editorial-link--muted"
                      >
                        <span>View Story</span>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D: THE PHOTOGRAPHER */}
      <section className="editorial-section surface-ivory" aria-labelledby="photographer-heading">
        <div className="container">
          <div
            ref={photographerRef}
            className={`photographer-spread reveal ${isPhotographerVisible ? 'reveal--visible' : ''}`}
          >
            <div className="photographer-visuals">
              <div ref={portraitParallaxRef} className="photographer-main-frame">
                <ResponsivePhoto
                  image={aboutMainPortrait}
                  sizes="(min-width: 1024px) 540px, 94vw"
                  className="photographer-photo"
                  loading="lazy"
                  style={{ objectPosition: aboutMainPortrait.focalPoint }}
                />
              </div>
              <div ref={insetParallaxRef} className="photographer-inset-frame">
                <ResponsivePhoto
                  image={aboutGalleryFrame}
                  sizes="(min-width: 1024px) 260px, 50vw"
                  className="photographer-photo"
                  loading="lazy"
                  style={{ objectPosition: aboutGalleryFrame.focalPoint }}
                />
              </div>
            </div>

            <div className="photographer-narrative">
              <h2 id="photographer-heading" className="display-heading">
                Ayinde David Oluwatimileyin
              </h2>
              <p className="photographer-role">
                Photographer &amp; Visual Storyteller · Lagos, Nigeria
              </p>
              <div className="photographer-prose">
                <p>
                  Behind Kim Dave Photography is a quiet belief that the finest photographs rarely shout. They pay attention—to the way light rests on woven lace, to the breath before a vow, to the stillness inside a crowded hall.
                </p>
                <p>
                  Working across documentary, portrait, wedding, lifestyle, and corporate photography in Lagos, Ogun State, and international assignments, David pairs a patient editorial eye with a broader creative practice spanning digital art, visual communication, and Computer Science.
                </p>
              </div>
              <blockquote className="photographer-quote">
                “{siteSettings.personalQuote}”
              </blockquote>
              <Link to="/about" className="editorial-link">
                <span>Read the Full Story</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E: THE EXPERIENCE */}
      <section
        className="editorial-section surface-ivory-elevated experience-band"
        aria-labelledby="experience-heading"
      >
        <div className="container">
          <div
            ref={experienceRef}
            className={`reveal ${isExperienceVisible ? 'reveal--visible' : ''}`}
          >
            <div className="section-intro">
              <h2 id="experience-heading" className="display-heading">
                The Experience
              </h2>
              <div className="section-intro-aside">
                <p className="section-intro-text">
                  A calm, collaborative process designed so you can stay present in the moment while every meaningful detail is cared for.
                </p>
              </div>
            </div>

            <ol className="experience-grid">
              {EXPERIENCE_STEPS.map((step) => (
                <li key={step.num} className="experience-step">
                  <span className="experience-num tabular-nums">{step.num}</span>
                  <h3 className="experience-title">{step.title}</h3>
                  <p className="experience-body">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION F: FINAL CONVERSION SECTION */}
      <section id="contact" className="closing-section surface-dark" aria-labelledby="closing-heading">
        <div className="closing-backdrop" aria-hidden="true">
          <ResponsivePhoto
            image={closingBackdrop}
            sizes="100vw"
            className="closing-backdrop-img"
            loading="lazy"
            style={{ objectPosition: closingBackdrop.focalPoint }}
          />
          <div className="closing-scrim" />
        </div>

        <div className="container">
          <div
            ref={closingRef}
            className={`closing-inner reveal ${isClosingVisible ? 'reveal--visible' : ''}`}
          >
            <h2 id="closing-heading" className="closing-heading">
              Every story deserves to be <em>remembered.</em>
            </h2>
            <p className="closing-lead">
              Whether it is a wedding, an important milestone, a creative project or an event worth remembering, let us create something meaningful together.
            </p>
            <div className="closing-actions">
              <Link to="/enquire" className="btn btn-solid">
                <span>Let’s Create Something Together</span>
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
