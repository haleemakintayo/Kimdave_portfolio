import React, { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/types';
import { ResponsivePhoto } from '../ui/ResponsivePhoto';

interface EventsCoverflowProps {
  projects: Project[];
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export const EventsCoverflow: React.FC<EventsCoverflowProps> = ({ projects }) => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragFraction, setDragFraction] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerStartYRef = useRef<number | null>(null);
  const lastDragPxRef = useRef<number>(0);
  const didSwipeRef = useRef<boolean>(false);

  const total = projects.length;

  const stepTo = useCallback(
    (nextIndex: number) => {
      if (total === 0) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setActiveIndex(wrapped);
    },
    [total]
  );

  const goPrev = useCallback(() => stepTo(activeIndex - 1), [activeIndex, stepTo]);
  const goNext = useCallback(() => stepTo(activeIndex + 1), [activeIndex, stepTo]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow normal button clicks without capturing
    if ((e.target as HTMLElement).closest('button')) return;
    pointerStartXRef.current = e.clientX;
    pointerStartYRef.current = e.clientY;
    lastDragPxRef.current = 0;
    didSwipeRef.current = false;
    setIsDragging(true);
    setDragFraction(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null || pointerStartYRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    const dy = e.clientY - pointerStartYRef.current;

    // Ignore vertical scroll gestures on touchscreens
    if (!didSwipeRef.current && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
      pointerStartXRef.current = null;
      pointerStartYRef.current = null;
      lastDragPxRef.current = 0;
      setIsDragging(false);
      setDragFraction(0);
      return;
    }

    if (Math.abs(dx) > 8) {
      didSwipeRef.current = true;
    }
    const clamped = Math.max(-240, Math.min(240, dx));
    lastDragPxRef.current = clamped;
    const stageWidth = stageRef.current?.clientWidth || 1000;
    setDragFraction(clamped / Math.max(260, stageWidth * 0.34));
  };

  const finishDrag = () => {
    if (pointerStartXRef.current === null) return;
    const threshold = 48;
    if (lastDragPxRef.current <= -threshold) {
      goNext();
    } else if (lastDragPxRef.current >= threshold) {
      goPrev();
    }
    pointerStartXRef.current = null;
    pointerStartYRef.current = null;
    lastDragPxRef.current = 0;
    setIsDragging(false);
    setDragFraction(0);
  };

  const handleCardActivate = (index: number, slug: string) => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    if (index === activeIndex) {
      navigate(`/work/${slug}`);
    } else {
      stepTo(index);
    }
  };

  if (total === 0) return null;

  const formattedCurrent = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');
  const activeProject = projects[activeIndex];

  return (
    <div
      className="coverflow-root"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected Events and Stories"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={stageRef}
        className={`coverflow-stage ${isDragging ? 'coverflow-stage--dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={finishDrag}
      >
        {projects.map((project, index) => {
          const baseOffset = getCircularOffset(index, activeIndex, total);
          const offset = baseOffset + dragFraction;
          const absOffset = Math.abs(offset);
          const isCenter = index === activeIndex && !isDragging;
          const isVisible = absOffset <= 2.35;

          const translatePct = offset * 68;
          const scale = Math.max(0.62, 1 - absOffset * 0.16);
          const rotateY = Math.max(-22, Math.min(22, -offset * 11));
          const grayscale = Math.min(100, Math.round(absOffset * 105));
          const brightness = Math.max(0.54, 1 - absOffset * 0.22);
          const opacity = !isVisible ? 0 : Math.max(0.38, 1 - absOffset * 0.28);
          const zIndex = Math.max(1, 20 - Math.round(absOffset * 6));

          return (
            <article
              key={project.id}
              className={`coverflow-card ${isCenter ? 'coverflow-card--active' : ''}`}
              style={{
                transform: `translate3d(${translatePct}%, 0, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                filter: `grayscale(${grayscale}%) brightness(${brightness})`,
                opacity,
                zIndex,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              onClick={() => handleCardActivate(index, project.slug)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardActivate(index, project.slug);
                }
              }}
              role="button"
              tabIndex={isCenter ? 0 : -1}
              aria-label={
                isCenter
                  ? `Open ${project.title} case study`
                  : `Focus ${project.title}`
              }
            >
              <div className="coverflow-card-media">
                <ResponsivePhoto
                  image={project.coverImage}
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 340px, 78vw"
                  loading={Math.abs(baseOffset) <= 1 ? 'eager' : 'lazy'}
                  style={{
                    objectPosition: project.coverImage.focalPoint || '50% 30%',
                  }}
                />
                <div className="coverflow-card-scrim" aria-hidden="true" />
              </div>

              <div className="coverflow-card-overlay">
                <div className="coverflow-card-eyebrow">
                  <span className="coverflow-card-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="coverflow-card-category">{project.category}</span>
                </div>
                <h3 className="coverflow-card-title">{project.title}</h3>
                <div className="coverflow-card-meta">
                  <span>
                    {project.details?.date || 'Featured Series'}
                    {project.details?.location ? ` · ${project.details.location.split(',')[0]}` : ''}
                  </span>
                  {isCenter && (
                    <span className="coverflow-card-cta">
                      <span>View Story</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Editorial Counter & Controls */}
      <div className="coverflow-footer">
        <div className="coverflow-counter" aria-live="polite">
          <span>{formattedCurrent}</span>
          <span className="coverflow-counter-sep">/</span>
          <span>{formattedTotal}</span>
          <span className="sr-only"> — {activeProject.title}</span>
        </div>

        <div className="coverflow-controls">
          <button
            type="button"
            className="coverflow-nav-btn"
            onClick={goPrev}
            aria-label="Previous event story"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div className="coverflow-dots" role="tablist" aria-label="Choose event story">
            {projects.map((project, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${project.title}`}
                  className={`coverflow-dot ${active ? 'coverflow-dot--active' : ''}`}
                  onClick={() => stepTo(index)}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="coverflow-nav-btn"
            onClick={goNext}
            aria-label="Next event story"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="coverflow-hint" aria-hidden="true">
          DRAG · CLICK · ARROWS
        </p>
      </div>
    </div>
  );
};
