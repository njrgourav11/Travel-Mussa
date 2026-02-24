'use client';

import { Suspense } from 'react';
import { useEffect, useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import TripCard from '@/components/trips/TripCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';

const CATEGORIES = ['all', 'adventure', 'cultural', 'beach', 'mountain', 'wildlife', 'luxury'];

interface Trip {
    _id: string; title: string; description: string; destination: string;
    country: string; price: number; duration: number; images: string[];
    category: string; rating: number; reviewCount: number; maxGroupSize: number;
    difficulty: string; featured: boolean;
}

function TripsContent() {
    const t = useTranslations('trips');
    const searchParams = useSearchParams();
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('popular');

    const fetchTrips = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (category !== 'all') params.set('category', category);
            if (search) params.set('search', search);
            params.set('sort', sort);
            const res = await fetch(`/api/trips?${params}`);
            const data = await res.json();
            setTrips(data.data || []);
        } catch {
            setTrips([]);
        }
        setLoading(false);
    }, [category, sort]);

    useEffect(() => { fetchTrips(); }, [fetchTrips]);

    const handleSearch = (e: React.FormEvent) => { e.preventDefault(); fetchTrips(); };
    const clearSearch = () => { setSearch(''); setCategory('all'); };

    return (
        <div className="min-h-screen pt-24 pb-16">
            {/* Page Header */}
            <div className="hero-gradient text-white py-16 px-4 mb-12">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black mb-3">
                        {t('title')}
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-white/70 text-lg">
                        {t('subtitle')}
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4">
                {/* Filters bar */}
                <div className="glass-card rounded-2xl p-4 mb-6 flex flex-col sm:flex-row gap-4 items-center">
                    <form onSubmit={handleSearch} className="flex gap-2 flex-1 w-full">
                        <div className="relative flex-1">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input value={search} onChange={(e) => setSearch(e.target.value)}
                                placeholder={t('search')} className="pl-10" />
                        </div>
                        <Button type="submit" variant="gradient" size="sm">
                            <Search className="w-4 h-4" />
                        </Button>
                        {(search || category !== 'all') && (
                            <Button type="button" variant="secondary" size="sm" onClick={clearSearch}>
                                <X className="w-4 h-4" />
                            </Button>
                        )}
                    </form>
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="h-10 rounded-xl border border-input bg-background text-foreground px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shrink-0"
                    >
                        <option value="popular">Most Popular</option>
                        <option value="priceLow">Price: Low → High</option>
                        <option value="priceHigh">Price: High → Low</option>
                        <option value="duration">Duration</option>
                    </select>
                </div>

                {/* Category tabs */}
                <div className="flex gap-2 flex-wrap mb-8">
                    {CATEGORIES.map((cat) => (
                        <button key={cat} onClick={() => setCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 capitalize ${category === cat
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                                    : 'bg-muted text-muted-foreground hover:text-blue-600'
                                }`}>
                            {t(`filter.${cat}` as any)}
                        </button>
                    ))}
                </div>

                {/* Results */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="rounded-2xl overflow-hidden border border-border">
                                <div className="skeleton h-56 w-full" />
                                <div className="p-5 space-y-3">
                                    <div className="skeleton h-5 rounded" />
                                    <div className="skeleton h-4 w-2/3 rounded" />
                                    <div className="skeleton h-10 rounded-xl" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : trips.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🌍</div>
                        <p className="text-muted-foreground text-lg mb-4">{t('noTrips')}</p>
                        <Button variant="outline" onClick={clearSearch}>Clear Filters</Button>
                    </div>
                ) : (
                    <>
                        <p className="text-muted-foreground text-sm mb-4">
                            {trips.length} {trips.length === 1 ? 'trip' : 'trips'} found
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {trips.map((trip, i) => (
                                <TripCard key={trip._id} trip={trip} index={i} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default function TripsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin" />
            </div>
        }>
            <TripsContent />
        </Suspense>
    );
}
