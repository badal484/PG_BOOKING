import mongoose, { Schema, Document } from 'mongoose';
import { IProperty } from '@staynest/shared';

export interface IPropertyDocument extends Omit<IProperty, '_id'>, Document {}

const PropertySchema = new Schema<IPropertyDocument>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    address: {
      line1: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      coordinates: { type: [Number], default: [0, 0] },
    },
    type: { type: String, enum: ['pg', 'hostel', 'coliving'], required: true },
    genderPolicy: { type: String, enum: ['boys', 'girls', 'any'], required: true },
    amenities: [{ type: String }],
    photos: [{ type: String }],
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    avgRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

PropertySchema.index({ 'address.city': 1 });
PropertySchema.index({ ownerId: 1 });

export const Property = mongoose.model<IPropertyDocument>('Property', PropertySchema);
