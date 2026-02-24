import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
    tripId: string;
    tripTitle: string;
    name: string;
    email: string;
    phone: string;
    travelers: number;
    travelDate: Date;
    totalPrice: number;
    status: 'pending' | 'confirmed' | 'cancelled';
    notes: string;
    createdAt: Date;
}

const bookingSchema = new Schema<IBooking>(
    {
        tripId: { type: String, required: true },
        tripTitle: { type: String, required: true },
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        travelers: { type: Number, required: true, min: 1 },
        travelDate: { type: Date, required: true },
        totalPrice: { type: Number, required: true },
        status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
        notes: { type: String, default: '' },
    },
    { timestamps: true }
);

export default mongoose.models.Booking || mongoose.model<IBooking>('Booking', bookingSchema);
