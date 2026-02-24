'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import TripCard from '@/components/trips/TripCard';
import { ArrowRight } from 'lucide-react';

interface Trip {
    _id: string;
    title: string;
    description: string;
    destination: string;
    country: string;
    price: number;
    duration: number;
    images: string[];
    category: string;
    rating: number;
    reviewCount: number;
    maxGroupSize: number;
    difficulty: string;
    featured: boolean;
}

export default function FeaturedTrips() {
    const t = useTranslations('featured');
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/trips?featured=true')
            .then((r) => r.json())
            .then((d) => { setTrips(d.data || []); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    return (
        <section className="section">
            <div className="section-inner">
                <div className="section-header">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="badge-pill mb-3 inline-block"
                    >
                        {t('badge')}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="section-title"
                    >
                        {t('title')}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="section-subtitle"
                    >
                        {t('subtitle')}
                    </motion.p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="rounded-2xl overflow-hidden border border-border">
                                <div className="skeleton h-56 w-full" />
                                <div className="p-5 space-y-3">
                                    <div className="skeleton h-5 w-3/4 rounded" />
                                    <div className="skeleton h-4 w-1/2 rounded" />
                                    <div className="skeleton h-10 w-full rounded-xl" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {trips.slice(0, 6).map((trip, i) => (
                            <TripCard key={trip._id} trip={trip} index={i} />
                        ))}
                    </div>
                )}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-10"
                >
                    <Link href="/trips">
                        <Button variant="gradient" size="lg" className="gap-2">
                            {t('viewAll')} <ArrowRight className="w-4 h-4" />
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
