import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Destination from '@/models/Destination';

export async function GET() {
    try {
        await dbConnect();
        const destinations = await Destination.find({ featured: true }).limit(8).lean();
        return NextResponse.json({ success: true, data: destinations });
    } catch {
        return NextResponse.json({ success: false, error: 'Failed to fetch destinations' }, { status: 500 });
    }
}
