import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { siteSettings } from '../../data/siteSettings';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home', index: '01' },
  { to: '/work', label: 'Work', index: '02' },
  { to: '/#disciplines', label: 'Services', index: '03' },
  { to: '/about', label: 'About', index: '04' },
  { to: '/#contact', label: 'Contact', index: '05' },
] as const;

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose, triggerRef }) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevLocationRef = useRef<string>('');
  const location = useLocation();

  useEffect(() => {
    const currentKey = `${location.pathname}${location.hash}`;
    if (prevLocationRef.current && prevLocationRef.current !== currentKey && isOpen) {
      onClose();
    }
    prevLocationRef.current = currentKey;
  }, [location.pathname, location.hash, isOpen, onClose]);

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
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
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

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && !location.hash;
    if (to.startsWith('/#')) return location.pathname === '/' && location.hash === to.slice(1);
    return location.pathname.startsWith(to);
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
        className="mobile-drawer-content surface-dark"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
      >
        <div className="drawer-header">
          <Link to="/" className="brand-wordmark" onClick={onClose}>
            <span className="brand-wordmark-name">{siteSettings.brandName}</span>
          </Link>
          <button
            type="button"
            ref={closeBtnRef}
            className="drawer-close touch-target"
            onClick={() => {
              onClose();
              triggerRef?.current?.focus();
            }}
            aria-label="Close navigation menu"
          >
            <X size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>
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
                <span className="drawer-link-left">
                  <span className="drawer-link-index tabular-nums">{item.index}</span>
                  <span>{item.label}</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.4} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className="drawer-footer">
          <Link to="/enquire" className="btn btn-solid" onClick={onClose}>
            <span>Book a Session</span>
          </Link>
          <a
            href={`https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(siteSettings.whatsappPrefillText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            aria-label="WhatsApp Enquiry with Kim Dave Photography"
          >
            <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>
          <p className="drawer-location">{siteSettings.serviceArea}</p>
        </div>
      </div>
    </div>
  );
};
