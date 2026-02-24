'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Map, CalendarCheck, TrendingUp, Users, ArrowRight, Plus, Loader2 } from 'lucide-react';

interface Stats { trips: number; bookings: number; revenue: number; pending: number; }

export default function AdminDashboard() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);
    const [recentBookings, setRecentBookings] = useState<any[]>([]);

    useEffect(() => {
        Promise.all([
            fetch('/api/trips').then(r => r.json()),
            fetch('/api/bookings?all=true').then(r => r.json()),
        ]).then(([tripData, bookingData]) => {
            const trips = tripData.data || [];
            const bookings = bookingData.data || [];
            const revenue = bookings.reduce((s: number, b: any) => s + (b.totalPrice || 0), 0);
            const pending = bookings.filter((b: any) => b.status === 'pending').length;
            setStats({ trips: trips.length, bookings: bookings.length, revenue, pending });
            setRecentBookings(bookings.slice(0, 6));
        }).catch(() => { }).finally(() => setLoading(false));
    }, []);

    const CARDS = [
        { label: 'Total Trips', value: stats?.trips, icon: Map, color: 'blue', href: '/admin/trips' },
        { label: 'Total Bookings', value: stats?.bookings, icon: CalendarCheck, color: 'emerald', href: '/admin/bookings' },
        { label: 'Revenue (₹)', value: stats?.revenue?.toLocaleString('en-IN'), icon: TrendingUp, color: 'violet', href: '/admin/bookings' },
        { label: 'Pending', value: stats?.pending, icon: Users, color: 'amber', href: '/admin/bookings' },
    ];

    const COLOR: Record<string, string> = {
        blue: 'bg-blue-50   text-blue-600   border-blue-100',
        emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        violet: 'bg-violet-50  text-violet-600  border-violet-100',
        amber: 'bg-amber-50   text-amber-600   border-amber-100',
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-black text-gray-900">Dashboard</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Welcome back! Here's an overview.</p>
                </div>
                <Link href="/admin/trips/new"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20">
                    <Plus className="w-4 h-4" /> New Trip
                </Link>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {CARDS.map(({ label, value, icon: Icon, color, href }) => (
                    <Link key={label} href={href}
                        className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all">
                        <div className={`inline-flex p-2.5 rounded-xl border mb-3 ${COLOR[color]}`}>
                            <Icon className="w-5 h-5" />
                        </div>
                        {loading
                            ? <div className="h-7 w-16 bg-gray-100 rounded animate-pulse mb-1" />
                            : <div className="text-2xl font-black text-gray-900">{value ?? '—'}</div>}
                        <div className="text-xs text-gray-500 font-medium mt-0.5">{label}</div>
                    </Link>
                ))}
            </div>

            {/* Recent bookings */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-gray-100">
                    <h2 className="font-bold text-gray-900">Recent Bookings</h2>
                    <Link href="/admin/bookings" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 font-medium">
                        View all <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                </div>
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                    </div>
                ) : recentBookings.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 text-sm">
                        No bookings yet. <Link href="/admin/seed" className="text-blue-600 underline">Seed the database</Link> to add demo data.
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {recentBookings.map((b) => (
                            <div key={b._id} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors">
                                <div>
                                    <div className="text-sm font-semibold text-gray-900">{b.name}</div>
                                    <div className="text-xs text-gray-500">{b.email} · {b.tripTitle}</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-bold text-gray-900">₹{b.totalPrice?.toLocaleString('en-IN')}</span>
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' :
                                            b.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                                'bg-amber-100 text-amber-700'
                                        }`}>{b.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
