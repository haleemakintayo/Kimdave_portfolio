import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { siteSettings } from '../../data/siteSettings';

interface QuickWhatsAppButtonProps {
  hidden?: boolean;
}

export const QuickWhatsAppButton: React.FC<QuickWhatsAppButtonProps> = ({ hidden = false }) => {
  const { pathname } = useLocation();

  // Avoid redundant floating pill on the dedicated Enquire page or when drawer is open
  if (hidden || pathname === '/enquire') {
    return null;
  }

  const href = `https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(
    siteSettings.whatsappPrefillText
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa-pill"
      aria-label="Check shoot availability on WhatsApp"
    >
      <span className="floating-wa-dot" aria-hidden="true" />
      <MessageCircle size={18} aria-hidden="true" />
      <span className="floating-wa-label">Check Availability</span>
    </a>
  );
};
