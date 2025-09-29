'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

async function sha256(input: string): Promise<string> {
  const enc = new TextEncoder();
  const data = enc.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  const sp = useSearchParams();
  const router = useRouter();
  const redirect = sp?.get('redirect') || '/products';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // Client-side hash to match the register flow
      const passwordClientHash = await sha256(password);

      const r = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',  // Important: This ensures cookies are handled
        body: JSON.stringify({ username, password: passwordClientHash })
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j?.message || 'Login failed');
      router.push(redirect);
      router.refresh();
    } catch (err: any) {
      setError(err?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Visual side to match Register */}
            <div className="relative hidden h-full md:block">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-600" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white">
                <h2 className="mb-2 text-2xl font-bold">Welcome back</h2>
                <p className="text-sm text-blue-100">
                  Sign in to continue managing your products with ease.
                </p>
              </div>
            </div>

            {/* Form side */}
            <div className="p-8">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Login</h1>
                <p className="mt-1 text-sm text-slate-600">Enter your credentials to access your dashboard.</p>
              </div>

              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Username</label>
                  <input
                    type="text"
                    autoComplete="username"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm outline-none ring-blue-500 transition focus:border-blue-500 focus:ring-2"
                    placeholder="e.g., alexdoe"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'}
                      autoComplete="current-password"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 pr-10 shadow-sm outline-none ring-blue-500 transition focus:border-blue-500 focus:ring-2"
                      placeholder="Your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      aria-label={showPw ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPw(v => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:bg-slate-100"
                    >
                      {showPw ? (
                        // Eye-off icon
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round"
                            d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 15.338 6.35 18 12 18c1.918 0 3.525-.33 4.86-.914M6.228 6.228A10.45 10.45 0 0112 6c5.65 0 8.774 2.662 10.066 6-.3.79-.72 1.545-1.25 2.242M3 3l18 18M9.88 9.88A3 3 0 0012 15a3 3 0 002.12-.879" />
                        </svg>
                      ) : (
                        // Eye icon
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round"
                            d="M2.036 12.322C3.423 8.943 6.612 6.75 12 6.75c5.389 0 8.578 2.193 9.964 5.572-.32.804-.79 1.555-1.384 2.228C19.61 17.36 16.47 19.5 12 19.5c-4.47 0-7.61-2.14-8.58-4.95a9.7 9.7 0 01-1.384-2.228z" />
                          <path strokeLinecap="round" strokeLinejoin="round"
                            d="M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-white shadow hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? 'Signing in…' : 'Sign in'}
                </button>

                <p className="mt-3 text-center text-sm text-slate-600">
                  New here? <a className="text-blue-600 underline" href="/register">Create an account</a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
