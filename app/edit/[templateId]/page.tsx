import { getUserTemplates } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import UserTemplateEditor from '@/components/UserTemplateEditor';

interface PageProps {
  params: Promise<{ templateId: string }>;
}

export default async function EditTemplatePage({ params }: PageProps) {
  const { templateId } = await params;
  
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;
  
  if (!token) {
    redirect('/login');
  }
  
  const decoded = verifyToken(token);
  if (!decoded) {
    redirect('/login');
  }
  
  const templates = await getUserTemplates(decoded.userId);
  const userTemplate = templates.find(t => t._id.toString() === templateId);
  
  if (!userTemplate) {
    notFound();
  }

  return <UserTemplateEditor template={userTemplate} />;
}