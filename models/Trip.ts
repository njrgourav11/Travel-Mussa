import mongoose, { Schema, Document } from 'mongoose';

export interface ITrip extends Document {
    title: string;
    description: string;
    destination: string;
    country: string;
    price: number;
    duration: number;
    images: string[];
    category: 'adventure' | 'cultural' | 'beach' | 'mountain' | 'wildlife' | 'luxury';
    rating: number;
    reviewCount: number;
    maxGroupSize: number;
    difficulty: 'easy' | 'moderate' | 'challenging';
    featured: boolean;
    availability: number;
    includes: string[];
    excludes: string[];
    itinerary: {
        day: number;
        title: string;
        description: string;
    }[];
    createdAt: Date;
}

const tripSchema = new Schema<ITrip>(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        destination: { type: String, required: true },
        country: { type: String, required: true },
        price: { type: Number, required: true },
        duration: { type: Number, required: true },
        images: [{ type: String }],
        category: {
            type: String,
            enum: ['adventure', 'cultural', 'beach', 'mountain', 'wildlife', 'luxury'],
            required: true,
        },
        rating: { type: Number, default: 4.5, min: 1, max: 5 },
        reviewCount: { type: Number, default: 0 },
        maxGroupSize: { type: Number, default: 15 },
        difficulty: { type: String, enum: ['easy', 'moderate', 'challenging'], default: 'moderate' },
        featured: { type: Boolean, default: false },
        availability: { type: Number, default: 10 },
        includes: [{ type: String }],
        excludes: [{ type: String }],
        itinerary: [
            {
                day: Number,
                title: String,
                description: String,
            },
        ],
    },
    { timestamps: true }
);

export default mongoose.models.Trip || mongoose.model<ITrip>('Trip', tripSchema);
