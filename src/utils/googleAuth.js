/**
 * Lightweight Google Identity Services (GIS) helper for client-only Google Sign-In.
 * Works on GitHub Pages, localhost, and any static HTTPS host with zero backend required.
 */

const USER_STORAGE_KEY = 'speed_math_google_user_v1';
const RUNTIME_CLIENT_ID_KEY = 'speed_math_google_client_id';
const GIS_SCRIPT_URL = 'https://accounts.google.com/gsi/client';

let gisLoadPromise = null;

export function getEnvGoogleClientId() {
  return (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();
}

export function getRuntimeGoogleClientId() {
  try {
    return (localStorage.getItem(RUNTIME_CLIENT_ID_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function getGoogleClientId() {
  return getEnvGoogleClientId() || getRuntimeGoogleClientId();
}

export function setRuntimeGoogleClientId(clientId) {
  try {
    const clean = (clientId || '').trim();
    if (clean) {
      localStorage.setItem(RUNTIME_CLIENT_ID_KEY, clean);
    } else {
      localStorage.removeItem(RUNTIME_CLIENT_ID_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function isValidGoogleClientIdFormat(clientId) {
  const clean = (clientId || '').trim();
  return clean.length > 20 && clean.endsWith('.apps.googleusercontent.com');
}

/**
 * Decodes the JWT payload returned by Google Identity Services credential callback.
 * Handles base64url and multi-byte UTF-8 names safely.
 */
export function decodeGoogleCredential(jwt) {
  try {
    const parts = String(jwt || '').split('.');
    if (parts.length < 2) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const jsonText = new TextDecoder().decode(bytes);
    const payload = JSON.parse(jsonText);

    if (!payload?.sub) return null;

    return {
      sub: String(payload.sub),
      name: payload.name || payload.given_name || 'Math Explorer',
      givenName: payload.given_name || (payload.name || 'Explorer').split(' ')[0],
      email: payload.email || '',
      picture: payload.picture || '',
      signedInAt: Date.now()
    };
  } catch {
    return null;
  }
}

export function loadSavedGoogleUser() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.sub ? parsed : null;
  } catch {
    return null;
  }
}

export function saveGoogleUser(user) {
  try {
    if (user?.sub) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function clearGoogleUser() {
  saveGoogleUser(null);
  try {
    window.google?.accounts?.id?.disableAutoSelect();
  } catch {
    // Ignore if GIS script not loaded
  }
}

/**
 * Dynamically injects Google Identity Services script once and resolves when `window.google.accounts.id` is ready.
 */
export function loadGoogleIdentityScript() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.google?.accounts?.id) {
    return Promise.resolve(window.google.accounts.id);
  }
  if (gisLoadPromise) return gisLoadPromise;

  gisLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GIS_SCRIPT_URL}"]`);
    if (existing) {
      existing.addEventListener('load', () => {
        if (window.google?.accounts?.id) resolve(window.google.accounts.id);
        else reject(new Error('Google Identity Services failed to initialize'));
      });
      existing.addEventListener('error', () => {
        gisLoadPromise = null;
        reject(new Error('Could not load Google Sign-In script'));
      });
      return;
    }

    const script = document.createElement('script');
    script.src = GIS_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.google?.accounts?.id) {
        resolve(window.google.accounts.id);
      } else {
        gisLoadPromise = null;
        reject(new Error('Google Identity Services unavailable'));
      }
    };
    script.onerror = () => {
      gisLoadPromise = null;
      reject(new Error('Could not reach Google Sign-In (check internet or ad blocker)'));
    };
    document.head.appendChild(script);
  });

  return gisLoadPromise;
}
