import React, { useMemo, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle, Maximize2 } from 'lucide-react';
import { projects } from '../data/projects';
import { siteSettings } from '../data/siteSettings';
import { Lightbox } from '../components/ui/Lightbox';
import { ResponsivePhoto } from '../components/ui/ResponsivePhoto';
import { SeoHead } from '../components/seo/SeoHead';
import { buildProjectJsonLd } from '../data/seoSchema';
import { useInViewReveal } from '../hooks/useInViewReveal';
import type { ProjectImage } from '../data/types';

type SequenceRow =
  | { type: 'cinema'; item: { img: ProjectImage; idx: number } }
  | { type: 'diptych'; items: [{ img: ProjectImage; idx: number }, { img: ProjectImage; idx: number }]; variant: 'even' | 'asymmetric' }
  | { type: 'solo'; item: { img: ProjectImage; idx: number } };

function buildEditorialRows(
  filteredImages: Array<{ img: ProjectImage; idx: number }>
): SequenceRow[] {
  const rows: SequenceRow[] = [];
  let i = 0;
  let diptychCount = 0;

  while (i < filteredImages.length) {
    const current = filteredImages[i];
    const isLandscape = current.img.width > current.img.height;

    if (isLandscape) {
      rows.push({ type: 'cinema', item: current });
      i += 1;
      continue;
    }

    const next = filteredImages[i + 1];
    if (next && next.img.width <= next.img.height) {
      // Every third portrait pair becomes a solo + next pair to keep visual rhythm alive
      if (diptychCount > 0 && diptychCount % 3 === 0 && filteredImages.length - i >= 3) {
        rows.push({ type: 'solo', item: current });
        i += 1;
        diptychCount += 1;
      } else {
        rows.push({
          type: 'diptych',
          items: [current, next],
          variant: diptychCount % 2 === 0 ? 'asymmetric' : 'even',
        });
        i += 2;
        diptychCount += 1;
      }
    } else {
      rows.push({ type: 'solo', item: current });
      i += 1;
    }
  }

  return rows;
}

interface SequenceFigureProps {
  img: ProjectImage;
  idx: number;
  total: number;
  sizes: string;
  className?: string;
  onOpen: (index: number, e: React.MouseEvent<HTMLElement>) => void;
}

const SequenceFigure: React.FC<SequenceFigureProps> = ({
  img,
  idx,
  total,
  sizes,
  className = '',
  onOpen,
}) => {
  const { ref, isVisible } = useInViewReveal<HTMLElement>({
    threshold: 0.05,
    rootMargin: '0px 0px 180px 0px',
  });

  return (
    <figure
      ref={ref}
      className={`story-figure reveal ${isVisible ? 'reveal--visible' : ''} ${className}`}
    >
      <button
        type="button"
        className="story-figure-btn"
        onClick={(e) => onOpen(idx, e)}
        aria-label={`Open photograph ${idx + 1} of ${total}: ${img.alt}`}
      >
        <div className="story-figure-frame">
          <ResponsivePhoto
            image={img}
            sizes={sizes}
            className="story-figure-img"
            loading="lazy"
            includeDimensions
          />
          <span className="story-figure-expand" aria-hidden="true">
            <Maximize2 size={14} strokeWidth={1.5} />
          </span>
        </div>
      </button>
      {img.caption && (
        <figcaption className="story-figure-caption">
          <span className="story-figure-num tabular-nums">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <span>{img.caption}</span>
        </figcaption>
      )}
    </figure>
  );
};

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTriggerElement, setActiveTriggerElement] = useState<HTMLElement | null>(null);

  const publishedProjects = useMemo(() => projects.filter((p) => p.published), []);
  const currentProjectIdx = publishedProjects.findIndex((p) => p.slug === slug);
  const project = currentProjectIdx >= 0 ? publishedProjects[currentProjectIdx] : undefined;

  const sequenceRows = useMemo(() => {
    if (!project) return [];
    const filtered = project.images
      .map((img, idx) => ({ img, idx }))
      .filter(
        ({ img }) =>
          !(
            project.images.length > 1 &&
            (img.id === project.coverImage.id || img.src === project.coverImage.src)
          )
      );
    return buildEditorialRows(filtered);
  }, [project]);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  const nextProject =
    publishedProjects[(currentProjectIdx + 1) % publishedProjects.length];

  const foundCoverIdx = project.images.findIndex(
    (img) => img.id === project.coverImage.id || img.src === project.coverImage.src
  );
  const coverImageIndex = foundCoverIdx >= 0 ? foundCoverIdx : 0;

  const handleOpenLightbox = (index: number, e: React.MouseEvent<HTMLElement>) => {
    setActiveTriggerElement(e.currentTarget);
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  const enquiryServiceParam =
    project.category === 'Weddings' || project.category === 'Editorial Details'
      ? 'weddings'
      : project.category === 'Milestones'
        ? 'birthday-milestones'
        : project.category === 'Live Stage'
          ? 'concert'
          : 'events';

  return (
    <article>
      <SeoHead
        title={`${project.title} | Kim Dave Photography`}
        description={project.summary}
        path={`/work/${project.slug}`}
        image={project.coverImage.lightboxJpg || project.coverImage.src}
        imageAlt={project.coverImage.alt}
        type="article"
        jsonLd={buildProjectJsonLd(project)}
      />

      {/* Immersive Dark Opening */}
      <header className="project-hero surface-dark">
        <div className="container">
          <div className="project-hero-top">
            <Link to="/work" className="back-link">
              <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>Selected Work</span>
            </Link>
            <span className="project-hero-count tabular-nums">
              {project.images.length} Photographs
            </span>
          </div>

          <div className="project-hero-header">
            <h1 className="project-hero-title">{project.title}</h1>
            <p className="project-hero-summary">{project.summary}</p>
          </div>

          <dl className="project-ledger">
            <div className="project-ledger-item">
              <dt>Category</dt>
              <dd>{project.category}</dd>
            </div>
            {project.details?.date && (
              <div className="project-ledger-item">
                <dt>Date</dt>
                <dd className="tabular-nums">{project.details.date}</dd>
              </div>
            )}
            {project.details?.location && (
              <div className="project-ledger-item">
                <dt>Location</dt>
                <dd>{project.details.location}</dd>
              </div>
            )}
            {project.details?.client && (
              <div className="project-ledger-item">
                <dt>Commission</dt>
                <dd>{project.details.client}</dd>
              </div>
            )}
          </dl>

          <button
            type="button"
            className="project-opening-plate"
            onClick={(e) => handleOpenLightbox(coverImageIndex, e)}
            aria-label={`Open opening photograph: ${project.coverImage.alt}`}
          >
            <ResponsivePhoto
              image={project.coverImage}
              sizes="(min-width: 1280px) 1280px, 96vw"
              className="project-opening-img"
              loading="eager"
              style={{ objectPosition: project.coverImage.focalPoint || '50% 24%' }}
            />
            <span className="story-figure-expand" aria-hidden="true">
              <Maximize2 size={15} strokeWidth={1.5} />
            </span>
          </button>
        </div>
      </header>

      {/* Editorial Photograph Sequence on Warm Ivory */}
      <section className="editorial-section surface-ivory" aria-label="Editorial photograph sequence">
        <div className="container">
          <div className="story-sequence">
            {sequenceRows.map((row, rowIdx) => {
              if (row.type === 'cinema') {
                return (
                  <div key={`cinema-${row.item.img.id}`} className="sequence-cinema">
                    <SequenceFigure
                      img={row.item.img}
                      idx={row.item.idx}
                      total={project.images.length}
                      sizes="(min-width: 1280px) 1240px, 96vw"
                      onOpen={handleOpenLightbox}
                    />
                  </div>
                );
              }

              if (row.type === 'solo') {
                return (
                  <div key={`solo-${row.item.img.id}`} className="sequence-solo">
                    <SequenceFigure
                      img={row.item.img}
                      idx={row.item.idx}
                      total={project.images.length}
                      sizes="(min-width: 768px) 680px, 94vw"
                      onOpen={handleOpenLightbox}
                    />
                  </div>
                );
              }

              return (
                <div
                  key={`diptych-${rowIdx}-${row.items[0].img.id}`}
                  className={`sequence-diptych sequence-diptych--${row.variant}`}
                >
                  <SequenceFigure
                    img={row.items[0].img}
                    idx={row.items[0].idx}
                    total={project.images.length}
                    sizes="(min-width: 768px) 580px, 94vw"
                    onOpen={handleOpenLightbox}
                  />
                  <SequenceFigure
                    img={row.items[1].img}
                    idx={row.items[1].idx}
                    total={project.images.length}
                    sizes="(min-width: 768px) 520px, 94vw"
                    className="sequence-diptych-second"
                    onOpen={handleOpenLightbox}
                  />
                </div>
              );
            })}
          </div>

          {project.details?.credits && project.details.credits.length > 0 && (
            <p className="project-credits">{project.details.credits.join(' · ')}</p>
          )}
        </div>
      </section>

      {/* Commission Enquiry CTA */}
      <section className="project-enquiry surface-dark" aria-label="Commission a similar session">
        <div className="container">
          <div className="project-enquiry-inner">
            <h2 className="project-enquiry-title">
              Planning a story of your <em>own?</em>
            </h2>
            <p className="project-enquiry-lead">
              Share your date, location, and occasion. Dates are confirmed personally across Lagos, Ogun State, and international destinations.
            </p>
            <div className="closing-actions">
              <Link
                to={`/enquire?service=${enquiryServiceParam}&ref=${encodeURIComponent(project.title)}`}
                className="btn btn-solid"
              >
                <span>Enquire About This Style</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={`https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Kim Dave, I loved your "${project.title}" story and would like to check availability for a similar commission.`
                )}`}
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

      {/* Next Story Navigation */}
      {nextProject && nextProject.id !== project.id && (
        <section className="next-story surface-ivory" aria-label="Next photographic story">
          <div className="container">
            <Link to={`/work/${nextProject.slug}`} className="next-story-link">
              <div className="next-story-copy">
                <span className="next-story-meta">
                  Next Story · {nextProject.category}
                  {nextProject.details?.date ? ` · ${nextProject.details.date}` : ''}
                </span>
                <h2 className="next-story-title">{nextProject.title}</h2>
                <span className="editorial-link">
                  <span>Open Story</span>
                  <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
              <div className="next-story-thumb">
                <ResponsivePhoto
                  image={nextProject.coverImage}
                  sizes="(min-width: 768px) 380px, 94vw"
                  className="story-photo"
                  loading="lazy"
                  style={{ objectPosition: nextProject.coverImage.focalPoint || '50% 24%' }}
                />
              </div>
            </Link>
          </div>
        </section>
      )}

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
