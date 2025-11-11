import { NextRequest, NextResponse } from 'next/server';
import { getUserTemplates } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const templates = await getUserTemplates(userId);

    return NextResponse.json({
      success: true,
      templates,
    });
  } catch (error) {
    console.error('Get user templates API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}