import { NextRequest, NextResponse } from 'next/server';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${params.id}`, { method: 'GET' });
  const j = await r.json();
  return NextResponse.json(j, { status: r.status });
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const token = req.cookies.get('accessToken')?.value;
  const body = await req.json();
  const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${params.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(body)
  });
  const j = await r.json();
  return NextResponse.json(j, { status: r.status });
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const token = req.cookies.get('accessToken')?.value;
  const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${params.id}`, {
    method: 'DELETE',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  });
  const j = await r.json();
  return NextResponse.json(j, { status: r.status });
}
