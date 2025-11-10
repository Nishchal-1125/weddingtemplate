import { getSession, markAsExported, addActivityLog } from '@/lib/sessionsDB';
import { getClientIP } from '@/lib/logging';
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

    const session = await getSession(sessionId);

    if (!session) {
      return NextResponse.json(
        { error: 'Session not found' },
        { status: 404 }
      );
    }

    // Check if payment was made
    if (!session.templateInstance.isPaid) {
      return NextResponse.json(
        { 
          error: 'Payment required to export this template',
          requiresPayment: true 
        },
        { status: 403 }
      );
    }

    if (!session.templateInstance.canExport) {
      const clientIP = getClientIP(request);
      
      await addActivityLog(
        sessionId,
        'export_attempted',
        {
          denied: true,
          reason: 'Already exported',
          templateId: session.templateInstance.templateId,
        },
        clientIP
      );

      return NextResponse.json(
        { 
          error: 'This invitation has already been exported. Please contact us at support@example.com or call us to request permission for additional exports.',
          requiresPermission: true,
          hasExported: true,
          exportedAt: session.templateInstance.exportedAt,
        },
        { status: 403 }
      );
    }

    await markAsExported(sessionId);

    // In a real application, you would generate the actual file here
    // For now, we'll return the data that would be used to generate the invitation
    return NextResponse.json({
      success: true,
      message: 'Export successful! Download will start shortly.',
      data: session.templateInstance,
      note: 'This is a one-time export. Contact us for additional exports.',
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
