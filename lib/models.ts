import mongoose, { Schema, Model } from 'mongoose';
import { PaymentTransaction, WeddingDetails, ActivityLog } from '@/types';

// Payment Transaction Schema
const PaymentTransactionSchema = new Schema<PaymentTransaction>({
  id: { type: String, required: true },
  paymentIntentId: { type: String, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, required: true },
  status: { type: String, enum: ['pending', 'succeeded', 'failed'], required: true },
  createdAt: { type: String, required: true },
  completedAt: { type: String },
  customerEmail: { type: String },
  customerName: { type: String },
});

// Wedding Details Schema
const WeddingDetailsSchema = new Schema<WeddingDetails>({
  brideName: { type: String, required: true },
  groomName: { type: String, required: true },
  weddingDate: { type: String, required: true },
  weddingTime: { type: String, required: true },
  weddingVenue: { type: String, required: true },
  weddingAddress: { type: String, required: true },
  mehndiDate: String,
  mehndiTime: String,
  mehndiVenue: String,
  cocktailDate: String,
  cocktailTime: String,
  cocktailVenue: String,
  haldiDate: String,
  haldiTime: String,
  haldiVenue: String,
  receptionDate: String,
  receptionTime: String,
  receptionVenue: String,
  message: { type: String, required: true },
  rsvpPhone: String,
  rsvpEmail: String,
  textColor: { type: String, required: true },
  accentTextColor: { type: String, required: true },
});

// Activity Log Schema
const ActivityLogSchema = new Schema<ActivityLog>({
  id: { type: String, required: true },
  sessionId: { type: String, required: true, index: true },
  action: {
    type: String,
    enum: [
      'session_created',
      'payment_initiated',
      'payment_completed',
      'payment_failed',
      'template_edited',
      'export_attempted',
      'export_completed',
      'export_permission_reset',
    ],
    required: true,
  },
  timestamp: { type: String, required: true },
  details: { type: Schema.Types.Mixed, default: {} },
  ipAddress: String,
});

// Session Schema
interface ISession {
  sessionId: string;
  templateId: string;
  weddingDetails: WeddingDetails;
  isPaid: boolean;
  paymentTransaction?: PaymentTransaction;
  canExport: boolean;
  hasExported: boolean;
  exportedAt?: string;
  createdAt: string;
  lastModified: string;
}

const SessionSchema = new Schema<ISession>({
  sessionId: { type: String, required: true, unique: true },
  templateId: { type: String, required: true },
  weddingDetails: { type: WeddingDetailsSchema, required: true },
  isPaid: { type: Boolean, required: true, default: false },
  paymentTransaction: PaymentTransactionSchema,
  canExport: { type: Boolean, required: true, default: true },
  hasExported: { type: Boolean, required: true, default: false },
  exportedAt: String,
  createdAt: { type: String, required: true },
  lastModified: { type: String, required: true },
});

// Create indexes
SessionSchema.index({ sessionId: 1 });
SessionSchema.index({ createdAt: -1 });
// ActivityLogSchema.index({ sessionId: 1, timestamp: -1 });

// Export Models
export const SessionModel: Model<ISession> =
  mongoose.models.Session || mongoose.model<ISession>('Session', SessionSchema);

export const ActivityLogModel: Model<ActivityLog> =
  mongoose.models.ActivityLog || mongoose.model<ActivityLog>('ActivityLog', ActivityLogSchema);

export type { ISession };
