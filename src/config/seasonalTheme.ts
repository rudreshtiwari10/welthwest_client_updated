/**
 * Seasonal theme switch — the ONE place to change festive styling.
 *
 *   ACTIVE_SEASON = 'christmas'  -> Christmas look + promo bar
 *   ACTIVE_SEASON = 'newyear'    -> New Year look + promo bar
 *   ACTIVE_SEASON = 'none'       -> normal site (nothing seasonal renders)
 *   ACTIVE_SEASON = 'auto'       -> picks by date window (Christmas until 31 Dec,
 *                                   New Year 1-10 Jan, then normal site)
 *
 * You can also override without touching code via the env var
 * REACT_APP_SEASON=christmas|newyear|none (needs a rebuild).
 *
 * With 'auto', each season's date window decides: outside every window the
 * site is normal, so a forgotten switch never leaves Christmas up in March.
 * Naming a season ('christmas' / 'newyear') forces it on regardless of dates.
 */

export type SeasonKey = 'christmas' | 'newyear' | 'none' | 'auto';

export const ACTIVE_SEASON: SeasonKey = 'auto';

/** Shared contact details used by the promo bar. */
export const SEASON_CONTACT = {
  email: 'contact@welthwest.com',
  // Digits only, with country code (+91-8532821733).
  whatsapp: '918532821733',
  whatsappMessage:
    "Hi WelthWest! I'd like to claim the FREE 7-day Algo Trading Bot trial. Please share my Username and Password to log in.",
};

/** wa.me link that opens WhatsApp with the trial request pre-written. */
export const seasonWhatsAppLink = () =>
  `https://wa.me/${SEASON_CONTACT.whatsapp}?text=${encodeURIComponent(SEASON_CONTACT.whatsappMessage)}`;

export interface SeasonConfig {
  key: 'christmas' | 'newyear';
  /** ISO dates, inclusive. Leave undefined for no limit. */
  start?: string;
  end?: string;
  /** Messages scrolled in the top bar. */
  barMessages: string[];
  /** Short greeting shown on Home and the three feature pages. */
  greeting: string;
  /** Emoji used as small accents. Keep it to one or two. */
  icon: string;
  /** Bar background (CSS gradient). */
  barBackground: string;
  /** Accent colours used by the CSS layer. */
  accent: string;
  accent2: string;
  /** Falling particles: snow for Christmas, sparkle for New Year. */
  particle: 'snow' | 'sparkle';
}

export const SEASONS: Record<'christmas' | 'newyear', SeasonConfig> = {
  christmas: {
    key: 'christmas',
    start: '2026-12-15',
    end: '2026-12-31',
    icon: '🎄',
    greeting: 'Merry Christmas from WelthWest',
    barMessages: [
      '🎄 NEW LAUNCH: WelthWest Algo Trading Bot is live!',
      '🎁 Christmas Gift: FREE 7-day Algo Trial',
      '📩 Email: contact@welthwest.com or WhatsApp us for your login details',
    ],
    barBackground: 'linear-gradient(90deg, #7f1d1d 0%, #b91c1c 35%, #166534 65%, #14532d 100%)',
    accent: '#dc2626',
    accent2: '#16a34a',
    particle: 'snow',
  },
  newyear: {
    key: 'newyear',
    start: '2027-01-01',
    end: '2027-01-10',
    icon: '🎆',
    greeting: 'Happy New Year 2027 from WelthWest',
    barMessages: [
      '🎆 NEW LAUNCH: WelthWest Algo Trading Bot is live!',
      '✨ New Year Gift: FREE 7-day Algo Trial',
      '📩 Email: contact@welthwest.com or WhatsApp us for your login details',
    ],
    barBackground: 'linear-gradient(90deg, #0f172a 0%, #1e3a8a 40%, #a16207 75%, #0f172a 100%)',
    accent: '#eab308',
    accent2: '#3b82f6',
    particle: 'sparkle',
  },
};

function resolveKey(): SeasonKey {
  const env = (process.env.REACT_APP_SEASON || '').toLowerCase();
  if (env === 'christmas' || env === 'newyear' || env === 'none' || env === 'auto') return env;
  return ACTIVE_SEASON;
}

/** Returns the active season config, or null for the normal site. */
export function getActiveSeason(now: Date = new Date()): SeasonConfig | null {
  const key = resolveKey();
  if (key === 'none') return null;
  // Local date (not UTC) so the switch happens at local midnight.
  const day = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const inWindow = (c: SeasonConfig) => (!c.start || day >= c.start) && (!c.end || day <= c.end);
  if (key === 'auto') return Object.values(SEASONS).find(inWindow) || null;
  // A season set by name shows regardless of dates (useful to preview it).
  return SEASONS[key];
}

/** Routes that get the small festive greeting. */
export const SEASONAL_ROUTES = ['/', '/welth-ai-assistant', '/welth-lab', '/ai-screener'];
