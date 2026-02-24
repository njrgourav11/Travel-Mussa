import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import Trip from '@/models/Trip';

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const body = await req.json();
        const { tripId, travelers, ...rest } = body;

        const trip = await Trip.findById(tripId);
        if (!trip) {
            return NextResponse.json({ success: false, error: 'Trip not found' }, { status: 404 });
        }

        const totalPrice = trip.price * Number(travelers);
        const booking = await Booking.create({
            tripId,
            tripTitle: trip.title,
            travelers: Number(travelers),
            totalPrice,
            ...rest,
        });

        return NextResponse.json({ success: true, data: booking }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to create booking' }, { status: 500 });
    }
}

export async function GET(req: NextRequest) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const all = searchParams.get('all');
        const email = searchParams.get('email');

        // Admin mode: fetch all bookings
        if (all === 'true') {
            const bookings = await Booking.find({}).sort({ createdAt: -1 }).lean();
            return NextResponse.json({ success: true, data: bookings });
        }

        if (!email) {
            return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 });
        }
        const bookings = await Booking.find({ email }).sort({ createdAt: -1 }).lean();
        return NextResponse.json({ success: true, data: bookings });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to fetch bookings' }, { status: 500 });
    }
}
