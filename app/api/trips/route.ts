import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Trip from '@/models/Trip';

export async function GET(req: NextRequest) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const category = searchParams.get('category');
        const featured = searchParams.get('featured');
        const search = searchParams.get('search');
        const sort = searchParams.get('sort') || 'popular';

        const query: Record<string, unknown> = {};
        if (category && category !== 'all') query.category = category;
        if (featured === 'true') query.featured = true;
        if (search) query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { destination: { $regex: search, $options: 'i' } },
        ];

        const sortOptions: Record<string, Record<string, number>> = {
            popular: { rating: -1 },
            priceLow: { price: 1 },
            priceHigh: { price: -1 },
            duration: { duration: 1 },
        };

        const trips = await Trip.find(query)
            .sort(sortOptions[sort] || { rating: -1 })
            .lean();

        return NextResponse.json({ success: true, data: trips });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to fetch trips' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const body = await req.json();
        const trip = await Trip.create(body);
        return NextResponse.json({ success: true, data: trip }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to create trip' }, { status: 500 });
    }
}
