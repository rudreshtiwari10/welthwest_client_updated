/**
 * Product usage tracking (Welth Lab, Market Regime, Welth AI Assistant).
 *
 *   track('welth_lab', 'run', { details: { strategy: 'SMA cross' }, success: true, duration_ms: 1200 })
 *
 * - Logged-in users are identified server-side from the JWT.
 * - Visitors get a random anon_id kept in localStorage; when they log in the
 *   server links their earlier events to the account.
 * - Events are batched and flushed every few seconds, and on page hide via
 *   sendBeacon, so tracking never slows the UI. Failures are swallowed.
 * - Never put chat text, passwords or other personal data in `details`.
 */

export type Product = 'welth_lab' | 'market_regime' | 'ai_assistant' | 'site';

export interface TrackOptions {
  details?: Record<string, unknown>;
  success?: boolean;
  error?: string;
  duration_ms?: number;
}

interface QueuedEvent extends TrackOptions {
  product: Product;
  event: string;
  page: string;
}

const ANON_KEY = 'ww_anon_id';
const SESSION_KEY = 'ww_session_id';
const UTM_KEY = 'ww_utm';
const FLUSH_MS = 4000;
const MAX_BATCH = 20;

// Same normalisation as backtestIndia.ts: local .env omits the /api segment.
function apiRoot(): string {
  const raw = (process.env.REACT_APP_API_URL || 'https://stock-market-api.onrender.com/api').replace(/\/+$/, '');
  return raw.endsWith('/api') ? raw : `${raw}/api`;
}

function randomId(): string {
  try {
    return crypto.randomUUID().replace(/-/g, '');
  } catch {
    return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
  }
}

function stored(storage: Storage, key: string): string {
  try {
    let v = storage.getItem(key);
    if (!v) {
      v = randomId();
      storage.setItem(key, v);
    }
    return v;
  } catch {
    return 'nostorage0000';
  }
}

/** First-touch UTM params for this browser session (e.g. from a WhatsApp or YouTube link). */
function utm(): Record<string, string> | undefined {
  try {
    const saved = sessionStorage.getItem(UTM_KEY);
    if (saved) return JSON.parse(saved);
    const p = new URLSearchParams(window.location.search);
    const out: Record<string, string> = {};
    ['source', 'medium', 'campaign', 'content'].forEach((k) => {
      const v = p.get(`utm_${k}`);
      if (v) out[k] = v.slice(0, 100);
    });
    if (!Object.keys(out).length) return undefined;
    sessionStorage.setItem(UTM_KEY, JSON.stringify(out));
    return out;
  } catch {
    return undefined;
  }
}

let queue: QueuedEvent[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;

function payload(events: QueuedEvent[]) {
  return {
    events,
    anon_id: stored(localStorage, ANON_KEY),
    session_id: stored(sessionStorage, SESSION_KEY),
    referrer: document.referrer || undefined,
    utm: utm(),
  };
}

function flush(useBeacon = false): void {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  while (queue.length) {
    const batch = queue.splice(0, MAX_BATCH);
    const body = JSON.stringify(payload(batch));
    const token = localStorage.getItem('access_token');
    // sendBeacon can't carry the Authorization header, so only use it for
    // visitors (or as a last resort when the page is being hidden).
    if (useBeacon && navigator.sendBeacon && !token) {
      navigator.sendBeacon(`${apiRoot()}/events`, new Blob([body], { type: 'application/json' }));
      continue;
    }
    fetch(`${apiRoot()}/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body,
      keepalive: true,
    }).catch(() => {});
  }
}

if (typeof window !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush(true);
  });
}

export function track(product: Product, event: string, opts: TrackOptions = {}): void {
  try {
    queue.push({ product, event, page: window.location.pathname, ...opts });
    if (queue.length >= MAX_BATCH) flush();
    else if (!timer) timer = setTimeout(() => flush(), FLUSH_MS);
  } catch {
    /* tracking must never break the page */
  }
}

/** Times an async action and records it with success/failure. Returns the action's result. */
export async function trackTimed<T>(
  product: Product,
  event: string,
  details: Record<string, unknown>,
  action: () => Promise<T>,
  resultDetails?: (result: T) => Record<string, unknown>
): Promise<T> {
  const start = performance.now();
  try {
    const result = await action();
    track(product, event, {
      details: { ...details, ...(resultDetails ? safe(() => resultDetails(result)) : {}) },
      success: true,
      duration_ms: Math.round(performance.now() - start),
    });
    return result;
  } catch (e: any) {
    track(product, event, {
      details,
      success: false,
      error: String(e?.response?.data?.error || e?.message || e).slice(0, 200),
      duration_ms: Math.round(performance.now() - start),
    });
    throw e;
  }
}

function safe(fn: () => Record<string, unknown>): Record<string, unknown> {
  try {
    return fn() || {};
  } catch {
    return {};
  }
}

/** Rough question type from a chat message. Only the label is sent, never the text. */
export function questionType(text: string): string {
  const t = text.toLowerCase();
  if (/\b(vs|versus|compare|comparison|better than)\b/.test(t)) return 'comparison';
  if (/\b(market|nifty|sensex|today|brief|news|sector)\b/.test(t)) return 'market_brief';
  if (/\b(what is|explain|how does|meaning|define|difference between)\b/.test(t)) return 'concept';
  if (/\b(buy|sell|target|price|analy[sz]e|technical|fundamental|stock)\b/.test(t) || /\b[A-Z]{3,}\b/.test(text))
    return 'stock';
  return 'other';
}
