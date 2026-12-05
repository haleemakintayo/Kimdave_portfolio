import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { siteSettings } from '../../data/siteSettings';

const FOOTER_CATEGORIES = [
  { label: 'Weddings & Traditional', category: 'Weddings' },
  { label: 'Convocation & Events', category: 'Convocation & Events' },
  { label: 'Milestones & Naming', category: 'Milestones' },
  { label: 'Live Stage & Concerts', category: 'Live Stage' },
  { label: 'Editorial Details', category: 'Editorial Details' },
] as const;

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();
  const footerSocials = siteSettings.socialProfiles.filter(
    (profile) => profile.featuredInFooter && profile.url
  );

  return (
    <footer className="site-footer surface-dark">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="footer-wordmark" aria-label="Kim Dave Photography Homepage">
              {siteSettings.brandName}
            </Link>
            <p className="footer-tagline">{siteSettings.tagline}</p>
            <p className="footer-coverage">
              Lagos, Nigeria — covering Lagos, Ogun State, Nigeria &amp; international assignments.
            </p>
          </div>

          <div className="footer-col">
            <h2 className="footer-col-title">Navigation</h2>
            <ul className="footer-list">
              <li>
                <Link to="/work" className="footer-link">Selected Work</Link>
              </li>
              <li>
                <Link to="/#disciplines" className="footer-link">Services</Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">About</Link>
              </li>
              <li>
                <Link to="/enquire" className="footer-link">Book a Session</Link>
              </li>
              <li>
                <Link to="/privacy" className="footer-link">Privacy Notice</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col-title">Categories</h2>
            <ul className="footer-list">
              {FOOTER_CATEGORIES.map((item) => (
                <li key={item.category}>
                  <Link
                    to={`/work?category=${encodeURIComponent(item.category)}`}
                    className="footer-link"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col-title">Contact</h2>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${siteSettings.email}`} className="footer-link">
                  {siteSettings.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(siteSettings.whatsappPrefillText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  WhatsApp · {siteSettings.whatsappFormatted}
                </a>
              </li>
            </ul>

            <div className="footer-socials" aria-label="Social Media Profiles">
              {footerSocials.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                >
                  <span>{profile.platform === 'X (Twitter)' ? 'X' : profile.platform}</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} {siteSettings.businessName} · {siteSettings.founderName}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="footer-top-btn"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
