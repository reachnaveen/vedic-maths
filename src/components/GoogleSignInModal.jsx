import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Check, Copy, ShieldCheck, KeyRound, ExternalLink, AlertCircle } from 'lucide-react';
import {
  getGoogleClientId,
  getEnvGoogleClientId,
  setRuntimeGoogleClientId,
  isValidGoogleClientIdFormat,
  loadGoogleIdentityScript,
  decodeGoogleCredential
} from '../utils/googleAuth';
import { soundFX } from '../utils/sound';

export function GoogleGLogo({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export default function GoogleSignInModal({ onSuccess, onClose }) {
  const [clientId, setClientId] = useState(() => getGoogleClientId());
  const [inputClientId, setInputClientId] = useState(() => getGoogleClientId());
  const [showConfigEditor, setShowConfigEditor] = useState(() => !getGoogleClientId());
  const [gisStatus, setGisStatus] = useState('idle'); // 'idle' | 'loading' | 'ready' | 'error'
  const [gisError, setGisError] = useState('');
  const [copiedOrigin, setCopiedOrigin] = useState('');
  const btnContainerRef = useRef(null);

  const envClientId = getEnvGoogleClientId();
  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://127.0.0.1:5173';
  const originsToRegister = Array.from(
    new Set(['https://reachnaveen.github.io', currentOrigin])
  );

  useEffect(() => {
    if (!clientId || showConfigEditor) return;

    let cancelled = false;
    setGisStatus('loading');
    setGisError('');

    loadGoogleIdentityScript()
      .then((googleId) => {
        if (cancelled) return;
        googleId.initialize({
          client_id: clientId,
          callback: (response) => {
            const user = decodeGoogleCredential(response?.credential);
            if (user) {
              soundFX.celebrate();
              onSuccess(user);
            } else {
              setGisError('Could not read Google sign-in response. Please try again.');
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true
        });

        if (btnContainerRef.current) {
          btnContainerRef.current.innerHTML = '';
          googleId.renderButton(btnContainerRef.current, {
            type: 'standard',
            theme: 'filled_blue',
            size: 'large',
            shape: 'pill',
            text: 'signin_with',
            width: 280
          });
        }
        setGisStatus('ready');
      })
      .catch((err) => {
        if (cancelled) return;
        setGisStatus('error');
        setGisError(err?.message || 'Failed to load Google Sign-In');
      });

    return () => {
      cancelled = true;
    };
  }, [clientId, showConfigEditor, onSuccess]);

  const handleSaveClientId = (e) => {
    e.preventDefault();
    const trimmed = inputClientId.trim();
    if (!isValidGoogleClientIdFormat(trimmed)) {
      setGisError('Please paste a valid Google OAuth Client ID ending in .apps.googleusercontent.com');
      return;
    }
    soundFX.playStepJingle();
    setRuntimeGoogleClientId(trimmed);
    setClientId(trimmed);
    setGisError('');
    setShowConfigEditor(false);
  };

  const handleCopyOrigin = async (origin) => {
    try {
      await navigator.clipboard.writeText(origin);
      setCopiedOrigin(origin);
      soundFX.pop();
      setTimeout(() => setCopiedOrigin(''), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 16 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[2rem] border-4 border-sky-200 max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center shadow-xs">
              <GoogleGLogo className="w-7 h-7" />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl text-slate-900 leading-tight">
                Sign in with Google
              </h2>
              <p className="text-xs font-bold text-slate-500">
                Save your own Star Backpack, Buddy Avatar &amp; Background World!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Google Sign-In dialog"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ready state: official Google Identity Services button */}
        {clientId && !showConfigEditor ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-gradient-to-br from-sky-50 via-white to-violet-50 border-2 border-sky-200 p-5 flex flex-col items-center gap-4 text-center">
              <p className="text-sm font-bold text-slate-700">
                Sign in with your Google account to keep your own math profile on this device. Your guest stars will merge automatically!
              </p>

              <div className="min-h-[46px] flex items-center justify-center">
                <div ref={btnContainerRef} />
                {gisStatus === 'loading' && (
                  <span className="text-xs font-extrabold text-sky-600 animate-pulse">
                    Loading Google Sign-In button...
                  </span>
                )}
              </div>

              {gisError && (
                <div className="w-full rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-bold text-rose-700 flex items-start gap-2 text-left">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{gisError}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-4 h-4" />
                <span>Client-only Google IdP — zero external tracking or servers</span>
              </div>
            </div>

            {!envClientId && (
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1">
                <span className="truncate max-w-[260px]">Client ID: {clientId}</span>
                <button
                  type="button"
                  onClick={() => setShowConfigEditor(true)}
                  className="text-violet-600 hover:text-violet-800 underline cursor-pointer"
                >
                  Change Client ID
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Parent / Owner 1-Time Setup State */
          <div className="space-y-4">
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-4 space-y-3">
              <div className="flex items-center gap-2 font-display font-bold text-base text-amber-900">
                <KeyRound className="w-5 h-5 text-amber-600" />
                One-Time Setup: Connect Free Google OAuth Client ID
              </div>
              <ol className="text-xs font-bold text-amber-900/90 space-y-2 list-decimal list-inside">
                <li>
                  Open{' '}
                  <a
                    href="https://console.cloud.google.com/apis/credentials"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-700 underline inline-flex items-center gap-0.5"
                  >
                    Google Cloud Console → Credentials
                    <ExternalLink className="w-3 h-3" />
                  </a>{' '}
                  and click <strong>Create Credentials → OAuth client ID → Web application</strong>.
                </li>
                <li>
                  Add these exact <strong>Authorized JavaScript origins</strong>:
                  <div className="mt-1.5 space-y-1.5 pl-4">
                    {originsToRegister.map((origin) => (
                      <div
                        key={origin}
                        className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-xl border border-amber-200"
                      >
                        <code className="text-[11px] font-mono text-slate-800">{origin}</code>
                        <button
                          type="button"
                          onClick={() => handleCopyOrigin(origin)}
                          className="text-[11px] font-extrabold text-sky-700 hover:text-sky-900 flex items-center gap-1 cursor-pointer"
                        >
                          {copiedOrigin === origin ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copy
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </li>
                <li>
                  Paste your Client ID below to test right now — and add it as GitHub repo variable{' '}
                  <code className="bg-white px-1.5 py-0.5 rounded border border-amber-200">
                    VITE_GOOGLE_CLIENT_ID
                  </code>{' '}
                  so GitHub Pages activates it automatically!
                </li>
              </ol>
            </div>

            <form onSubmit={handleSaveClientId} className="space-y-3">
              <div>
                <label
                  htmlFor="google-client-id-input"
                  className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1"
                >
                  Google OAuth Client ID
                </label>
                <input
                  id="google-client-id-input"
                  type="text"
                  value={inputClientId}
                  onChange={(e) => {
                    setInputClientId(e.target.value);
                    setGisError('');
                  }}
                  placeholder="1234567890-abcdef.apps.googleusercontent.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-400 focus:outline-none text-xs font-mono text-slate-800"
                />
              </div>

              {gisError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs font-bold text-rose-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{gisError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2">
                {clientId && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowConfigEditor(false);
                      setGisError('');
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  className="btn-3d px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-display font-bold text-sm border-b-4 border-indigo-800 cursor-pointer"
                >
                  Save &amp; Enable Google Sign-In
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Footer Guest Option */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-400">
            Kids can always play without signing in!
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs cursor-pointer"
          >
            Continue as Guest
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
