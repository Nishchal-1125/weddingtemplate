import { getTemplateByShareableLink } from '@/lib/auth';
import { notFound } from 'next/navigation';
import ShareableInvitation from '@/components/ShareableInvitation';

interface PageProps {
  params: Promise<{ shareId: string }>;
}

export default async function ShareableInvitationPage({ params }: PageProps) {
  const { shareId } = await params;
  
  const template = await getTemplateByShareableLink(shareId);
  
  if (!template) {
    notFound();
  }

  return <ShareableInvitation template={template} />;
}