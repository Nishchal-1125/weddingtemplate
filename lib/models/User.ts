import mongoose from 'mongoose';

export interface IUser extends mongoose.Document {
  _id: mongoose.Types.ObjectId;
  email: string;
  password: string;
  name: string;
  phone?: string;
  createdAt: string;
  lastLogin?: string;
  isActive: boolean;
}

const UserSchema = new mongoose.Schema<IUser>({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    trim: true,
  },
  createdAt: {
    type: String,
    default: () => new Date().toISOString(),
  },
  lastLogin: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

UserSchema.index({ email: 1 });
UserSchema.index({ createdAt: -1 });

export const UserModel = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);