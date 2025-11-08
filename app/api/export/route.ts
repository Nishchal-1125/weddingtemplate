import { getSession, markAsDownloaded } from '@/lib/sessions';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId } = body;

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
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

    // Check if already downloaded
    if (session.templateInstance.hasDownloaded) {
      return NextResponse.json(
        { 
          error: 'This invitation has already been downloaded. Please contact us for permission to download again.',
          requiresPermission: true 
        },
        { status: 403 }
      );
    }

    // Mark as downloaded
    markAsDownloaded(sessionId);

    // In a real application, you would generate the actual file here
    // For now, we'll return the data that would be used to generate the invitation
    return NextResponse.json({
      success: true,
      message: 'Export successful! Download will start shortly.',
      data: session.templateInstance,
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
