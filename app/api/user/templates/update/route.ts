import { NextRequest, NextResponse } from 'next/server';
import { updateUserTemplate } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { templateId, weddingDetails } = await req.json();
    
    if (!templateId || !weddingDetails) {
      return NextResponse.json(
        { error: 'Template ID and wedding details are required' },
        { status: 400 }
      );
    }

    const success = await updateUserTemplate(templateId, userId, weddingDetails);
    
    if (!success) {
      return NextResponse.json(
        { error: 'Failed to update template' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Template updated successfully',
    });
  } catch (error) {
    console.error('Update template API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}