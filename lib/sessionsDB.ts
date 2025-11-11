import { WeddingDetails, PaymentTransaction, EditSession } from '@/types';
import dbConnect from './mongodb';
import { SessionModel, ActivityLogModel, ISession } from './models';

export function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export const getDefaultWeddingDetails = (): WeddingDetails => ({
  brideName: 'Priya',
  groomName: 'Arjun',
  brideTitle: 'Ms.',
  groomTitle: 'Mr.',
  brideFatherName: 'Rajesh Kumar',
  brideMotherName: 'Sunita Kumar',
  groomFatherName: 'Vikash Sharma',
  groomMotherName: 'Meera Sharma',
  weddingDate: '2024-12-31',
  weddingTime: '7:00 PM',
  weddingVenue: 'Wedding Venue',
  weddingAddress: 'Wedding Address',
  weddingLocationLink: 'https://maps.google.com/search/wedding+venue',
  mehndiDate: '2024-12-29',
  mehndiTime: '6:00 PM',
  mehndiVenue: 'Mehndi Venue',
  mehndiAddress: 'Mehndi Address',
  mehndiLocationLink: 'https://maps.google.com/search/mehndi+venue',
  haldiDate: '2024-12-30',
  haldiTime: '10:00 AM',
  haldiVenue: 'Haldi Venue',
  haldiAddress: 'Haldi Address',
  haldiLocationLink: 'https://maps.google.com/search/haldi+venue',
  cocktailDate: '2024-12-30',
  cocktailTime: '8:00 PM',
  cocktailVenue: 'Cocktail Venue',
  cocktailAddress: 'Cocktail Address',
  cocktailLocationLink: 'https://maps.google.com/search/cocktail+venue',
  receptionDate: '2025-01-01',
  receptionTime: '7:00 PM',
  receptionVenue: 'Reception Venue',
  receptionAddress: 'Reception Address',
  receptionLocationLink: 'https://maps.google.com/search/reception+venue',
  hindiShloka: 'गणपति बप्पा मोरया। श्री गणेशाय नमः।',
  englishTranslation: 'Lord Ganesha, remover of obstacles, we invoke your blessings.',
  // ganeshImageUrl removed - now static at /images/ganesh.svg
  message: 'With the blessings of our families, we joyfully invite you to celebrate our wedding',
  rsvpPhone: '+91 98765 43210',
  textColor: '#2C2416',
  accentTextColor: '#D4AF37',
});

export async function createEditSessionWithPayment(
  templateId: string,
  paymentTransaction: PaymentTransaction
): Promise<EditSession> {
  await dbConnect();

  const sessionId = generateSessionId();
  const now = new Date().toISOString();

  const sessionData: ISession = {
    sessionId,
    templateId,
    weddingDetails: getDefaultWeddingDetails(),
    isPaid: true,
    paymentTransaction,
    canExport: true,
    hasExported: false,
    createdAt: now,
    lastModified: now,
  };

  const session = await SessionModel.create(sessionData);

  await ActivityLogModel.create({
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    sessionId,
    action: 'session_created',
    timestamp: now,
    details: {
      templateId,
      paymentIntentId: paymentTransaction.paymentIntentId,
    },
  });

  return convertToEditSession(session);
}

export async function getSession(sessionId: string): Promise<EditSession | null> {
  await dbConnect();

  const session = await SessionModel.findOne({ sessionId }).lean(); // Use .lean() for plain objects
  if (!session) return null;

  return convertToEditSession(session);
}

// Update session
export async function updateSession(sessionId: string, weddingDetails: WeddingDetails): Promise<boolean> {
  await dbConnect();

  const now = new Date().toISOString();

  const result = await SessionModel.updateOne(
    { sessionId },
    {
      $set: {
        weddingDetails,
        lastModified: now,
      },
    }
  );

  if (result.modifiedCount > 0) {
    // Log template edit
    await ActivityLogModel.create({
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      sessionId,
      action: 'template_edited',
      timestamp: now,
      details: { edited: true },
    });

    return true;
  }

  return false;
}

// Mark as exported
export async function markAsExported(sessionId: string): Promise<boolean> {
  await dbConnect();

  const now = new Date().toISOString();

  const result = await SessionModel.updateOne(
    { sessionId },
    {
      $set: {
        hasExported: true,
        canExport: false,
        exportedAt: now,
      },
    }
  );

  if (result.modifiedCount > 0) {
    // Log export completion
    await ActivityLogModel.create({
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      sessionId,
      action: 'export_completed',
      timestamp: now,
      details: {},
    });

    return true;
  }

  return false;
}

// Reset export permission
export async function resetExportPermission(sessionId: string): Promise<boolean> {
  await dbConnect();

  const now = new Date().toISOString();

  const result = await SessionModel.updateOne(
    { sessionId },
    {
      $set: {
        canExport: true,
      },
    }
  );

  if (result.modifiedCount > 0) {
    // Log permission reset
    await ActivityLogModel.create({
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      sessionId,
      action: 'export_permission_reset',
      timestamp: now,
      details: {
        note: 'Manual reset by admin/backend',
      },
    });

    return true;
  }

  return false;
}

// Get all sessions (for admin)
export async function getAllSessions(): Promise<EditSession[]> {
  await dbConnect();

  const sessions = await SessionModel.find().sort({ createdAt: -1 }).limit(100);
  return sessions.map(convertToEditSession);
}

// Helper function to convert MongoDB document to EditSession
function convertToEditSession(session: any): EditSession {
  // Ensure all data is properly serialized
  return {
    sessionId: String(session.sessionId),
    templateInstance: {
      id: `instance-${session.sessionId}`,
      templateId: String(session.templateId),
      weddingDetails: {
        brideName: String(session.weddingDetails?.brideName || ''),
        groomName: String(session.weddingDetails?.groomName || ''),
        brideTitle: session.weddingDetails?.brideTitle ? String(session.weddingDetails.brideTitle) : undefined,
        groomTitle: session.weddingDetails?.groomTitle ? String(session.weddingDetails.groomTitle) : undefined,
        brideFatherName: session.weddingDetails?.brideFatherName ? String(session.weddingDetails.brideFatherName) : undefined,
        brideMotherName: session.weddingDetails?.brideMotherName ? String(session.weddingDetails.brideMotherName) : undefined,
        groomFatherName: session.weddingDetails?.groomFatherName ? String(session.weddingDetails.groomFatherName) : undefined,
        groomMotherName: session.weddingDetails?.groomMotherName ? String(session.weddingDetails.groomMotherName) : undefined,
        weddingDate: String(session.weddingDetails?.weddingDate || ''),
        weddingTime: String(session.weddingDetails?.weddingTime || ''),
        weddingVenue: String(session.weddingDetails?.weddingVenue || ''),
        weddingAddress: String(session.weddingDetails?.weddingAddress || ''),
        weddingLocationLink: session.weddingDetails?.weddingLocationLink ? String(session.weddingDetails.weddingLocationLink) : undefined,
        mehndiDate: session.weddingDetails?.mehndiDate ? String(session.weddingDetails.mehndiDate) : undefined,
        mehndiTime: session.weddingDetails?.mehndiTime ? String(session.weddingDetails.mehndiTime) : undefined,
        mehndiVenue: session.weddingDetails?.mehndiVenue ? String(session.weddingDetails.mehndiVenue) : undefined,
        mehndiAddress: session.weddingDetails?.mehndiAddress ? String(session.weddingDetails.mehndiAddress) : undefined,
        mehndiLocationLink: session.weddingDetails?.mehndiLocationLink ? String(session.weddingDetails.mehndiLocationLink) : undefined,
        cocktailDate: session.weddingDetails?.cocktailDate ? String(session.weddingDetails.cocktailDate) : undefined,
        cocktailTime: session.weddingDetails?.cocktailTime ? String(session.weddingDetails.cocktailTime) : undefined,
        cocktailVenue: session.weddingDetails?.cocktailVenue ? String(session.weddingDetails.cocktailVenue) : undefined,
        cocktailAddress: session.weddingDetails?.cocktailAddress ? String(session.weddingDetails.cocktailAddress) : undefined,
        cocktailLocationLink: session.weddingDetails?.cocktailLocationLink ? String(session.weddingDetails.cocktailLocationLink) : undefined,
        haldiDate: session.weddingDetails?.haldiDate ? String(session.weddingDetails.haldiDate) : undefined,
        haldiTime: session.weddingDetails?.haldiTime ? String(session.weddingDetails.haldiTime) : undefined,
        haldiVenue: session.weddingDetails?.haldiVenue ? String(session.weddingDetails.haldiVenue) : undefined,
        haldiAddress: session.weddingDetails?.haldiAddress ? String(session.weddingDetails.haldiAddress) : undefined,
        haldiLocationLink: session.weddingDetails?.haldiLocationLink ? String(session.weddingDetails.haldiLocationLink) : undefined,
        receptionDate: session.weddingDetails?.receptionDate ? String(session.weddingDetails.receptionDate) : undefined,
        receptionTime: session.weddingDetails?.receptionTime ? String(session.weddingDetails.receptionTime) : undefined,
        receptionVenue: session.weddingDetails?.receptionVenue ? String(session.weddingDetails.receptionVenue) : undefined,
        receptionAddress: session.weddingDetails?.receptionAddress ? String(session.weddingDetails.receptionAddress) : undefined,
        receptionLocationLink: session.weddingDetails?.receptionLocationLink ? String(session.weddingDetails.receptionLocationLink) : undefined,
        hindiShloka: session.weddingDetails?.hindiShloka ? String(session.weddingDetails.hindiShloka) : undefined,
        englishTranslation: session.weddingDetails?.englishTranslation ? String(session.weddingDetails.englishTranslation) : undefined,
        // ganeshImageUrl removed - using static image
        message: String(session.weddingDetails?.message || ''),
        rsvpPhone: session.weddingDetails?.rsvpPhone ? String(session.weddingDetails.rsvpPhone) : undefined,
        rsvpEmail: session.weddingDetails?.rsvpEmail ? String(session.weddingDetails.rsvpEmail) : undefined,
        textColor: String(session.weddingDetails?.textColor || '#2C2416'),
        accentTextColor: String(session.weddingDetails?.accentTextColor || '#D4AF37'),
      },
      isPaid: Boolean(session.isPaid),
      paymentTransaction: session.paymentTransaction,
      canExport: Boolean(session.canExport),
      hasExported: Boolean(session.hasExported),
      exportedAt: session.exportedAt ? String(session.exportedAt) : undefined,
      createdAt: String(session.createdAt),
      lastModified: String(session.lastModified),
    },
    activityLogs: [], // Will be loaded separately if needed
  };
}

// Get activity logs for a session
export async function getSessionLogs(sessionId: string) {
  await dbConnect();
  return ActivityLogModel.find({ sessionId }).sort({ timestamp: -1 });
}

// Add activity log
export async function addActivityLog(
  sessionId: string,
  action: any,
  details: Record<string, any> = {},
  ipAddress?: string
) {
  await dbConnect();

  const log = {
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    sessionId,
    action,
    timestamp: new Date().toISOString(),
    details,
    ipAddress,
  };

  await ActivityLogModel.create(log);

  console.log('[ACTIVITY LOG]', {
    sessionId,
    action,
    timestamp: log.timestamp,
    details,
  });

  return log;
}
