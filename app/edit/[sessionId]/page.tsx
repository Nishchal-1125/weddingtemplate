import { getSession } from '@/lib/sessionsDB';
import { notFound } from 'next/navigation';
import EditorClient from '@/components/EditorClient';
import { WeddingDetails } from '@/types';

interface PageProps {
  params: Promise<{ sessionId: string }>;
}

function sanitizeWeddingDetails(details: WeddingDetails): WeddingDetails {
  return {
    brideName: String(details.brideName || ''),
    groomName: String(details.groomName || ''),
    brideTitle: details.brideTitle ? String(details.brideTitle) : undefined,
    groomTitle: details.groomTitle ? String(details.groomTitle) : undefined,
    brideFatherName: details.brideFatherName ? String(details.brideFatherName) : undefined,
    brideMotherName: details.brideMotherName ? String(details.brideMotherName) : undefined,
    groomFatherName: details.groomFatherName ? String(details.groomFatherName) : undefined,
    groomMotherName: details.groomMotherName ? String(details.groomMotherName) : undefined,
    weddingDate: String(details.weddingDate || ''),
    weddingTime: String(details.weddingTime || ''),
    weddingVenue: String(details.weddingVenue || ''),
    weddingAddress: String(details.weddingAddress || ''),
    weddingLocationLink: details.weddingLocationLink ? String(details.weddingLocationLink) : undefined,
    mehndiDate: details.mehndiDate ? String(details.mehndiDate) : undefined,
    mehndiTime: details.mehndiTime ? String(details.mehndiTime) : undefined,
    mehndiVenue: details.mehndiVenue ? String(details.mehndiVenue) : undefined,
    mehndiAddress: details.mehndiAddress ? String(details.mehndiAddress) : undefined,
    mehndiLocationLink: details.mehndiLocationLink ? String(details.mehndiLocationLink) : undefined,
    cocktailDate: details.cocktailDate ? String(details.cocktailDate) : undefined,
    cocktailTime: details.cocktailTime ? String(details.cocktailTime) : undefined,
    cocktailVenue: details.cocktailVenue ? String(details.cocktailVenue) : undefined,
    cocktailAddress: details.cocktailAddress ? String(details.cocktailAddress) : undefined,
    cocktailLocationLink: details.cocktailLocationLink ? String(details.cocktailLocationLink) : undefined,
    haldiDate: details.haldiDate ? String(details.haldiDate) : undefined,
    haldiTime: details.haldiTime ? String(details.haldiTime) : undefined,
    haldiVenue: details.haldiVenue ? String(details.haldiVenue) : undefined,
    haldiAddress: details.haldiAddress ? String(details.haldiAddress) : undefined,
    haldiLocationLink: details.haldiLocationLink ? String(details.haldiLocationLink) : undefined,
    receptionDate: details.receptionDate ? String(details.receptionDate) : undefined,
    receptionTime: details.receptionTime ? String(details.receptionTime) : undefined,
    receptionVenue: details.receptionVenue ? String(details.receptionVenue) : undefined,
    receptionAddress: details.receptionAddress ? String(details.receptionAddress) : undefined,
    receptionLocationLink: details.receptionLocationLink ? String(details.receptionLocationLink) : undefined,
    hindiShloka: details.hindiShloka ? String(details.hindiShloka) : undefined,
    englishTranslation: details.englishTranslation ? String(details.englishTranslation) : undefined,
    // ganeshImageUrl removed - using static image
    message: String(details.message || ''),
    rsvpPhone: details.rsvpPhone ? String(details.rsvpPhone) : undefined,
    rsvpEmail: details.rsvpEmail ? String(details.rsvpEmail) : undefined,
    textColor: String(details.textColor || '#2C2416'),
    accentTextColor: String(details.accentTextColor || '#D4AF37'),
  };
}

export default async function EditPage({ params }: PageProps) {
  const { sessionId } = await params;
  
  try {
    const session = await getSession(sessionId);

    if (!session) {
      notFound();
    }

    const sanitizedWeddingDetails = sanitizeWeddingDetails(session.templateInstance.weddingDetails);

    return (
      <EditorClient 
        sessionId={sessionId}
        initialData={sanitizedWeddingDetails}
        hasExported={session.templateInstance.hasExported}
        canExport={session.templateInstance.canExport}
      />
    );
  } catch (error) {
    console.error('Error in EditPage:', error);
    throw error;
  }
}
