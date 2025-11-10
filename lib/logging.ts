import { ActivityLog } from '@/types';

// In-memory storage for logs (in production, use database)
const activityLogs = new Map<string, ActivityLog[]>();

export function generateLogId(): string {
  return `log-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function addActivityLog(
  sessionId: string,
  action: ActivityLog['action'],
  details: Record<string, any> = {},
  ipAddress?: string
): ActivityLog {
  const log: ActivityLog = {
    id: generateLogId(),
    sessionId,
    action,
    timestamp: new Date().toISOString(),
    details,
    ipAddress,
  };

  const sessionLogs = activityLogs.get(sessionId) || [];
  sessionLogs.push(log);
  activityLogs.set(sessionId, sessionLogs);

  // Console log for debugging (in production, use proper logging service)
  console.log('[ACTIVITY LOG]', {
    sessionId,
    action,
    timestamp: log.timestamp,
    details,
  });

  return log;
}

export function getSessionLogs(sessionId: string): ActivityLog[] {
  return activityLogs.get(sessionId) || [];
}

export function getAllLogs(): Map<string, ActivityLog[]> {
  return activityLogs;
}

// Helper function to extract IP address from request
export function getClientIP(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  
  const realIP = request.headers.get('x-real-ip');
  if (realIP) {
    return realIP;
  }
  
  return 'unknown';
}
