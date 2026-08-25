import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const kits = db.getAllKits();
    return NextResponse.json({ kits });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch kits' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newKit = db.createKit(body);
    return NextResponse.json({ kit: newKit }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create kit' }, { status: 500 });
  }
}