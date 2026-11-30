import React, { useEffect, useState, useCallback } from 'react';
import '../../styles/splash.css';

const SESSION_KEY = 'kimdave_splash_seen';

// Crisp editorial timing (~1.7s total: 0.85s entrance + 0.35s hold + 0.5s shutter split)
const HOLD_DURATION_MS = 1200;
const SPLIT_DURATION_MS = 500;
const FAST_SKIP_MS = 340;

// Gentle reduced-motion timing (~0.7s total opacity fade, no spatial motion)
const REDUCED_HOLD_MS = 420;
const REDUCED_FADE_MS = 280;

function getSearchParams(): URLSearchParams | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search);
}

function isHoldPreviewMode(): boolean {
  const params = getSearchParams();
  return params?.get('splash_hold') === '1';
}

function shouldShowSplashOnBoot(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const params = getSearchParams();
    if (
      params?.get('replay') === '1' ||
      params?.get('splash') === '1' ||
      params?.get('splash_hold') === '1'
    ) {
      return true;
    }
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

function markSplashSeen(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Ignore storage restrictions in private browsing modes
  }
}

export const SplashScreen: React.FC = () => {
  const [phase, setPhase] = useState<'active' | 'splitting' | 'done'>(() =>
    shouldShowSplashOnBoot() ? 'active' : 'done'
  );
  const [isFastExit, setIsFastExit] = useState(false);

  const startSplit = useCallback((fast = false) => {
    markSplashSeen();
    setIsFastExit((prev) => prev || fast);
    setPhase((current) => (current === 'active' ? 'splitting' : current));
  }, []);

  // Phase 1 ('active'): hold cleanly then transition to shutter split
  useEffect(() => {
    if (phase !== 'active') return;
    markSplashSeen();

    if (isHoldPreviewMode()) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const holdMs = prefersReduced ? REDUCED_HOLD_MS : HOLD_DURATION_MS;

    const timerId = window.setTimeout(() => {
      startSplit(false);
    }, holdMs);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [phase, startSplit]);

  // Phase 2 ('splitting'): wait for shutter blades / reduced fade then unmount cleanly
  useEffect(() => {
    if (phase !== 'splitting') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const exitMs = prefersReduced
      ? REDUCED_FADE_MS
      : isFastExit
        ? FAST_SKIP_MS
        : SPLIT_DURATION_MS;

    const timerId = window.setTimeout(() => {
      setPhase('done');
    }, exitMs);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [phase, isFastExit]);

  // Lock page scroll while splash curtain is mounted and allow Escape to skip
  useEffect(() => {
    if (phase === 'done') return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        startSplit(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      if (previousOverflow) {
        document.body.style.overflow = previousOverflow;
      } else {
        document.body.style.removeProperty('overflow');
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [phase, startSplit]);

  if (phase === 'done') return null;

  const isSplitting = phase === 'splitting';
  const overlayClasses = [
    'splash-overlay',
    isSplitting ? 'splash-overlay--splitting' : '',
    isFastExit ? 'splash-overlay--fast' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={overlayClasses}
      role="region"
      aria-label="Kim Dave Photography opening reveal"
      onClick={() => startSplit(true)}
    >
      {/* Focal-plane shutter blades */}
      <div className="splash-blade splash-blade--top" aria-hidden="true" />
      <div className="splash-blade splash-blade--bottom" aria-hidden="true" />

      {/* Optical viewfinder stage */}
      <div className="splash-stage">
        <div className="splash-viewfinder">
          <span className="splash-corner splash-corner--tl" aria-hidden="true" />
          <span className="splash-corner splash-corner--tr" aria-hidden="true" />
          <span className="splash-corner splash-corner--bl" aria-hidden="true" />
          <span className="splash-corner splash-corner--br" aria-hidden="true" />

          {/* Top viewfinder telemetry */}
          <div className="splash-hud splash-hud--top" aria-hidden="true">
            <span className="splash-hud-item">
              <span className="splash-af-dot" />
              <span>LAGOS, NG</span>
            </span>
            <span className="splash-hud-item splash-hud-numeric">AF-S · 01</span>
          </div>

          {/* Center reticle crosshair */}
          <svg
            className="splash-reticle"
            viewBox="0 0 64 64"
            width="64"
            height="64"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M32 6V16M32 48V58M6 32H16M48 32H58" stroke="currentColor" strokeWidth="1" />
            <circle cx="32" cy="32" r="2.25" fill="currentColor" />
          </svg>

          {/* Bottom exposure telemetry + baseline-aligned Skip control */}
          <div className="splash-hud splash-hud--bottom">
            <span className="splash-hud-item splash-hud-numeric" aria-hidden="true">
              <span>f/1.4</span>
              <span className="splash-hud-sep">/</span>
              <span>1/250</span>
              <span className="splash-hud-sep">/</span>
              <span>ISO 100</span>
            </span>

            <button
              type="button"
              className="splash-skip-btn"
              onClick={(e) => {
                e.stopPropagation();
                startSplit(true);
              }}
              aria-label="Skip opening intro"
            >
              Skip
            </button>
          </div>
        </div>

        {/* Kinetic Cinzel wordmark lockup */}
        <div className="splash-brand" aria-label="Kim Dave Photography">
          <span className="splash-mask splash-mask--title">
            <span className="splash-wordmark" aria-hidden="true">
              KIM DAVE
            </span>
          </span>

          <span className="splash-focal-rule" aria-hidden="true" />

          <span className="splash-mask splash-mask--subtitle">
            <span className="splash-subtitle" aria-hidden="true">
              PHOTOGRAPHY
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};
