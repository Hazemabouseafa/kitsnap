import { NextRequest, NextResponse } from 'next/server';
import { createBrandInquiry } from '@/lib/supabase-db';
import { sampleInquiries } from '@/lib/sample-data';

export async function GET(request: NextRequest) {
  return NextResponse.json(sampleInquiries);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = await createBrandInquiry(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}