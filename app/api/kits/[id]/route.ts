import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const kit = db.getKitById(params.id) || db.getKitBySlug(params.id);
    if (!kit) return NextResponse.json({ error: 'Kit not found' }, { status: 404 });
    return NextResponse.json({ kit });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get kit' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const updated = db.updateKit(params.id, body);
    if (!updated) return NextResponse.json({ error: 'Kit not found' }, { status: 404 });
    return NextResponse.json({ kit: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update kit' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const success = db.deleteKit(params.id);
    return NextResponse.json({ success });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete kit' }, { status: 500 });
  }
}