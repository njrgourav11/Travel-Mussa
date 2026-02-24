import mongoose, { Schema, Document } from 'mongoose';

export interface IDestination extends Document {
    name: string;
    country: string;
    description: string;
    image: string;
    featured: boolean;
    tripCount: number;
}

const destinationSchema = new Schema<IDestination>(
    {
        name: { type: String, required: true },
        country: { type: String, required: true },
        description: { type: String, required: true },
        image: { type: String, required: true },
        featured: { type: Boolean, default: false },
        tripCount: { type: Number, default: 0 },
    },
    { timestamps: true }
);

export default mongoose.models.Destination ||
    mongoose.model<IDestination>('Destination', destinationSchema);
