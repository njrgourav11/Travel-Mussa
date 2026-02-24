'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import TripForm, { TripFormData } from '../../_components/TripForm';

export default function EditTripPage({ params }: { params: Promise<{ id: string }> }) {
    const [trip, setTrip] = useState<TripFormData | null>(null);
    const [id, setId] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        params.then(({ id: tripId }) => {
            setId(tripId);
            fetch(`/api/trips/${tripId}`)
                .then(r => r.json())
                .then(d => {
                    if (d.success) {
                        const t = d.data;
                        setTrip({
                            title: t.title || '', description: t.description || '',
                            destination: t.destination || '', country: t.country || '',
                            price: t.price || 0, duration: t.duration || 1,
                            maxGroupSize: t.maxGroupSize || 15,
                            category: t.category || 'adventure',
                            difficulty: t.difficulty || 'easy',
                            featured: t.featured || false,
                            images: t.images?.length ? t.images : [''],
                            includes: t.includes?.length ? t.includes : [''],
                            excludes: t.excludes?.length ? t.excludes : [''],
                            itinerary: t.itinerary?.length ? t.itinerary : [{ day: 1, title: '', description: '' }],
                        });
                    }
                })
                .catch(() => { })
                .finally(() => setLoading(false));
        });
    }, [params]);

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
        </div>
    );

    if (!trip) return (
        <div className="text-center py-20 text-gray-500">
            Trip not found. <Link href="/admin/trips" className="text-blue-600 underline">Go back</Link>
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
                <Link href="/admin/trips" className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-black text-gray-900">Edit Trip</h1>
                    <p className="text-sm text-gray-500 line-clamp-1">{trip.title}</p>
                </div>
            </div>
            <TripForm initial={trip} tripId={id} />
        </div>
    );
}
