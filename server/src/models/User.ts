import mongoose, { Schema, Document } from 'mongoose';
import { IUser } from '@staynest/shared';

export interface IUserDocument extends Omit<IUser, '_id'>, Document {}

const UserSchema = new Schema<IUserDocument>(
  {
    name: { type: String, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    email: { type: String, trim: true, lowercase: true, sparse: true },
    role: {
      type: String,
      enum: ['guest', 'owner', 'admin'],
      default: 'guest',
    },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    kycStatus: {
      type: String,
      enum: ['pending', 'submitted', 'verified', 'rejected'],
      default: 'pending',
    },
    avatar: { type: String },
  },
  { timestamps: true }
);

UserSchema.index({ phone: 1 });

export const User = mongoose.model<IUserDocument>('User', UserSchema);
