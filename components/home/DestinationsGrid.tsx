'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { MapPin, ArrowRight } from 'lucide-react';

interface Destination {
    _id: string;
    name: string;
    country: string;
    description: string;
    image: string;
    tripCount: number;
}

const SIZES = [
    'md:col-span-2 md:row-span-2',
    'md:col-span-1 md:row-span-1',
    'md:col-span-1 md:row-span-1',
    'md:col-span-1 md:row-span-1',
    'md:col-span-1 md:row-span-1',
    'md:col-span-2 md:row-span-1',
];

export default function DestinationsGrid() {
    const t = useTranslations('destinations');
    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/destinations')
            .then((r) => r.json())
            .then((d) => { setDestinations(d.data || []); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    return (
        <section className="section bg-muted/30 dark:bg-slate-900/40">
            <div className="section-inner">
                <div className="section-header">
                    <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="badge-pill mb-3 inline-block">
                        {t('badge')}
                    </motion.span>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="section-title">
                        {t('title')}
                    </motion.h2>
                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="section-subtitle">
                        {t('subtitle')}
                    </motion.p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 min-h-[500px]">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className={`skeleton rounded-2xl ${SIZES[i] || ''}`} style={{ minHeight: 150 }} />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
                        {destinations.slice(0, 6).map((dest, i) => (
                            <motion.div
                                key={dest._id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: '-30px' }}
                                transition={{ delay: i * 0.06 }}
                                className={`group relative rounded-2xl overflow-hidden cursor-pointer ${SIZES[i] || ''}`}
                            >
                                <Image
                                    src={dest.image}
                                    alt={dest.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-300" />

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    <div className="flex items-end justify-between">
                                        <div>
                                            <h3 className="text-white font-bold text-lg leading-tight">{dest.name}</h3>
                                            <p className="text-white/70 text-sm flex items-center gap-1">
                                                <MapPin className="w-3 h-3" /> {dest.country}
                                            </p>
                                        </div>
                                        <div className="glass rounded-xl px-2.5 py-1 text-white text-xs font-medium">
                                            {dest.tripCount} {t('trips')}
                                        </div>
                                    </div>
                                    <p className="text-white/60 text-xs mt-1.5 line-clamp-2 group-hover:text-white/80 transition-colors">
                                        {dest.description}
                                    </p>
                                </div>

                                {/* Explore button */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <Link href="/trips">
                                        <span className="glass rounded-full px-4 py-2 text-white text-sm font-medium flex items-center gap-2 hover:bg-white/30 transition-colors">
                                            {t('explore')} <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
