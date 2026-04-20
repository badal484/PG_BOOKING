import mongoose, { Schema, Document } from 'mongoose';
import { IBooking } from '@staynest/shared';

export interface IBookingDocument extends Omit<IBooking, '_id'>, Document {}

const BookingSchema = new Schema<IBookingDocument>(
  {
    guestId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    roomId: { type: Schema.Types.ObjectId, ref: 'Room', required: true },
    propertyId: { type: Schema.Types.ObjectId, ref: 'Property', required: true },
    stayType: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'longterm'],
      required: true,
    },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    totalNights: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    platformFee: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        'draft',
        'hold',
        'kyc_pending',
        'payment_pending',
        'owner_approval',
        'confirmed',
        'active',
        'completed',
        'cancelled',
      ],
      default: 'draft',
    },
    holdExpiresAt: { type: Date },
    cancellationReason: { type: String },
    refundStatus: {
      type: String,
      enum: ['none', 'pending', 'processed'],
      default: 'none',
    },
  },
  { timestamps: true }
);

BookingSchema.index({ guestId: 1 });
BookingSchema.index({ propertyId: 1 });

export const Booking = mongoose.model<IBookingDocument>('Booking', BookingSchema);
