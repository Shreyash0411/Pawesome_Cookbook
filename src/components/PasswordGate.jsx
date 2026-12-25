import React, { useState } from 'react';
import { ChefHat, Eye, EyeOff, Lock, ArrowRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

// Default SHA-256 hash fallback when VITE_APP_PASSWORD is not set in environment variables.
// Set VITE_APP_PASSWORD in Vercel/Netlify (or .env.local) to override with your own password.
const DEFAULT_PASSWORD_HASH =
  'b73e1ae136d3b633ce7e7b3e0c647c037b11e38a25bcc01b4e7275d08f566bfd';

async function sha256Hex(value) {
  const data = new TextEncoder().encode(value);
  const digest = await window.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function verifyPassword(entered) {
  const candidate = entered.trim();
  if (!candidate) return false;

  const envPassword = import.meta.env.VITE_APP_PASSWORD;
  if (typeof envPassword === 'string' && envPassword.length > 0) {
    return candidate === envPassword.trim();
  }

  const envHash = import.meta.env.VITE_APP_PASSWORD_HASH;
  const targetHash =
    typeof envHash === 'string' && envHash.length > 0
      ? envHash.trim().toLowerCase()
      : DEFAULT_PASSWORD_HASH;

  if (!window.crypto?.subtle) {
    // Graceful error if served over an insecure non-localhost HTTP origin without VITE_APP_PASSWORD
    throw new Error('INSECURE_CONTEXT');
  }

  const hash = await sha256Hex(candidate);
  return hash === targetHash;
}

export default function PasswordGate({ onUnlock, isDark, onToggleTheme }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);
  const [shaking, setShaking] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('Please enter the cafe password.');
      triggerShake();
      return;
    }

    setChecking(true);
    setError('');
    try {
      const ok = await verifyPassword(password);
      if (ok) {
        onUnlock(remember);
      } else {
        setError('Incorrect password. Please try again.');
        triggerShake();
      }
    } catch {
      setError(
        'Secure check unavailable on this connection. Open via HTTPS or localhost.'
      );
      triggerShake();
    } finally {
      setChecking(false);
    }
  };

  const triggerShake = () => {
    setShaking(false);
    requestAnimationFrame(() => setShaking(true));
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#FAF6F0] dark:bg-[#16110E] px-4 py-10 text-[#231A15] dark:text-[#F5EDE3] transition-colors">
      {/* Top-right theme switcher */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>

      <div className="w-full max-w-sm">
        <div
          className={`bg-white dark:bg-[#211A16] rounded-3xl border border-[#EAE0D3] dark:border-[#352A23] shadow-[0_14px_40px_-16px_rgba(35,26,21,0.12)] dark:shadow-[0_18px_48px_-16px_rgba(0,0,0,0.55)] p-7 sm:p-8 ${
            shaking ? 'animate-shake' : 'animate-modal-in'
          }`}
          onAnimationEnd={() => {
            if (shaking) setShaking(false);
          }}
        >
          {/* Brand mark */}
          <div className="flex flex-col items-center text-center mb-7">
            <div className="w-14 h-14 rounded-2xl bg-[#231A15] dark:bg-[#D9A77B] text-[#FAF6F0] dark:text-[#1B1410] flex items-center justify-center shadow-sm mb-4">
              <ChefHat className="w-7 h-7" />
            </div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">
              Pawesome CookBook
            </h1>
            <p className="text-sm text-[#7A685B] dark:text-[#B4A395] mt-1.5 leading-relaxed">
              Enter the cafe password to view recipes &amp; SOPs.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="cafe-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#6F5E52] dark:text-[#B4A395] mb-2"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="w-4 h-4 text-[#8C7B6E] dark:text-[#9C8A7C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="cafe-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  inputMode="text"
                  autoComplete="current-password"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  autoFocus
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter password (letters & numbers)"
                  className={`w-full pl-10 pr-11 py-3 rounded-2xl bg-[#FAF6F0]/70 dark:bg-[#17120F] border text-base text-[#231A15] dark:text-[#F5EDE3] placeholder:text-[#A39386] dark:placeholder:text-[#78685B] placeholder:text-sm focus:bg-white dark:focus:bg-[#1A1410] focus:outline-none focus:ring-3 transition-all ${
                    error
                      ? 'border-[#C44D4D] focus:border-[#C44D4D] focus:ring-[#C44D4D]/15'
                      : 'border-[#E6DACB] dark:border-[#3A2E26] focus:border-[#A6562E] dark:focus:border-[#D9A77B] focus:ring-[#A6562E]/15 dark:focus:ring-[#D9A77B]/20'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-xl text-[#8C7B6E] dark:text-[#9C8A7C] hover:bg-[#EFE7DC] dark:hover:bg-[#31261F] hover:text-[#231A15] dark:hover:text-[#F5EDE3] transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              <p className="mt-2 text-[11px] text-[#8C7B6E] dark:text-[#8E7D6F]">
                Supports both alphabets and numbers (full QWERTY keyboard).
              </p>

              {error && (
                <p
                  role="alert"
                  className="mt-2 text-xs font-medium text-[#B33939] dark:text-[#F28B82]"
                >
                  {error}
                </p>
              )}
            </div>

            <label className="flex items-center gap-2.5 text-sm text-[#5E4D42] dark:text-[#C7B8AA] cursor-pointer select-none pt-0.5">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded accent-[#231A15] dark:accent-[#D9A77B] cursor-pointer"
              />
              <span>Keep me unlocked on this device</span>
            </label>

            <button
              type="submit"
              disabled={checking}
              className="w-full py-3 px-4 rounded-2xl bg-[#231A15] dark:bg-[#D9A77B] hover:bg-[#3A2C24] dark:hover:bg-[#E4B890] active:scale-[0.99] disabled:opacity-60 text-[#FAF6F0] dark:text-[#1B1410] text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>{checking ? 'Checking…' : 'Unlock CookBook'}</span>
              {!checking && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
        </div>

        <p className="text-center text-[11px] text-[#9A8A7D] dark:text-[#7D6C5F] mt-5">
          Private cafe link · Shared for kitchen staff use only
        </p>
      </div>
    </div>
  );
}
