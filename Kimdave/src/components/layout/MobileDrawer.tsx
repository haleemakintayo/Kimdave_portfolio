import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowRight, MessageCircle, Sun, Moon } from 'lucide-react';
import { siteSettings } from '../../data/siteSettings';
import { useTheme } from '../../context/useTheme';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/enquire', label: 'Enquire' },
] as const;

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose, triggerRef }) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevPathnameRef = useRef<string>('');
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  // Close ONLY when the route actually changes while the drawer is open
  useEffect(() => {
    if (prevPathnameRef.current && prevPathnameRef.current !== location.pathname && isOpen) {
      onClose();
    }
    prevPathnameRef.current = location.pathname;
  }, [location.pathname, isOpen, onClose]);

  // Handle escape key, scroll lock, and focus trap
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        triggerRef?.current?.focus();
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusableElements = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      if (originalOverflow) {
        document.body.style.overflow = originalOverflow;
      } else {
        document.body.style.removeProperty('overflow');
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, triggerRef]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div
      className={`mobile-drawer-backdrop ${isOpen ? 'open' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
          triggerRef?.current?.focus();
        }
      }}
      aria-hidden={!isOpen}
    >
      <div
        id="mobile-navigation"
        className="mobile-drawer-content"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
      >
        <div className="drawer-header">
          <span className="brand-wordmark">
            <span>{siteSettings.brandName}</span>
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              className="theme-toggle-btn touch-target"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
            </button>
            <button
              type="button"
              ref={closeBtnRef}
              className="menu-toggle touch-target"
              onClick={() => {
                onClose();
                triggerRef?.current?.focus();
              }}
              aria-label="Close navigation menu"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav className="drawer-links" aria-label="Mobile Navigation Links">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`drawer-link ${active ? 'drawer-link--active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={onClose}
              >
                <span className="drawer-link-label">
                  {active && <span className="drawer-active-dot" aria-hidden="true" />}
                  <span>{item.label}</span>
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className="drawer-footer">
          <Link to="/enquire" className="btn btn-primary" onClick={onClose}>
            Build a 30-Second Brief
          </Link>
          <a
            href={`https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(siteSettings.whatsappPrefillText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            aria-label="Chat with Kim Dave on WhatsApp"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>WhatsApp Chat</span>
          </a>
          <a
            href={siteSettings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            aria-label={`Follow ${siteSettings.businessName} on Instagram (${siteSettings.instagramHandle})`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
            <span>{siteSettings.instagramHandle}</span>
          </a>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '0.5rem' }}>
            {siteSettings.serviceArea}
          </p>
        </div>
      </div>
    </div>
  );
};
