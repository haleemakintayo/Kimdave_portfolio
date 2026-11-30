import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { siteSettings } from '../data/siteSettings';
import { SeoHead } from '../components/seo/SeoHead';
import { buildSimplePageJsonLd } from '../data/seoSchema';

const SHOOT_TYPES = [
  { id: 'weddings', label: 'Wedding / Traditional' },
  { id: 'events', label: 'Events & Convocation' },
  { id: 'portraits', label: 'Portraits & Studio' },
  { id: 'birthday-milestones', label: 'Birthday & Milestones' },
  { id: 'corporate', label: 'Corporate & Brand' },
  { id: 'concert', label: 'Concert & Live Stage' },
] as const;

const TIMING_OPTIONS = [
  'This Month',
  'Next 1–3 Months',
  'Later This Year',
  'Flexible / Exploring',
  'Specific Date',
] as const;

const LOCATION_OPTIONS = [
  'Lagos',
  'Ogun / Southwest',
  'Abuja / Other State',
  'Destination / Travel',
] as const;

function resolveInitialShootType(param: string | null): string {
  if (!param) return SHOOT_TYPES[0].label;
  const normalized = param.trim().toLowerCase();
  const matchMap: Record<string, string> = {
    weddings: 'Wedding / Traditional',
    wedding: 'Wedding / Traditional',
    events: 'Events & Convocation',
    event: 'Events & Convocation',
    convocation: 'Events & Convocation',
    portraits: 'Portraits & Studio',
    portrait: 'Portraits & Studio',
    'birthday-milestones': 'Birthday & Milestones',
    'birthday-&-milestones': 'Birthday & Milestones',
    birthday: 'Birthday & Milestones',
    milestones: 'Birthday & Milestones',
    corporate: 'Corporate & Brand',
    commercial: 'Corporate & Brand',
    brand: 'Corporate & Brand',
    editorial: 'Portraits & Studio',
    concert: 'Concert & Live Stage',
  };
  return matchMap[normalized] || SHOOT_TYPES[0].label;
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const EnquirePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service');
  const requestedRef = searchParams.get('ref');

  const [shootType, setShootType] = useState<string>(() => resolveInitialShootType(requestedService));
  const [timing, setTiming] = useState<string>('Next 1–3 Months');
  const [specificDate, setSpecificDate] = useState<string>('');
  const [location, setLocation] = useState<string>('Lagos');
  const [clientName, setClientName] = useState<string>('');
  const [quickNote, setQuickNote] = useState<string>('');
  const [referenceProject, setReferenceProject] = useState<string>(() => requestedRef?.trim() || '');
  const [copied, setCopied] = useState<boolean>(false);

  const minDateString = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }, []);

  const briefMessage = useMemo(() => {
    const greeting = clientName.trim()
      ? `Hi Kim Dave, I'm ${clientName.trim()}.`
      : 'Hi Kim Dave,';

    const timingPhrase =
      timing === 'Specific Date' && specificDate
        ? `on ${formatReadableDate(specificDate)}`
        : timing === 'Flexible / Exploring'
          ? '(dates flexible)'
          : `(${timing})`;

    const lines = [
      `${greeting} I'd love to check your availability for ${shootType} in ${location} ${timingPhrase}.`,
    ];

    if (referenceProject) {
      lines.push(`I really liked your "${referenceProject}" series and would love something with a similar feel.`);
    }

    if (quickNote.trim()) {
      lines.push(`Details: ${quickNote.trim()}`);
    }

    return lines.join(' ');
  }, [clientName, shootType, location, timing, specificDate, referenceProject, quickNote]);

  const whatsappHref = `https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(briefMessage)}`;
  const emailSubject = `${shootType} Enquiry — ${location}`;
  const emailHref = `mailto:${siteSettings.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(briefMessage)}`;

  const handleCopyForInstagram = async () => {
    try {
      await navigator.clipboard.writeText(briefMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3500);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = briefMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3500);
    }
  };

  return (
    <div className="section-py" style={{ minHeight: '85vh' }}>
      <SeoHead
        title="Book a Shoot & Check Availability | Kim Dave Photography"
        description="Build a 30-second shoot brief and check availability directly with Kim Dave Photography via WhatsApp, Instagram DM (@kim.dave_photography), or email for weddings, convocations, portraits, and corporate events in Lagos, Ogun State & worldwide."
        path="/enquire"
        jsonLd={buildSimplePageJsonLd(
          'ContactPage',
          'Book a Shoot & Check Availability | Kim Dave Photography',
          'Check availability and send a 30-second photography brief to Kim Dave Photography in Lagos, Nigeria.',
          '/enquire',
          'Enquire'
        )}
      />
      <div className="container">
        <header style={{ maxWidth: '760px', marginBottom: '3rem' }}>
          <span className="section-label">30-Second Shoot Brief</span>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.85rem)', marginBottom: '1.1rem', lineHeight: '1.08' }}>
            Check Availability Without the Long Form
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.65' }}>
            Tap three details below to build your brief automatically, then send it straight to Kim Dave on WhatsApp, Instagram DM, or email.
          </p>
        </header>

        <div className="enquiry-form-layout">
          {/* Left Panel: Interactive 3-Tap Brief Builder */}
          <section className="brief-builder" aria-label="Interactive shoot brief builder">
            {referenceProject && (
              <div className="brief-ref-tag" role="status">
                <Sparkles size={14} aria-hidden="true" />
                <span>
                  Inspired by: <strong>{referenceProject}</strong>
                </span>
                <button
                  type="button"
                  className="brief-ref-clear"
                  onClick={() => setReferenceProject('')}
                  aria-label="Remove gallery reference"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Step 1: Shoot Type */}
            <div className="brief-step">
              <div className="brief-step-header">
                <span className="brief-step-num">01</span>
                <h2>What are we shooting?</h2>
              </div>
              <div className="brief-pills" role="radiogroup" aria-label="Shoot type">
                {SHOOT_TYPES.map((option) => {
                  const isActive = shootType === option.label;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`brief-pill ${isActive ? 'brief-pill--active' : ''}`}
                      onClick={() => setShootType(option.label)}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Timing */}
            <div className="brief-step">
              <div className="brief-step-header">
                <span className="brief-step-num">02</span>
                <h2>When are you thinking?</h2>
              </div>
              <div className="brief-pills" role="radiogroup" aria-label="Shoot timing">
                {TIMING_OPTIONS.map((option) => {
                  const isActive = timing === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`brief-pill ${isActive ? 'brief-pill--active' : ''}`}
                      onClick={() => setTiming(option)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {timing === 'Specific Date' && (
                <div className="brief-date-row">
                  <label htmlFor="brief-specific-date" className="form-label">
                    Target Date
                  </label>
                  <input
                    id="brief-specific-date"
                    type="date"
                    min={minDateString}
                    value={specificDate}
                    onChange={(e) => setSpecificDate(e.target.value)}
                    className="form-input"
                  />
                </div>
              )}
            </div>

            {/* Step 3: Location */}
            <div className="brief-step">
              <div className="brief-step-header">
                <span className="brief-step-num">03</span>
                <h2>Where is the shoot?</h2>
              </div>
              <div className="brief-pills" role="radiogroup" aria-label="Shoot location">
                {LOCATION_OPTIONS.map((option) => {
                  const isActive = location === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`brief-pill ${isActive ? 'brief-pill--active' : ''}`}
                      onClick={() => setLocation(option)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional 1-Line Personal Details */}
            <div className="brief-optional-grid">
              <div className="form-group">
                <label htmlFor="brief-name" className="form-label">
                  Your Name <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span>
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Tunde A."
                  maxLength={80}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="brief-note" className="form-label">
                  Quick Note <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span>
                </label>
                <input
                  id="brief-note"
                  type="text"
                  value={quickNote}
                  onChange={(e) => setQuickNote(e.target.value)}
                  placeholder="Venue, guest count, or mood"
                  maxLength={240}
                  className="form-input"
                />
              </div>
            </div>

            {/* Live Message Preview + 1-Tap Send Actions */}
            <div className="brief-preview-card" aria-live="polite">
              <span className="brief-preview-label">Ready-to-send message</span>
              <p className="brief-preview-text">{briefMessage}</p>

              <div className="brief-actions">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Send Brief on WhatsApp</span>
                </a>

                <div className="brief-secondary-actions">
                  <button
                    type="button"
                    onClick={handleCopyForInstagram}
                    className="btn btn-outline btn-sm"
                  >
                    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    <span>{copied ? 'Brief Copied for IG DM' : 'Copy for Instagram DM'}</span>
                  </button>

                  <a href={emailHref} className="btn btn-outline btn-sm">
                    <Mail size={16} aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                </div>

                {copied && (
                  <a
                    href={siteSettings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brief-ig-followup"
                  >
                    <span>Paste into {siteSettings.instagramHandle} DM</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* Right Panel: Concise Reassurances & Direct Channels */}
          <aside className="enquiry-info-panel" aria-label="Booking details and direct channels">
            <div className="enquiry-info-block">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Clock size={18} aria-hidden="true" style={{ color: 'var(--accent-gold)' }} />
                <h3>Fast Personal Reply</h3>
              </div>
              <p>
                Every message is answered directly by Kim Dave {siteSettings.responseExpectation.toLowerCase()}, with availability and tailored coverage options.
              </p>
            </div>

            <div className="enquiry-info-block">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <MapPin size={18} aria-hidden="true" style={{ color: 'var(--accent-gold)' }} />
                <h3>Lagos & Worldwide</h3>
              </div>
              <p>{siteSettings.serviceArea}.</p>
            </div>

            <div className="enquiry-info-block">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Calendar size={18} aria-hidden="true" style={{ color: 'var(--accent-gold)' }} />
                <h3>Securing Your Date</h3>
              </div>
              <p>
                A 50% retainer confirms your date once we align on coverage scope and deliverables.
              </p>
            </div>

            <div className="brief-direct-box">
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Prefer to reach out directly?</h4>
              <a
                href={siteSettings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                style={{ width: '100%' }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram: {siteSettings.instagramHandle}</span>
              </a>
              <a
                href={`mailto:${siteSettings.email}`}
                className="btn btn-outline btn-sm"
                style={{ width: '100%' }}
              >
                <Mail size={16} aria-hidden="true" />
                <span>{siteSettings.email}</span>
              </a>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {siteSettings.availabilityDisclaimer}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
