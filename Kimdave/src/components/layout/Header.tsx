import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { siteSettings } from '../../data/siteSettings';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  isMobileMenuOpen: boolean;
  menuTriggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMobileMenu,
  isMobileMenuOpen,
  menuTriggerRef,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const isOverlayHero =
    location.pathname === '/' || location.pathname.startsWith('/work/');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const headerClasses = [
    'site-header',
    isOverlayHero ? 'site-header--overlay' : 'site-header--solid',
    isScrolled ? 'site-header--scrolled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClasses}>
      <div className="container">
        <div className="header-inner">
          <Link to="/" className="brand-wordmark" aria-label="Kim Dave Photography Homepage">
            <span className="brand-wordmark-name">{siteSettings.brandName}</span>
            <span className="brand-wordmark-sub">Photography</span>
          </Link>

          <nav className="nav-desktop" aria-label="Main Navigation">
            <Link to="/work" className={`nav-link ${isActive('/work') ? 'active' : ''}`}>
              Work
            </Link>
            <Link
              to="/#disciplines"
              className={`nav-link ${location.pathname === '/' && location.hash === '#disciplines' ? 'active' : ''}`}
            >
              Services
            </Link>
            <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>
              About
            </Link>
            <Link
              to={location.pathname === '/enquire' ? '/enquire#direct-channels' : '/#contact'}
              className="nav-link"
            >
              Contact
            </Link>
            <Link to="/enquire" className="nav-cta">
              Book a Session
            </Link>
          </nav>

          <button
            ref={menuTriggerRef}
            type="button"
            className="menu-toggle touch-target"
            onClick={onOpenMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className="menu-toggle-label">Menu</span>
            <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
