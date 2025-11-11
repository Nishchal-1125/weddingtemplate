import mongoose from 'mongoose';
import { WeddingDetails } from '@/types';

export interface IUserTemplate extends mongoose.Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  templateId: string;
  templateName: string;
  weddingDetails: WeddingDetails;
  paymentIntentId: string;
  paymentAmount: number;
  paymentCurrency: string;
  paymentStatus: 'completed' | 'pending' | 'failed';
  purchasedAt: string;
  lastModified: string;
  isExported: boolean;
  exportedAt?: string;
  shareableLink?: string;
  isActive: boolean;
}

const UserTemplateSchema = new mongoose.Schema<IUserTemplate>({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  templateId: {
    type: String,
    required: true,
  },
  templateName: {
    type: String,
    required: true,
  },
  weddingDetails: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  paymentIntentId: {
    type: String,
    required: true,
    unique: true,
  },
  paymentAmount: {
    type: Number,
    required: true,
  },
  paymentCurrency: {
    type: String,
    required: true,
    default: 'USD',
  },
  paymentStatus: {
    type: String,
    enum: ['completed', 'pending', 'failed'],
    required: true,
    default: 'pending',
  },
  purchasedAt: {
    type: String,
    default: () => new Date().toISOString(),
  },
  lastModified: {
    type: String,
    default: () => new Date().toISOString(),
  },
  isExported: {
    type: Boolean,
    default: false,
  },
  exportedAt: {
    type: String,
  },
  shareableLink: {
    type: String,
    unique: true,
    sparse: true, 
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

// Create indexes for better performance
UserTemplateSchema.index({ userId: 1 });
UserTemplateSchema.index({ paymentIntentId: 1 });
UserTemplateSchema.index({ shareableLink: 1 });
UserTemplateSchema.index({ purchasedAt: -1 });

export const UserTemplateModel = mongoose.models.UserTemplate || mongoose.model<IUserTemplate>('UserTemplate', UserTemplateSchema);