export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
}

// Standard editable fields that work across all templates
export interface WeddingDetails {
  // Couple Details
  brideName: string;
  groomName: string;
  
  // Family Details
  brideTitle?: string; // Mr./Mrs./Ms.
  groomTitle?: string; // Mr./Mrs./Ms.
  brideFatherName?: string;
  brideMotherName?: string;
  groomFatherName?: string;
  groomMotherName?: string;
  
  // Main Wedding Event
  weddingDate: string;
  weddingTime: string;
  weddingVenue: string;
  weddingAddress: string;
  weddingLocationLink?: string; // Google Maps link
  
  // Optional Events with location links
  mehndiDate?: string;
  mehndiTime?: string;
  mehndiVenue?: string;
  mehndiAddress?: string;
  mehndiLocationLink?: string;
  
  cocktailDate?: string;
  cocktailTime?: string;
  cocktailVenue?: string;
  cocktailAddress?: string;
  cocktailLocationLink?: string;
  
  haldiDate?: string;
  haldiTime?: string;
  haldiVenue?: string;
  haldiAddress?: string;
  haldiLocationLink?: string;
  
  receptionDate?: string;
  receptionTime?: string;
  receptionVenue?: string;
  receptionAddress?: string;
  receptionLocationLink?: string;
  
  // Religious Content
  hindiShloka?: string;
  englishTranslation?: string;
  // ganeshImageUrl is now static, removed from editable fields
  
  // Additional Info
  message: string;
  rsvpPhone?: string;
  rsvpEmail?: string;
  
  // Text Colors (user customizable)
  textColor: string;
  accentTextColor: string;
}

// Payment Transaction Interface
export interface PaymentTransaction {
  id: string;
  paymentIntentId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed';
  createdAt: string;
  completedAt?: string;
  customerEmail?: string;
  customerName?: string;
}

// Activity Log Interface
export interface ActivityLog {
  id: string;
  sessionId: string;
  action: 'session_created' | 'payment_initiated' | 'payment_completed' | 'payment_failed' | 'template_edited' | 'export_attempted' | 'export_completed' | 'export_permission_reset';
  timestamp: string;
  details: Record<string, any>;
  ipAddress?: string;
}

export interface TemplateInstance {
  id: string;
  templateId: string;
  weddingDetails: WeddingDetails;
  
  // Payment tracking
  isPaid: boolean;
  paymentTransaction?: PaymentTransaction;
  
  // Export control
  canExport: boolean;
  hasExported: boolean;
  exportedAt?: string;
  
  createdAt: string;
  lastModified: string;
}

export interface EditSession {
  sessionId: string;
  templateInstance: TemplateInstance;
  activityLogs: ActivityLog[];
}
