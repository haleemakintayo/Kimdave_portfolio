import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteSettings } from '../data/siteSettings';
import { SeoHead } from '../components/seo/SeoHead';
import { buildSimplePageJsonLd } from '../data/seoSchema';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Privacy Notice | Kim Dave Photography"
        description="Privacy notice, image rights policy, and direct contact terms for Kim Dave Photography in Lagos, Nigeria."
        path="/privacy"
        jsonLd={buildSimplePageJsonLd(
          'WebPage',
          'Privacy Notice | Kim Dave Photography',
          'Privacy notice and image rights policy for Kim Dave Photography.',
          '/privacy',
          'Privacy'
        )}
      />

      <header className="page-hero surface-dark">
        <div className="container">
          <div className="page-hero-inner">
            <Link to="/" className="back-link">
              <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>Return to Home</span>
            </Link>
            <h1 className="page-hero-title">Privacy Notice</h1>
            <p className="page-hero-lead">
              Last updated: December 2026 · {siteSettings.businessName}
            </p>
          </div>
        </div>
      </header>

      <section className="editorial-section surface-ivory" aria-label="Privacy policy details">
        <div className="container">
          <div className="privacy-prose">
            <section>
              <h2>1. Information We Collect</h2>
              <p>
                This portfolio does not store enquiry form submissions in a background database. When you use the 30-second Shoot Brief Builder, your selected shoot type, timing, location, and any optional note are formatted locally in your browser and sent only when you choose to message Kim Dave directly via WhatsApp, Instagram DM, or email. We do not collect credit card numbers, payment credentials, or personal identity documents on this website.
              </p>
            </section>

            <section>
              <h2>2. How Your Information is Used</h2>
              <p>
                Your contact details and creative brief are used strictly to communicate with you regarding your photoshoot enquiry, prepare proposals, schedule dates, and coordinate your shoot. We do not sell, rent, or share your personal details with third-party advertising networks. You are never automatically enrolled in marketing newsletters.
              </p>
            </section>

            <section>
              <h2>3. Image Rights &amp; Client Privacy</h2>
              <p>
                All client photographs published on this portfolio are displayed solely with explicit prior authorization. Private event coverage, family celebrations, and confidential commercial campaigns will never be published publicly without express client consent. Unnecessary GPS location metadata is stripped from all web derivatives.
              </p>
            </section>

            <section>
              <h2>4. Direct Inquiries &amp; Contact</h2>
              <p>
                If you have any questions regarding how your data is handled or wish to have your details removed from our records, please contact Kim Dave directly at{' '}
                <a href={`mailto:${siteSettings.email}`} className="inline-link">
                  {siteSettings.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};
