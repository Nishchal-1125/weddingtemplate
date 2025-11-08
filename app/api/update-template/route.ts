import { getSession, updateSession } from '@/lib/sessions';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, weddingDetails } = body;

    if (!sessionId || !weddingDetails) {
      return NextResponse.json(
        { error: 'Session ID and wedding details are required' },
        { status: 400 }
      );
    }

    const session = getSession(sessionId);

    if (!session) {
      return NextResponse.json(
        { error: 'Session not found' },
        { status: 404 }
      );
    }

    // Update the template instance with new wedding details
    const updatedInstance = {
      ...session.templateInstance,
      weddingDetails,
    };

    const success = updateSession(sessionId, updatedInstance);

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to update session' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update template error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
