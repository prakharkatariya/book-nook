import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await r.json();

  if (!r.ok) {
    return NextResponse.json(data, { status: r.status });
  }

  const token = data?.data?.token as string;

  const res = NextResponse.json({ success: true, user: data?.data?.user });
  res.cookies.set('accessToken', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 15
  });
  return res; // IMPORTANT: return the response that has cookies set
}
