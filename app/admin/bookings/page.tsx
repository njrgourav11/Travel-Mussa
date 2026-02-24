'use client';

import { useEffect, useState } from 'react';
import { Loader2, Trash2, ChevronDown } from 'lucide-react';

interface Booking {
    _id: string; name: string; email: string; phone: string;
    tripId: string; tripTitle: string; travelDate: string;
    travelers: number; totalPrice: number; status: string;
    createdAt: string; notes?: string;
}

const STATUSES = ['pending', 'confirmed', 'cancelled'];
const STATUS_STYLE: Record<string, string> = {
    pending: 'bg-amber-100   text-amber-700',
    confirmed: 'bg-emerald-100 text-emerald-700',
    cancelled: 'bg-red-100     text-red-700',
};

export default function AdminBookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [expandedId, setExpandedId] = useState<string | null>(null);

    useEffect(() => {
        fetch('/api/bookings?all=true')
            .then(r => r.json())
            .then(d => setBookings(d.data || []))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const updateStatus = async (id: string, status: string) => {
        setUpdatingId(id);
        const res = await fetch(`/api/bookings/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });
        const data = await res.json();
        if (data.success) {
            setBookings(prev => prev.map(b => b._id === id ? { ...b, status } : b));
        }
        setUpdatingId(null);
    };

    const deleteBooking = async (id: string, name: string) => {
        if (!confirm(`Delete booking by "${name}"?`)) return;
        setDeletingId(id);
        await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
        setBookings(prev => prev.filter(b => b._id !== id));
        setDeletingId(null);
    };

    const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

    const stats = {
        all: bookings.length,
        pending: bookings.filter(b => b.status === 'pending').length,
        confirmed: bookings.filter(b => b.status === 'confirmed').length,
        cancelled: bookings.filter(b => b.status === 'cancelled').length,
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-black text-gray-900">Bookings</h1>
                <p className="text-sm text-gray-500">{bookings.length} total bookings</p>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
                {(['all', ...STATUSES] as const).map(s => (
                    <button key={s} onClick={() => setFilter(s)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${filter === s
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}>
                        {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}{' '}
                        <span className="opacity-60">({stats[s as keyof typeof stats]})</span>
                    </button>
                ))}
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center py-16">
                        <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-16 text-gray-500 text-sm">
                        No bookings yet.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 text-xs uppercase tracking-wide">
                                    <th className="px-5 py-3 text-left font-semibold">Customer</th>
                                    <th className="px-4 py-3 text-left font-semibold">Trip</th>
                                    <th className="px-4 py-3 text-left font-semibold">Travel Date</th>
                                    <th className="px-4 py-3 text-left font-semibold">Travelers</th>
                                    <th className="px-4 py-3 text-left font-semibold">Amount</th>
                                    <th className="px-4 py-3 text-left font-semibold">Status</th>
                                    <th className="px-4 py-3 text-right font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filtered.map(b => (
                                    <>
                                        <tr key={b._id}
                                            className="hover:bg-gray-50 transition-colors cursor-pointer"
                                            onClick={() => setExpandedId(expandedId === b._id ? null : b._id)}>
                                            <td className="px-5 py-4">
                                                <div className="font-semibold text-gray-900">{b.name}</div>
                                                <div className="text-xs text-gray-400">{b.email}</div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="max-w-[180px] truncate text-gray-700">{b.tripTitle || '—'}</div>
                                            </td>
                                            <td className="px-4 py-4 text-gray-600">
                                                {b.travelDate ? new Date(b.travelDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                                            </td>
                                            <td className="px-4 py-4 text-gray-600">{b.travelers}</td>
                                            <td className="px-4 py-4 font-semibold text-gray-900">
                                                ₹{b.totalPrice?.toLocaleString('en-IN')}
                                            </td>
                                            <td className="px-4 py-4" onClick={e => e.stopPropagation()}>
                                                <div className="relative inline-block">
                                                    <select
                                                        value={b.status}
                                                        disabled={updatingId === b._id}
                                                        onChange={e => updateStatus(b._id, e.target.value)}
                                                        className={`pl-2.5 pr-6 py-1 rounded-full text-xs font-semibold border-0 focus:outline-none cursor-pointer appearance-none ${STATUS_STYLE[b.status]}`}
                                                    >
                                                        {STATUSES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                                                    </select>
                                                    {updatingId === b._id
                                                        ? <Loader2 className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 animate-spin" />
                                                        : <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 opacity-50 pointer-events-none" />}
                                                </div>
                                            </td>
                                            <td className="px-4 py-4" onClick={e => e.stopPropagation()}>
                                                <div className="flex items-center justify-end gap-1">
                                                    <button
                                                        onClick={() => deleteBooking(b._id, b.name)}
                                                        disabled={deletingId === b._id}
                                                        className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50">
                                                        {deletingId === b._id
                                                            ? <Loader2 className="w-4 h-4 animate-spin" />
                                                            : <Trash2 className="w-4 h-4" />}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                        {/* Expanded row */}
                                        {expandedId === b._id && (
                                            <tr key={`${b._id}-expand`} className="bg-blue-50/50">
                                                <td colSpan={7} className="px-5 py-4">
                                                    <div className="grid sm:grid-cols-3 gap-4 text-sm">
                                                        <div>
                                                            <div className="text-xs font-semibold text-gray-400 uppercase mb-1">Phone</div>
                                                            <div className="text-gray-800">{b.phone || '—'}</div>
                                                        </div>
                                                        <div>
                                                            <div className="text-xs font-semibold text-gray-400 uppercase mb-1">Booked On</div>
                                                            <div className="text-gray-800">{b.createdAt ? new Date(b.createdAt).toLocaleDateString() : '—'}</div>
                                                        </div>
                                                        {b.notes && (
                                                            <div className="sm:col-span-3">
                                                                <div className="text-xs font-semibold text-gray-400 uppercase mb-1">Notes</div>
                                                                <div className="text-gray-800">{b.notes}</div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
