import { TemplateInstance, EditSession, WeddingDetails } from '@/types';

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

export function createEditSession(templateId: string): EditSession {
  const sessionId = generateSessionId();
  
  const templateInstance: TemplateInstance = {
    id: `instance-${Date.now()}`,
    templateId,
    weddingDetails: getDefaultWeddingDetails(),
    hasDownloaded: false,
    createdAt: new Date().toISOString(),
  };

  const session: EditSession = {
    sessionId,
    templateInstance,
  };

  sessions.set(sessionId, session);
  return session;
}

export function getSession(sessionId: string): EditSession | undefined {
  return sessions.get(sessionId);
}

export function updateSession(sessionId: string, templateInstance: TemplateInstance): boolean {
  const session = sessions.get(sessionId);
  if (!session) return false;

  session.templateInstance = templateInstance;
  sessions.set(sessionId, session);
  return true;
}

export function markAsDownloaded(sessionId: string): boolean {
  const session = sessions.get(sessionId);
  if (!session) return false;

  session.templateInstance.hasDownloaded = true;
  sessions.set(sessionId, session);
  return true;
}
