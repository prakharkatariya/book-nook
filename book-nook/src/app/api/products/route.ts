import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const qs = url.searchParams.toString();
  const upstream = `${process.env.NEXT_PUBLIC_API_URL}/api/products${qs ? `?${qs}` : ''}`;
  const r = await fetch(upstream, { method: 'GET' });
  const j = await r.json();
  return NextResponse.json(j, { status: r.status });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get('accessToken')?.value;
  const body = await req.json();
  const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(body)
  });
  const j = await r.json();
  return NextResponse.json(j, { status: r.status });
}
