import mongoose, { Schema, Document } from 'mongoose';
import { IRoom } from '@staynest/shared';

export interface IRoomDocument extends Omit<IRoom, '_id'>, Document {}

const RoomSchema = new Schema<IRoomDocument>(
  {
    propertyId: { type: Schema.Types.ObjectId, ref: 'Property', required: true },
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['single', 'double', 'triple', 'dormitory'],
      required: true,
    },
    totalBeds: { type: Number, required: true },
    availableBeds: { type: Number, required: true },
    priceMonthly: { type: Number, required: true },
    priceWeekly: { type: Number },
    priceDaily: { type: Number },
    minStayDays: { type: Number, default: 1 },
    amenities: [{ type: String }],
    photos: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

RoomSchema.index({ propertyId: 1 });

export const Room = mongoose.model<IRoomDocument>('Room', RoomSchema);
