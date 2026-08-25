import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const subscription = db.getSubscription();
    const user = db.getUser();
    return NextResponse.json({ subscription, user });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get billing info' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { status } = await request.json();
    const updated = db.updateSubscription(status || 'active');
    return NextResponse.json({ subscription: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update subscription' }, { status: 500 });
  }
}