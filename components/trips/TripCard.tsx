'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Star, Clock, Users, ArrowRight, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';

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

const CATEGORY_COLORS: Record<string, 'success' | 'info' | 'warning' | 'default'> = {
    adventure: 'warning',
    cultural: 'info',
    beach: 'success',
    mountain: 'default',
    wildlife: 'success',
    luxury: 'default',
};

export default function TripCard({ trip, index = 0 }: { trip: Trip; index?: number }) {
    const t = useTranslations('trips');
    const [liked, setLiked] = useState(false);
    const [imgError, setImgError] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
        >
            <div className="trip-card group">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                    {!imgError && trip.images?.[0] ? (
                        <Image
                            src={trip.images[0]}
                            alt={trip.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                            onError={() => setImgError(true)}
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                            <span className="text-white text-4xl">🌍</span>
                        </div>
                    )}

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                        <Badge variant={CATEGORY_COLORS[trip.category] || 'default'} className="capitalize">
                            {trip.category}
                        </Badge>
                    </div>

                    {/* Featured badge */}
                    {trip.featured && (
                        <div className="absolute top-3 right-10">
                            <Badge className="bg-amber-500 text-white border-0">⭐ Featured</Badge>
                        </div>
                    )}

                    {/* Like button */}
                    <button
                        onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform"
                    >
                        <Heart
                            className={`w-4 h-4 transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-white'}`}
                        />
                    </button>

                    {/* Price on image */}
                    <div className="absolute bottom-3 left-3">
                        <span className="text-white font-bold text-xl drop-shadow-lg">
                            {formatPrice(trip.price)}
                        </span>
                        <span className="text-white/80 text-xs ml-1">/{t('perPerson')}</span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-bold text-lg text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-2">
                            {trip.title}
                        </h3>
                    </div>

                    {/* Destination */}
                    <p className="text-sm text-muted-foreground mb-3 flex items-center gap-1">
                        <span>📍</span> {trip.destination}
                    </p>

                    {/* Stats row */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-blue-500" />
                            {trip.duration} {t('days')}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-green-500" />
                            {trip.maxGroupSize}
                        </span>
                        <span className="flex items-center gap-1.5 ml-auto">
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            <span className="font-semibold text-foreground">{trip.rating}</span>
                            <span className="text-xs">({trip.reviewCount})</span>
                        </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                        <Link href={`/trips/${trip._id}`} className="flex-1">
                            <Button variant="outline" size="sm" className="w-full">
                                {t('viewDetails')}
                            </Button>
                        </Link>
                        <Link href={`/bookings?trip=${trip._id}`}>
                            <Button variant="gradient" size="sm" className="gap-1">
                                {t('bookNow')} <ArrowRight className="w-3.5 h-3.5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
