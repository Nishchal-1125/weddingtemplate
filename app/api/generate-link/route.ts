import { createEditSession } from '@/lib/sessions';
import { redirect } from 'next/navigation';
import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const templateId = formData.get('templateId') as string;

  if (!templateId) {
    return new Response('Template ID is required', { status: 400 });
  }

  // Create edit session (payment bypassed)
  const session = createEditSession(templateId);

  // Redirect to editor with session ID
  redirect(`/edit/${session.sessionId}`);
}
