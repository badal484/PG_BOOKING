export interface IUser {
  _id: string;
  name?: string;
  phone: string;
  email?: string;
  role: 'guest' | 'owner' | 'admin';
  isVerified: boolean;
  isActive: boolean;
  kycStatus: 'pending' | 'submitted' | 'verified' | 'rejected';
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProperty {
  _id: string;
  title: string;
  description: string;
  ownerId: string;
  address: {
    line1: string;
    city: string;
    state: string;
    pincode: string;
    coordinates: [number, number];
  };
  type: 'pg' | 'hostel' | 'coliving';
  genderPolicy: 'boys' | 'girls' | 'any';
  amenities: string[];
  photos: string[];
  isVerified: boolean;
  isActive: boolean;
  avgRating: number;
  reviewCount: number;
  createdAt: Date;
}

export interface IRoom {
  _id: string;
  propertyId: string;
  name: string;
  type: 'single' | 'double' | 'triple' | 'dormitory';
  totalBeds: number;
  availableBeds: number;
  priceMonthly: number;
  priceWeekly?: number;
  priceDaily?: number;
  minStayDays: number;
  amenities: string[];
  photos: string[];
  isActive: boolean;
}

export interface IBooking {
  _id: string;
  guestId: string;
  roomId: string;
  propertyId: string;
  stayType: 'daily' | 'weekly' | 'monthly' | 'longterm';
  checkIn: Date;
  checkOut: Date;
  totalNights: number;
  totalAmount: number;
  platformFee: number;
  status:
    | 'draft'
    | 'hold'
    | 'kyc_pending'
    | 'payment_pending'
    | 'owner_approval'
    | 'confirmed'
    | 'active'
    | 'completed'
    | 'cancelled';
  holdExpiresAt?: Date;
  cancellationReason?: string;
  refundStatus: 'none' | 'pending' | 'processed';
  createdAt: Date;
}

export interface IPayment {
  _id: string;
  bookingId: string;
  userId: string;
  amount: number;
  currency: 'INR';
  gateway: 'razorpay';
  gatewayOrderId?: string;
  gatewayPaymentId?: string;
  idempotencyKey: string;
  status: 'created' | 'captured' | 'failed' | 'refunded';
  gatewayResponse?: unknown;
  createdAt: Date;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
