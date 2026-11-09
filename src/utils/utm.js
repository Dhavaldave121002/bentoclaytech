const STORAGE_KEY = 'bentoclay_first_touch_v1';
const COOKIE_NAME = 'bentoclay_ft_utm';
const TRACKED_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];

function readCookie(name) {
  if (typeof document === 'undefined') return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match[1]));
  } catch {
    return null;
  }
}

function writeCookie(name, value, days = 30) {
  if (typeof document === 'undefined') return;
  const maxAge = days * 86400;
  document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function captureFirstTouchAttribution() {
  if (typeof window === 'undefined') return {};

  let existing = null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) existing = JSON.parse(raw);
  } catch {
    // sessionStorage unavailable
  }

  if (!existing) {
    existing = readCookie(COOKIE_NAME);
  }

  const params = new URLSearchParams(window.location.search || '');
  const incomingUtms = {};
  let hasNewUtm = false;
  for (const key of TRACKED_KEYS) {
    const val = params.get(key);
    if (val) {
      incomingUtms[key] = val.trim();
      hasNewUtm = true;
    }
  }

  // First-touch: record initial session data once; if existing lacks UTM params and a tagged visit arrives, fill missing UTM keys
  const baseData = existing && typeof existing === 'object' ? { ...existing } : {
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: '',
    gclid: '',
    referrer: document.referrer || 'direct',
    landing_page: window.location.pathname + window.location.search,
    first_seen_at: new Date().toISOString()
  };

  if (!existing || (hasNewUtm && !baseData.utm_source && !baseData.gclid)) {
    for (const key of TRACKED_KEYS) {
      if (incomingUtms[key]) baseData[key] = incomingUtms[key];
    }
  }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(baseData));
  } catch {
    // ignore storage errors
  }
  writeCookie(COOKIE_NAME, baseData, 30);

  return baseData;
}

export function getAttributionData() {
  if (typeof window === 'undefined') return {};
  return captureFirstTouchAttribution();
}
