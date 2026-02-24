'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import TripCard from '@/components/trips/TripCard';

interface Destination {
    _id: string; name: string; country: string;
    description: string; image: string; tripCount: number;
}
interface Trip {
    _id: string; title: string; description: string; destination: string;
    country: string; price: number; duration: number; images: string[];
    category: string; rating: number; reviewCount: number; maxGroupSize: number;
    difficulty: string; featured: boolean;
}

export default function DestinationsPage() {
    const t = useTranslations('destinations');
    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [trips, setTrips] = useState<Trip[]>([]);
    const [selected, setSelected] = useState<Destination | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch('/api/destinations').then((r) => r.json()),
            fetch('/api/trips?sort=popular').then((r) => r.json()),
        ]).then(([dData, tData]) => {
            const destList: Destination[] = dData.data || [];
            setDestinations(destList);
            setTrips(tData.data || []);
            if (destList.length > 0) setSelected(destList[0]);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    const selectedTrips = selected
        ? trips.filter((t) =>
            t.destination.toLowerCase().includes(selected.name.toLowerCase()) ||
            t.country.toLowerCase().includes(selected.country.toLowerCase())
        )
        : [];

    return (
        <div className="min-h-screen pt-24 pb-16">
            {/* Hero header */}
            <div className="hero-gradient text-white py-16 px-4 mb-12">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black mb-3">{t('title')}</motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-white/70 text-lg">{t('subtitle')}</motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4">
                {loading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="skeleton rounded-2xl h-48" />
                        ))}
                    </div>
                ) : (
                    <>
                        {/* Destination grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
                            {destinations.map((dest, i) => (
                                <motion.button
                                    key={dest._id}
                                    onClick={() => setSelected(dest)}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.06 }}
                                    className={`group relative rounded-2xl overflow-hidden h-48 text-left transition-all duration-300 ${selected?._id === dest._id
                                            ? 'ring-4 ring-blue-500 ring-offset-2 scale-[1.02]'
                                            : 'hover:scale-[1.02]'
                                        }`}
                                >
                                    {dest.image ? (
                                        <Image src={dest.image} alt={dest.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500" />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-4">
                                        <h3 className="text-white font-bold">{dest.name}</h3>
                                        <p className="text-white/70 text-xs flex items-center gap-1">
                                            <MapPin className="w-3 h-3" /> {dest.country}
                                        </p>
                                        <p className="text-white/50 text-xs mt-1">{dest.tripCount} trips</p>
                                    </div>
                                </motion.button>
                            ))}
                        </div>

                        {/* Selected destination detail */}
                        {selected && (
                            <motion.div
                                key={selected._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass-card rounded-3xl p-8 mb-12"
                            >
                                <div className="flex flex-col md:flex-row gap-6 items-start">
                                    <div className="relative w-full md:w-64 h-48 rounded-2xl overflow-hidden shrink-0">
                                        {selected.image && (
                                            <Image src={selected.image} alt={selected.name} fill className="object-cover" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold text-foreground mb-1">{selected.name}</h2>
                                        <p className="text-muted-foreground text-sm flex items-center gap-1 mb-3">
                                            <MapPin className="w-4 h-4" /> {selected.country}
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed mb-4">{selected.description}</p>
                                        <Link href="/trips">
                                            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:-translate-y-0.5 transition-transform text-sm">
                                                Browse trips here <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Related trips */}
                        {selectedTrips.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-bold text-foreground mb-6">
                                    Trips in {selected?.name}
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {selectedTrips.slice(0, 3).map((trip, i) => (
                                        <TripCard key={trip._id} trip={trip} index={i} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
