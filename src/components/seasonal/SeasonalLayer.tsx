import React, { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import {
  getActiveSeason,
  seasonWhatsAppLink,
  SEASONAL_ROUTES,
  SeasonConfig,
} from '../../config/seasonalTheme';
import './seasonal.css';
import { track } from '../../services/tracking';

/**
 * Everything seasonal lives here. Mounted once in App.tsx.
 * When no season is active this renders nothing and clears the CSS hooks,
 * so the site is exactly the normal design.
 */

const BAR_HEIGHT = 36; // px — keep in sync with .season-bar height in seasonal.css

const WhatsAppIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.68 2.77a9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44zm8.04-17.49A11.3 11.3 0 0 0 12.05.68C5.78.68.68 5.78.67 12.05c0 2 .52 3.96 1.52 5.68L.57 23.4l5.8-1.52a11.33 11.33 0 0 0 5.67 1.45h.01c6.27 0 11.37-5.1 11.38-11.37 0-3.04-1.18-5.9-3.33-8.05z"/>
  </svg>
);

const PromoBar: React.FC<{ season: SeasonConfig }> = ({ season }) => {
  // Message set rendered twice so the marquee loops seamlessly.
  const items = (
    <>
      {season.barMessages.map((m, i) => (
        <span key={i} className="season-bar__item">
          {m}
          <span className="season-bar__dot" aria-hidden>
            ✦
          </span>
        </span>
      ))}
    </>
  );

  return (
    <div className="season-bar" style={{ background: season.barBackground }} role="region" aria-label="Seasonal offer">
      <div className="season-bar__track">
        <div className="season-bar__scroll">
          {items}
          {items}
        </div>
      </div>
      <div className="season-bar__cta">
        <a
          href={seasonWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="season-bar__btn season-bar__btn--wa"
          onClick={() => track('site', 'seasonal_whatsapp_click', { details: { placement: 'top_bar', season: season.key } })}
        >
          <WhatsAppIcon /> WhatsApp us
        </a>
      </div>
    </div>
  );
};

/** Light, sparse particles. Disabled for prefers-reduced-motion via CSS. */
const Particles: React.FC<{ type: SeasonConfig['particle'] }> = ({ type }) => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: Math.round(Math.random() * 100),
        delay: -Math.round(Math.random() * 20),
        duration: 14 + Math.round(Math.random() * 12),
        size: 4 + Math.round(Math.random() * 5),
        key: i,
      })),
    []
  );
  return (
    <div className={`season-particles season-particles--${type}`} aria-hidden>
      {flakes.map((f) => (
        <span
          key={f.key}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

const Greeting: React.FC<{ season: SeasonConfig }> = ({ season }) => (
  <div className="season-greeting" aria-hidden>
    <span>{season.icon}</span> {season.greeting}
  </div>
);

const SeasonalLayer: React.FC<{ hideBar?: boolean }> = ({ hideBar }) => {
  const season = getActiveSeason();
  const { pathname } = useLocation();
  const showBar = !!season && !hideBar;

  // CSS hooks on <html>: data-season for accents, --season-bar-h for layout offset.
  useEffect(() => {
    const root = document.documentElement;
    if (season) root.dataset.season = season.key;
    else delete root.dataset.season;
    root.style.setProperty('--season-bar-h', showBar ? `${BAR_HEIGHT}px` : '0px');
    if (season) {
      root.style.setProperty('--season-accent', season.accent);
      root.style.setProperty('--season-accent-2', season.accent2);
    }
    return () => {
      delete root.dataset.season;
      root.style.setProperty('--season-bar-h', '0px');
    };
  }, [season, showBar]);

  if (!season) return null;

  const onFeatureRoute = SEASONAL_ROUTES.includes(pathname);

  return (
    <>
      {showBar && <PromoBar season={season} />}
      {onFeatureRoute && <Particles type={season.particle} />}
      {onFeatureRoute && <Greeting season={season} />}
    </>
  );
};

export default SeasonalLayer;

/** Small festive chip for the home hero. Renders nothing outside a season. */
export const SeasonalHeroChip: React.FC = () => {
  const season = getActiveSeason();
  if (!season) return null;
  return (
    <a
      href={seasonWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="season-hero-chip"
      onClick={() => track('site', 'seasonal_whatsapp_click', { details: { placement: 'hero', season: season.key } })}
    >
      <span aria-hidden className="season-hero-chip__gift">{season.key === 'christmas' ? '🎁' : '✨'}</span>
      {season.key === 'christmas' ? 'Christmas Gift' : 'New Year Gift'}: FREE 7-day Algo Trading Bot trial
      <span className="season-hero-chip__wa">
        <WhatsAppIcon /> WhatsApp
      </span>
    </a>
  );
};

/** Tiny ornament pinned to a feature card corner. Renders nothing outside a season. */
export const SeasonalOrnament: React.FC = () => {
  const season = getActiveSeason();
  if (!season) return null;
  return (
    <span className="season-ornament" aria-hidden>
      {season.key === 'christmas' ? '🎄' : '🎆'}
    </span>
  );
};
