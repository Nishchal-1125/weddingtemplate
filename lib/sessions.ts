import { TemplateInstance, EditSession, WeddingDetails, PaymentTransaction } from '@/types';
import { addActivityLog } from '@/lib/logging';

// In-memory storage (for production, use database)
const sessions = new Map<string, EditSession>();

export function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

// Default wedding details with standard fields
const getDefaultWeddingDetails = (): WeddingDetails => ({
  brideName: 'Bride Name',
  groomName: 'Groom Name',
  
  weddingDate: '2024-12-31',
  weddingTime: '7:00 PM',
  weddingVenue: 'Wedding Venue',
  weddingAddress: 'Wedding Address',
  
  mehndiDate: '2024-12-29',
  mehndiTime: '6:00 PM',
  mehndiVenue: 'Mehndi Venue',
  
  haldiDate: '2024-12-30',
  haldiTime: '10:00 AM',
  haldiVenue: 'Haldi Venue',
  
  cocktailDate: '2024-12-30',
  cocktailTime: '8:00 PM',
  cocktailVenue: 'Cocktail Venue',
  
  receptionDate: '2025-01-01',
  receptionTime: '7:00 PM',
  receptionVenue: 'Reception Venue',
  
  message: 'With the blessings of our families, we joyfully invite you to celebrate our wedding',
  rsvpPhone: '+91 98765 43210',
  
  textColor: '#2C2416',
  accentTextColor: '#D4AF37',
});

export function createEditSessionWithPayment(
  templateId: string,
  paymentTransaction: PaymentTransaction
): EditSession {
  const sessionId = generateSessionId();
  const now = new Date().toISOString();
  
  const templateInstance: TemplateInstance = {
    id: `instance-${Date.now()}`,
    templateId,
    weddingDetails: getDefaultWeddingDetails(),
    
    isPaid: true,
    paymentTransaction,
    
    canExport: true,
    hasExported: false,
    
    createdAt: now,
    lastModified: now,
  };

  const session: EditSession = {
    sessionId,
    templateInstance,
    activityLogs: [],
  };

  sessions.set(sessionId, session);
  
  addActivityLog(sessionId, 'session_created', {
    templateId,
    paymentIntentId: paymentTransaction.paymentIntentId,
  });

  return session;
}

export function createEditSession(templateId: string): EditSession {
  throw new Error('Direct session creation is deprecated. Payment is required.');
}

export function getSession(sessionId: string): EditSession | undefined {
  return sessions.get(sessionId);
}

export function updateSession(sessionId: string, templateInstance: TemplateInstance): boolean {
  const session = sessions.get(sessionId);
  if (!session) return false;

  templateInstance.lastModified = new Date().toISOString();
  session.templateInstance = templateInstance;
  sessions.set(sessionId, session);
  
  addActivityLog(sessionId, 'template_edited', {
    templateId: templateInstance.templateId,
  });
  
  return true;
}

export function markAsExported(sessionId: string): boolean {
  const session = sessions.get(sessionId);
  if (!session) return false;

  session.templateInstance.hasExported = true;
  session.templateInstance.canExport = false; // Disable further exports
  session.templateInstance.exportedAt = new Date().toISOString();
  sessions.set(sessionId, session);
  
  addActivityLog(sessionId, 'export_completed', {
    templateId: session.templateInstance.templateId,
  });
  
  return true;
}

export function resetExportPermission(sessionId: string): boolean {
  const session = sessions.get(sessionId);
  if (!session) return false;

  session.templateInstance.canExport = true;
  sessions.set(sessionId, session);
  
  addActivityLog(sessionId, 'export_permission_reset', {
    templateId: session.templateInstance.templateId,
    note: 'Manual reset by admin/backend',
  });
  
  return true;
}

export function getAllSessions(): Map<string, EditSession> {
  return sessions;
}
