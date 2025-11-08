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
  
  // Main Wedding Event
  weddingDate: string;
  weddingTime: string;
  weddingVenue: string;
  weddingAddress: string;
  
  // Optional Events
  mehndiDate?: string;
  mehndiTime?: string;
  mehndiVenue?: string;
  
  cocktailDate?: string;
  cocktailTime?: string;
  cocktailVenue?: string;
  
  haldiDate?: string;
  haldiTime?: string;
  haldiVenue?: string;
  
  receptionDate?: string;
  receptionTime?: string;
  receptionVenue?: string;
  
  // Additional Info
  message: string;
  rsvpPhone?: string;
  rsvpEmail?: string;
  
  // Text Colors (user customizable)
  textColor: string;
  accentTextColor: string;
}

export interface TemplateInstance {
  id: string;
  templateId: string;
  weddingDetails: WeddingDetails;
  hasDownloaded: boolean;
  createdAt: string;
}

export interface EditSession {
  sessionId: string;
  templateInstance: TemplateInstance;
}
