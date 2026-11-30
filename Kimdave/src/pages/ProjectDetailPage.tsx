import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, MapPin, User, Sparkles, MessageCircle } from 'lucide-react';
import { projects } from '../data/projects';
import { siteSettings } from '../data/siteSettings';
import { Lightbox } from '../components/ui/Lightbox';
import { ResponsivePhoto } from '../components/ui/ResponsivePhoto';
import { ProjectCard } from '../components/work/ProjectCard';
import { SeoHead } from '../components/seo/SeoHead';
import { buildProjectJsonLd } from '../data/seoSchema';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTriggerElement, setActiveTriggerElement] = useState<HTMLElement | null>(null);

  const project = projects.find((p) => p.slug === slug && p.published);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  // Related projects (same category or others, max 2)
  const relatedProjects = projects
    .filter((p) => p.id !== project.id && p.published)
    .slice(0, 2);

  const foundCoverIdx = project.images.findIndex(
    (img) => img.id === project.coverImage.id || img.src === project.coverImage.src
  );
  const coverImageIndex = foundCoverIdx >= 0 ? foundCoverIdx : 0;

  const handleOpenLightbox = (index: number, e: React.MouseEvent<HTMLElement>) => {
    setActiveTriggerElement(e.currentTarget);
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  const filteredImages = project.images
    .map((img, idx) => ({ img, idx }))
    .filter(
      ({ img }) =>
        !(
          project.images.length > 1 &&
          (img.id === project.coverImage.id || img.src === project.coverImage.src)
        )
    );

  const sequenceItems: Array<{ img: typeof project.coverImage; idx: number; isLandscape: boolean; isSoloPortrait: boolean }> = [];
  let portraitCol = 0;
  for (let i = 0; i < filteredImages.length; i += 1) {
    const { img, idx } = filteredImages[i];
    const isLandscape = img.width > img.height;
    let isSoloPortrait = false;
    if (isLandscape) {
      portraitCol = 0;
    } else if (portraitCol === 0) {
      const nextItem = filteredImages[i + 1];
      if (!nextItem || nextItem.img.width > nextItem.img.height) {
        isSoloPortrait = true;
      } else {
        portraitCol = 1;
      }
    } else {
      portraitCol = 0;
    }
    sequenceItems.push({ img, idx, isLandscape, isSoloPortrait });
  }

  return (
    <article className="section-py" style={{ minHeight: '80vh' }}>
      <SeoHead
        title={`${project.title} | Kim Dave Photography`}
        description={project.summary}
        path={`/work/${project.slug}`}
        image={project.coverImage.lightboxJpg || project.coverImage.src}
        imageAlt={project.coverImage.alt}
        type="article"
        jsonLd={buildProjectJsonLd(project)}
      />
      <div className="container">
        {/* Back navigation */}
        <div style={{ marginBottom: '2.5rem' }}>
          <Link
            to="/work"
            className="btn-outline-link"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to All Work</span>
          </Link>
        </div>

        {/* Project Header */}
        <header style={{ maxWidth: '900px', marginBottom: '3rem' }}>
          <span className="section-label" style={{ marginBottom: '0.75rem', display: 'inline-block' }}>
            {project.category}
          </span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.25rem', lineHeight: '1.1' }}>
            {project.title}
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '2rem' }}>
            {project.summary}
          </p>

          {/* Metadata Block */}
          {project.details && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.5rem 2.5rem',
                padding: '1.25rem 0',
                borderTop: '1px solid var(--border-subtle)',
                borderBottom: '1px solid var(--border-subtle)',
                fontSize: '0.88rem',
                color: 'var(--text-secondary)',
              }}
            >
              {project.details.location && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={16} aria-hidden="true" style={{ color: 'var(--text-primary)' }} />
                  <span>{project.details.location}</span>
                </div>
              )}
              {project.details.date && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Calendar size={16} aria-hidden="true" style={{ color: 'var(--text-primary)' }} />
                  <span>{project.details.date}</span>
                </div>
              )}
              {project.details.client && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <User size={16} aria-hidden="true" style={{ color: 'var(--text-primary)' }} />
                  <span>{project.details.client}</span>
                </div>
              )}
            </div>
          )}

          {/* Credits if available */}
          {project.details?.credits && project.details.credits.length > 0 && (
            <div style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {project.details.credits.join(' • ')}
            </div>
          )}
        </header>

        {/* Hero Cover Image */}
        <div
          className="gallery-item gallery-item--hero"
          style={{ marginBottom: '2rem' }}
          onClick={(e) => handleOpenLightbox(coverImageIndex, e)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenLightbox(coverImageIndex, e as unknown as React.MouseEvent<HTMLElement>);
            }
          }}
          aria-label={`Open cover photo: ${project.coverImage.alt}`}
        >
          <ResponsivePhoto
            image={project.coverImage}
            sizes="(min-width: 1280px) 1200px, 94vw"
            loading="eager"
            style={{ width: '100%', maxHeight: '78vh', objectFit: 'cover', objectPosition: project.coverImage.focalPoint || '50% 50%' }}
          />
        </div>

        {/* Narrative Photo Sequence (Preserving Natural Aspect Ratios) */}
        <section aria-label="Project photograph sequence">
          <div className="project-gallery-sequence">
            {sequenceItems.map(({ img, idx, isLandscape, isSoloPortrait }) => {
              const orientationClass = isLandscape
                ? 'gallery-item--landscape'
                : isSoloPortrait
                  ? 'gallery-item--portrait gallery-item--solo-portrait'
                  : 'gallery-item--portrait';

              const imageSizes = isLandscape
                ? '(min-width: 1280px) 1200px, 94vw'
                : isSoloPortrait
                  ? '(min-width: 768px) 680px, 94vw'
                  : '(min-width: 768px) 580px, 94vw';

              return (
                <figure
                  key={img.id}
                  className={`gallery-item ${orientationClass}`}
                  onClick={(e) => handleOpenLightbox(idx, e)}
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenLightbox(idx, e as unknown as React.MouseEvent<HTMLElement>);
                    }
                  }}
                  aria-label={`Open photograph ${idx + 1} of ${project.images.length}: ${img.alt}`}
                >
                  <ResponsivePhoto
                    image={img}
                    sizes={imageSizes}
                    loading="lazy"
                    includeDimensions
                  />
                  {img.caption && (
                    <figcaption className="gallery-caption">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </section>

        {/* Next Action / Project CTA */}
        <section
          style={{
            margin: '4rem 0',
            padding: '3rem 2rem',
            backgroundColor: 'var(--bg-elevated)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center',
          }}
        >
          <span className="hero-badge" style={{ margin: '0 auto 1rem', display: 'inline-flex' }}>
            <Sparkles size={14} aria-hidden="true" />
            <span>Commission a Similar Session</span>
          </span>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Interested in a similar vision?</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '540px', margin: '0 auto 1.75rem', lineHeight: '1.6' }}>
            Let’s discuss your upcoming milestone, editorial brief, or celebration. Dates are confirmed individually.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
            <Link
              to={`/enquire?service=${encodeURIComponent(project.category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'))}&ref=${encodeURIComponent(project.title)}`}
              className="btn btn-primary"
            >
              <span>Build a 30-Second Brief</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={`https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(
                `Hi Kim Dave, I loved your "${project.title}" series and would like to check availability for a similar shoot.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp About This Style</span>
            </a>
          </div>
        </section>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section style={{ marginTop: '5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '4rem' }}>
            <div className="section-header">
              <span className="section-label">More Work</span>
              <h2 className="section-title">Related Projects</h2>
            </div>
            <div className="projects-grid">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Dialog */}
      <Lightbox
        images={project.images}
        currentIndex={activeImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setActiveImageIndex}
        triggerElement={activeTriggerElement}
      />
    </article>
  );
};
