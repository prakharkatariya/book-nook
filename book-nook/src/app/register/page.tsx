'use client';

import { useState } from 'react';

async function sha256(input: string): Promise<string> {
  const enc = new TextEncoder();
  const data = enc.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [ok, setOk]             = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = (): string | null => {
    if (!username.trim() || username.length < 3) return 'Username must be at least 3 characters';
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (password !== confirm) return 'Passwords do not match';
    return null;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setLoading(true);
    try {
      // Client-side hash before sending
        const passwordClientHash = await sha256(password);

        const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // Send username, email, and client-hashed password
            body: JSON.stringify({ username, email, password: passwordClientHash })
        });
      const j = await r.json();
      if (!r.ok) throw new Error(j?.message || 'Registration failed');
      setOk(true);
    } catch (err: any) {
      setError(err?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Visual side */}
            <div className="relative hidden h-full md:block">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-600" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white">
                <h2 className="mb-2 text-2xl font-bold">Create your account</h2>
                <p className="text-sm text-blue-100">
                  Manage and explore products with a fast, secure experience.
                </p>
              </div>
            </div>

            {/* Form side */}
            <div className="p-8">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Register</h1>
                <p className="mt-1 text-sm text-slate-600">Join and start managing products today.</p>
              </div>

              {ok ? (
                <div className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                  Registration successful. You can now <a className="underline" href="/login">log in</a>.
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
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
                    <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                    <input
                      type="email"
                      autoComplete="email"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm outline-none ring-blue-500 transition focus:border-blue-500 focus:ring-2"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
                      <input
                        type="password"
                        autoComplete="new-password"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm outline-none ring-blue-500 transition focus:border-blue-500 focus:ring-2"
                        placeholder="Min 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-sm font-medium text-slate-700">Confirm password</label>
                      <input
                        type="password"
                        autoComplete="new-password"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm outline-none ring-blue-500 transition focus:border-blue-500 focus:ring-2"
                        placeholder="Retype password"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                      />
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
                    {loading ? 'Creating account…' : 'Create account'}
                  </button>

                  <p className="mt-3 text-center text-sm text-slate-600">
                    Already have an account? <a className="text-blue-600 underline" href="/login">Log in</a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          By creating an account, you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
