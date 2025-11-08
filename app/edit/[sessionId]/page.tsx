import { getSession } from '@/lib/sessions';
import { notFound } from 'next/navigation';
import EditorClient from '@/components/EditorClient';

interface PageProps {
  params: Promise<{ sessionId: string }>;
}

export default async function EditPage({ params }: PageProps) {
  const { sessionId } = await params;
  const session = getSession(sessionId);

  if (!session) {
    notFound();
  }

  return (
    <EditorClient 
      sessionId={sessionId}
      initialData={session.templateInstance.weddingDetails}
      hasDownloaded={session.templateInstance.hasDownloaded}
    />
  );
}
