import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="not-found-section surface-dark" aria-label="Page not found">
      <SeoHead
        title="Page Not Found | Kim Dave Photography"
        description="The requested portfolio page could not be found on Kim Dave Photography."
        path="/404"
        noIndex
      />
      <div className="container">
        <div className="not-found-inner">
          <span className="not-found-code tabular-nums">404</span>
          <h1 className="page-hero-title">
            Frame out of <em>focus.</em>
          </h1>
          <p className="page-hero-lead">
            The page or photographic story you are looking for has moved or does not exist in the archive.
          </p>
          <div className="closing-actions">
            <Link to="/" className="btn btn-solid">
              <span>Return Home</span>
            </Link>
            <Link to="/work" className="btn btn-outline">
              <span>Explore Selected Work</span>
              <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
