import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const inquiries = db.getAllInquiries();
    return NextResponse.json({ inquiries });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch inquiries' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.mediakitId || !body.brandName || !body.brandEmail || !body.projectBrief) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const inquiry = db.createInquiry(body);
    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json();
    const updated = db.updateInquiryStatus(id, status);
    if (!updated) return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    return NextResponse.json({ inquiry: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update inquiry status' }, { status: 500 });
  }
}