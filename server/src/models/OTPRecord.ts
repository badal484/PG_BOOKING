import mongoose, { Schema, Document } from 'mongoose';

export interface IOTPRecordDocument extends Document {
  phone: string;
  otp: string;
  expiresAt: Date;
  attempts: number;
  isUsed: boolean;
  createdAt: Date;
}

const OTPRecordSchema = new Schema<IOTPRecordDocument>(
  {
    phone: { type: String, required: true, index: true },
    otp: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: { expireAfterSeconds: 0 } },
    attempts: { type: Number, default: 0 },
    isUsed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const OTPRecord = mongoose.model<IOTPRecordDocument>('OTPRecord', OTPRecordSchema);
