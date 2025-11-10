import { NextRequest, NextResponse } from 'next/server';
import { resetExportPermission, getSession, getSessionLogs } from '@/lib/sessionsDB';
import { getClientIP } from '@/lib/logging';

// Admin endpoint to reset export permission
// In production, add proper authentication middleware
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, adminKey } = body;

    // Simple admin key check (in production, use proper auth)
    const ADMIN_KEY = process.env.ADMIN_SECRET_KEY || 'your-secret-admin-key';
    
    if (adminKey !== ADMIN_KEY) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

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

    // Reset export permission
    const success = await resetExportPermission(sessionId);

    if (success) {
      const clientIP = getClientIP(request);
      
      return NextResponse.json({
        success: true,
        message: 'Export permission reset successfully',
        sessionId,
        canExport: true,
        resetAt: new Date().toISOString(),
        resetBy: clientIP,
      });
    } else {
      return NextResponse.json(
        { error: 'Failed to reset export permission' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Reset export permission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET endpoint to check session status
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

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

    const activityLogs = await getSessionLogs(sessionId);

    return NextResponse.json({
      sessionId,
      isPaid: session.templateInstance.isPaid,
      canExport: session.templateInstance.canExport,
      hasExported: session.templateInstance.hasExported,
      exportedAt: session.templateInstance.exportedAt,
      createdAt: session.templateInstance.createdAt,
      lastModified: session.templateInstance.lastModified,
      activityLogs,
    });
  } catch (error) {
    console.error('Get session status error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
