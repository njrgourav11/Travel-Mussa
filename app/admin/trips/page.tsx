'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Search, Loader2, Star, Clock } from 'lucide-react';

interface Trip {
    _id: string; title: string; destination: string; country: string;
    price: number; duration: number; category: string; rating: number;
    featured: boolean; maxGroupSize: number;
}

export default function AdminTripsPage() {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const fetchTrips = () => {
        setLoading(true);
        fetch('/api/trips?limit=100')
            .then(r => r.json())
            .then(d => { setTrips(d.data || []); })
            .catch(() => { })
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchTrips(); }, []);

    const handleDelete = async (id: string, title: string) => {
        if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
        setDeletingId(id);
        await fetch(`/api/trips/${id}`, { method: 'DELETE' });
        setTrips(prev => prev.filter(t => t._id !== id));
        setDeletingId(null);
    };

    const filtered = trips.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.destination.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-black text-gray-900">Trips</h1>
                    <p className="text-sm text-gray-500">{trips.length} total</p>
                </div>
                <Link href="/admin/trips/new"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20 self-start">
                    <Plus className="w-4 h-4" /> New Trip
                </Link>
            </div>

            {/* Search */}
            <div className="relative mb-5">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                    value={search} onChange={e => setSearch(e.target.value)}
                    placeholder="Search trips..."
                    className="w-full pl-10 pr-4 h-10 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center py-16">
                        <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-16 text-gray-500 text-sm">
                        No trips found. <Link href="/admin/seed" className="text-blue-600 underline">Seed the database</Link> first.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 text-xs uppercase tracking-wide">
                                    <th className="px-5 py-3 text-left font-semibold">Trip</th>
                                    <th className="px-4 py-3 text-left font-semibold">Category</th>
                                    <th className="px-4 py-3 text-left font-semibold">Duration</th>
                                    <th className="px-4 py-3 text-left font-semibold">Price</th>
                                    <th className="px-4 py-3 text-left font-semibold">Rating</th>
                                    <th className="px-4 py-3 text-left font-semibold">Featured</th>
                                    <th className="px-4 py-3 text-right font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filtered.map(trip => (
                                    <tr key={trip._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-5 py-4">
                                            <div className="font-semibold text-gray-900 line-clamp-1 max-w-[220px]">{trip.title}</div>
                                            <div className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                                                📍 {trip.destination}, {trip.country}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 capitalize">
                                                {trip.category}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="flex items-center gap-1 text-gray-600">
                                                <Clock className="w-3.5 h-3.5" /> {trip.duration}d
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 font-semibold text-gray-900">
                                            ₹{trip.price.toLocaleString('en-IN')}
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="flex items-center gap-1 text-amber-600">
                                                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                                {trip.rating}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className={`w-2 h-2 rounded-full inline-block mr-1.5 ${trip.featured ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                                            {trip.featured ? 'Yes' : 'No'}
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link href={`/admin/trips/${trip._id}/edit`}
                                                    className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                                    <Pencil className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(trip._id, trip.title)}
                                                    disabled={deletingId === trip._id}
                                                    className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                                                >
                                                    {deletingId === trip._id
                                                        ? <Loader2 className="w-4 h-4 animate-spin" />
                                                        : <Trash2 className="w-4 h-4" />}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
