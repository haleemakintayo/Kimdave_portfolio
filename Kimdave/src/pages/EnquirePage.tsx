import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import { siteSettings } from '../data/siteSettings';
import { faqs } from '../data/faqs';
import { Accordion } from '../components/ui/Accordion';
import { SeoHead } from '../components/seo/SeoHead';
import { buildEnquireJsonLd } from '../data/seoSchema';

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
    <>
      <SeoHead
        title="Book a Shoot & Check Availability | Kim Dave Photography"
        description="Build a 30-second shoot brief and check availability directly with Kim Dave Photography via WhatsApp, Instagram DM (@kim.dave_photography), or email for weddings, convocations, portraits, and corporate events in Lagos, Ogun State & worldwide."
        path="/enquire"
        jsonLd={buildEnquireJsonLd(faqs)}
      />

      <header className="page-hero surface-dark">
        <div className="container">
          <div className="page-hero-inner">
            <h1 className="page-hero-title">
              Begin the <em>Conversation</em>
            </h1>
            <p className="page-hero-lead">
              Select three details below to compose your shoot brief, then send it directly via WhatsApp, Instagram DM, or email.
            </p>
          </div>
        </div>
      </header>

      <section className="editorial-section surface-ivory" aria-label="Interactive shoot brief builder">
        <div className="container">
          <div className="enquire-layout">
            <div className="brief-builder">
              {referenceProject && (
                <div className="brief-ref-tag" role="status">
                  <span>
                    Inspired by: <strong>{referenceProject}</strong>
                  </span>
                  <button
                    type="button"
                    className="brief-ref-clear"
                    onClick={() => setReferenceProject('')}
                    aria-label="Remove gallery reference"
                  >
                    <X size={14} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="brief-step">
                <div className="brief-step-header">
                  <span className="brief-step-num tabular-nums">01</span>
                  <h2 className="brief-step-title">What are we photographing?</h2>
                </div>
                <div className="brief-options" role="radiogroup" aria-label="Shoot type">
                  {SHOOT_TYPES.map((option) => {
                    const isActive = shootType === option.label;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`brief-option ${isActive ? 'brief-option--active' : ''}`}
                        onClick={() => setShootType(option.label)}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="brief-step">
                <div className="brief-step-header">
                  <span className="brief-step-num tabular-nums">02</span>
                  <h2 className="brief-step-title">When are you thinking?</h2>
                </div>
                <div className="brief-options" role="radiogroup" aria-label="Shoot timing">
                  {TIMING_OPTIONS.map((option) => {
                    const isActive = timing === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`brief-option ${isActive ? 'brief-option--active' : ''}`}
                        onClick={() => setTiming(option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {timing === 'Specific Date' && (
                  <div className="brief-date-row">
                    <label htmlFor="brief-specific-date" className="field-label">
                      Target Date
                    </label>
                    <input
                      id="brief-specific-date"
                      type="date"
                      min={minDateString}
                      value={specificDate}
                      onChange={(e) => setSpecificDate(e.target.value)}
                      className="field-input"
                    />
                  </div>
                )}
              </div>

              <div className="brief-step">
                <div className="brief-step-header">
                  <span className="brief-step-num tabular-nums">03</span>
                  <h2 className="brief-step-title">Where is the session?</h2>
                </div>
                <div className="brief-options" role="radiogroup" aria-label="Shoot location">
                  {LOCATION_OPTIONS.map((option) => {
                    const isActive = location === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`brief-option ${isActive ? 'brief-option--active' : ''}`}
                        onClick={() => setLocation(option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="brief-fields-grid">
                <div className="field-group">
                  <label htmlFor="brief-name" className="field-label">
                    Your Name <span className="field-optional">(optional)</span>
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Tunde A."
                    maxLength={80}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="brief-note" className="field-label">
                    Quick Note <span className="field-optional">(optional)</span>
                  </label>
                  <input
                    id="brief-note"
                    type="text"
                    value={quickNote}
                    onChange={(e) => setQuickNote(e.target.value)}
                    placeholder="Venue, guest count, or mood"
                    maxLength={240}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="brief-preview" aria-live="polite">
                <span className="brief-preview-label">Ready-to-send brief</span>
                <p className="brief-preview-text">{briefMessage}</p>

                <div className="brief-actions">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-solid"
                  >
                    <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Send Brief on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyForInstagram}
                    className="btn btn-outline"
                  >
                    {copied ? (
                      <Check size={15} strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
                    )}
                    <span>{copied ? 'Copied for Instagram DM' : 'Copy for Instagram DM'}</span>
                  </button>

                  <a href={emailHref} className="btn btn-outline">
                    <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                </div>

                {copied && (
                  <a
                    href={siteSettings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link brief-ig-followup"
                  >
                    <span>Open {siteSettings.instagramHandle} to paste your brief</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <aside id="direct-channels" className="enquire-aside" aria-label="Booking details and direct channels">
              <div className="enquire-aside-block">
                <h2 className="enquire-aside-title">Personal Response</h2>
                <p>
                  Every enquiry is reviewed and answered personally by {siteSettings.founderName} {siteSettings.responseExpectation.toLowerCase()}.
                </p>
              </div>

              <div className="enquire-aside-block">
                <h2 className="enquire-aside-title">Coverage</h2>
                <p>{siteSettings.serviceArea}.</p>
              </div>

              <div className="enquire-aside-block">
                <h2 className="enquire-aside-title">Securing Your Date</h2>
                <p>
                  Once we align on coverage scope and deliverables, a 50% retainer confirms your date on the calendar.
                </p>
              </div>

              <div className="enquire-aside-block">
                <h2 className="enquire-aside-title">Direct Channels</h2>
                <ul className="enquire-channel-list">
                  <li>
                    <a
                      href={`https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(siteSettings.whatsappPrefillText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="enquire-channel-link"
                    >
                      <span>WhatsApp · {siteSettings.whatsappFormatted}</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteSettings.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="enquire-channel-link"
                    >
                      <span>Instagram · {siteSettings.instagramHandle}</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${siteSettings.email}`} className="enquire-channel-link">
                      <span>{siteSettings.email}</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </li>
                </ul>
                <p className="enquire-disclaimer">{siteSettings.availabilityDisclaimer}</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section
        className="editorial-section surface-ivory-elevated experience-band"
        aria-labelledby="faq-heading"
      >
        <div className="container">
          <div className="faq-layout">
            <div className="faq-intro">
              <h2 id="faq-heading" className="display-heading">
                Frequently Asked Questions
              </h2>
              <p className="section-intro-text">
                Clear details on booking timelines, studio locations, travel outside Lagos, and gallery delivery.
              </p>
            </div>
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
};
