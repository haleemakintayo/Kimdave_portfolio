import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/types';
import { ResponsivePhoto } from '../ui/ResponsivePhoto';

interface ProjectCardProps {
  project: Project;
  indexLabel?: string;
  featuredSpan?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  indexLabel,
  featuredSpan = false,
}) => {
  return (
    <article className={`archive-card ${featuredSpan ? 'archive-card--featured' : ''}`}>
      <Link
        to={`/work/${project.slug}`}
        className="archive-card-link"
        aria-label={`Explore ${project.title} (${project.category})`}
      >
        <div className="archive-card-media">
          <ResponsivePhoto
            image={project.coverImage}
            sizes={
              featuredSpan
                ? '(min-width: 1200px) 1280px, 94vw'
                : '(min-width: 1024px) 620px, 94vw'
            }
            className="story-photo"
            loading={featuredSpan ? 'eager' : 'lazy'}
            style={{ objectPosition: project.coverImage.focalPoint || '50% 24%' }}
          />
        </div>
        <div className="archive-card-meta">
          <div className="story-meta-row">
            {indexLabel && <span className="story-index tabular-nums">{indexLabel}</span>}
            <span className="story-category">{project.category}</span>
            {project.details?.date && (
              <span className="story-date tabular-nums">{project.details.date}</span>
            )}
          </div>
          <h2 className="archive-card-title">{project.title}</h2>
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
