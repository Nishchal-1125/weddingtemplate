import { NextRequest, NextResponse } from 'next/server';
import { generateShareableLink } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { templateId } = await req.json();
    
    if (!templateId) {
      return NextResponse.json(
        { error: 'Template ID is required' },
        { status: 400 }
      );
    }

    const shareableLink = await generateShareableLink(templateId, userId);
    
    if (!shareableLink) {
      return NextResponse.json(
        { error: 'Failed to generate shareable link' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      shareableLink: `/invitation/${shareableLink}`,
      fullUrl: `${process.env.NEXT_PUBLIC_APP_URL}/invitation/${shareableLink}`,
    });
  } catch (error) {
    console.error('Generate shareable link API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}