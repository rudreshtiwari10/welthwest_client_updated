/**
 * Seasonal theme switch — the ONE place to change festive styling.
 *
 *   ACTIVE_SEASON = 'christmas'  -> Christmas look + promo bar
 *   ACTIVE_SEASON = 'newyear'    -> Winter New Year look + promo bar
 *   ACTIVE_SEASON = 'winter'     -> same winter look without New Year wording
 *   ACTIVE_SEASON = 'none'       -> normal site (nothing seasonal renders)
 *   ACTIVE_SEASON = 'auto'       -> picks by date window (Christmas until 27 Dec,
 *                                   New Year 28 Dec-10 Jan, Winter 11 Jan-28 Feb,
 *                                   then normal site)
 *
 * You can also override without touching code via the env var
 * REACT_APP_SEASON=christmas|newyear|winter|none (needs a rebuild).
 *
 * With 'auto', each season's date window decides: outside every window the
 * site is normal, so a forgotten switch never leaves Christmas up in March.
 * Naming a season ('christmas' / 'newyear' / 'winter') forces it on regardless of dates.
 */

export type SeasonName = 'christmas' | 'newyear' | 'winter';
export type SeasonKey = SeasonName | 'none' | 'auto';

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
  key: SeasonName;
  /** ISO dates, inclusive. Leave undefined for no limit. */
  start?: string;
  end?: string;
  /** Messages scrolled in the top bar. */
  barMessages: string[];
  /** Short greeting shown on Home and the three feature pages. */
  greeting: string;
  /** Emoji used as small accents. Keep it to one or two. */
  icon: string;
  /** Home hero badge: emoji and offer name ("<label>: FREE 7-day ..."). */
  giftIcon: string;
  giftLabel: string;
  /** Emoji pinned to the feature buttons. */
  ornament: string;
  /** Bar background (CSS gradient). */
  barBackground: string;
  /** Accent colours used by the CSS layer. */
  accent: string;
  accent2: string;
  /** Falling particles: plain snow, or snow mixed with gold sparkle. */
  particle: 'snow' | 'snow-gold';
}

export const SEASONS: Record<SeasonName, SeasonConfig> = {
  christmas: {
    key: 'christmas',
    start: '2026-12-15',
    end: '2026-12-27',
    icon: '🎄',
    greeting: 'Merry Christmas from WelthWest',
    giftIcon: '🎁',
    giftLabel: 'Christmas Gift',
    ornament: '🎄',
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
    start: '2026-12-28',
    end: '2027-01-10',
    icon: '🎆',
    greeting: 'Happy New Year 2027 from WelthWest',
    giftIcon: '✨',
    giftLabel: 'New Year Gift',
    ornament: '❄️',
    barMessages: [
      '❄️ Happy New Year 2027 from WelthWest!',
      '🎆 NEW LAUNCH: WelthWest Algo Trading Bot is live!',
      '✨ New Year Gift: FREE 7-day Algo Trial',
      '📩 Email: contact@welthwest.com or WhatsApp us for your login details',
    ],
    barBackground: 'linear-gradient(90deg, #0b1f3a 0%, #1e40af 35%, #0369a1 65%, #a16207 88%, #0b1f3a 100%)',
    accent: '#0284c7',
    accent2: '#ca8a04',
    particle: 'snow-gold',
  },
  winter: {
    key: 'winter',
    start: '2027-01-11',
    end: '2027-02-28',
    icon: '❄️',
    greeting: 'Warm winter wishes from WelthWest',
    giftIcon: '❄️',
    giftLabel: 'Winter Offer',
    ornament: '❄️',
    barMessages: [
      '❄️ NEW LAUNCH: WelthWest Algo Trading Bot is live!',
      '⛄ Winter Offer: FREE 7-day Algo Trial',
      '📩 Email: contact@welthwest.com or WhatsApp us for your login details',
    ],
    barBackground: 'linear-gradient(90deg, #0b1f3a 0%, #1e40af 35%, #0369a1 70%, #0b1f3a 100%)',
    accent: '#0284c7',
    accent2: '#6366f1',
    particle: 'snow',
  },
};

function resolveKey(): SeasonKey {
  const env = (process.env.REACT_APP_SEASON || '').toLowerCase();
  if (env === 'christmas' || env === 'newyear' || env === 'winter' || env === 'none' || env === 'auto') return env;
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
