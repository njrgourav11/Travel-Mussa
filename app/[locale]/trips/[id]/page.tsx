'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Users, MapPin, CheckCircle, XCircle, ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface Itinerary { day: number; title: string; description: string; }
interface Trip {
    _id: string; title: string; description: string; destination: string;
    country: string; price: number; duration: number; images: string[];
    category: string; rating: number; reviewCount: number; maxGroupSize: number;
    difficulty: string; includes: string[]; excludes: string[]; itinerary: Itinerary[];
}

export default function TripDetailPage({ params }: { params: Promise<{ id: string; locale: string }> }) {
    const t = useTranslations('tripDetail');
    const [trip, setTrip] = useState<Trip | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeImg, setActiveImg] = useState(0);
    const [openDay, setOpenDay] = useState<number | null>(0);
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    useEffect(() => {
        params.then(({ id }) => {
            fetch(`/api/trips/${id}`)
                .then((r) => r.json())
                .then((d) => { setTrip(d.data); setLoading(false); })
                .catch(() => setLoading(false));
        });
    }, [params]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
    );

    if (!trip) return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
            <div className="text-6xl">🌍</div>
            <h1 className="text-2xl font-bold">Trip not found</h1>
            <Link href="/trips"><Button variant="gradient">Browse Trips</Button></Link>
        </div>
    );

    const DIFF_COLOR: Record<string, string> = {
        easy: 'success', moderate: 'warning', challenging: 'destructive',
    };

    return (
        <article>
            {/* Parallax Hero */}
            <div ref={heroRef} className="relative h-[70vh] overflow-hidden">
                <motion.div style={{ y: bgY }} className="absolute inset-0">
                    {trip.images?.[activeImg] && (
                        <Image src={trip.images[activeImg]} alt={trip.title} fill className="object-cover" priority />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
                </motion.div>

                <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col justify-end p-6 md:p-12 max-w-7xl mx-auto">
                    <Link href="/trips" className="absolute top-8 left-6 md:left-12">
                        <Button variant="glass" size="sm" className="gap-2">
                            <ArrowLeft className="w-4 h-4" /> Back
                        </Button>
                    </Link>

                    <div className="flex flex-wrap gap-2 mb-4">
                        <Badge className="capitalize bg-primary text-white border-0">{trip.category}</Badge>
                        <Badge variant={DIFF_COLOR[trip.difficulty] as any} className="capitalize">{trip.difficulty}</Badge>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-white mb-3 max-w-3xl">{trip.title}</h1>
                    <p className="text-white/70 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" /> {trip.destination}, {trip.country}
                    </p>

                    {/* Thumbnail strip */}
                    {trip.images.length > 1 && (
                        <div className="flex gap-2 mt-4">
                            {trip.images.map((img, i) => (
                                <button key={i} onClick={() => setActiveImg(i)}
                                    className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all ${i === activeImg ? 'border-white scale-110' : 'border-transparent opacity-60'}`}
                                >
                                    <Image src={img} alt="" width={56} height={40} className="object-cover w-full h-full" />
                                </button>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Main content */}
                    <div className="lg:col-span-2 space-y-10">
                        {/* Quick stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {[
                                { icon: Clock, label: t('duration'), value: `${trip.duration} days` },
                                { icon: Users, label: t('groupSize'), value: `Max ${trip.maxGroupSize}` },
                                { icon: Star, label: 'Rating', value: `${trip.rating} (${trip.reviewCount})` },
                                { icon: MapPin, label: 'Country', value: trip.country },
                            ].map(({ icon: Icon, label, value }) => (
                                <div key={label} className="glass-card rounded-2xl p-4 text-center">
                                    <Icon className="w-5 h-5 text-primary mx-auto mb-1" />
                                    <div className="text-xs text-muted-foreground">{label}</div>
                                    <div className="font-semibold text-sm mt-0.5">{value}</div>
                                </div>
                            ))}
                        </div>

                        {/* Description */}
                        <div>
                            <h2 className="text-2xl font-bold mb-4">{t('overview')}</h2>
                            <p className="text-muted-foreground leading-relaxed">{trip.description}</p>
                        </div>

                        {/* Itinerary accordion */}
                        <div>
                            <h2 className="text-2xl font-bold mb-4">{t('itinerary')}</h2>
                            <div className="space-y-3">
                                {trip.itinerary.map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.04 }}
                                        className="glass-card rounded-2xl overflow-hidden"
                                    >
                                        <button
                                            onClick={() => setOpenDay(openDay === i ? null : i)}
                                            className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/30 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center shrink-0">
                                                    {item.day}
                                                </span>
                                                <span className="font-semibold">{item.title}</span>
                                            </div>
                                            {openDay === i ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                                        </button>
                                        {openDay === i && (
                                            <div className="px-4 pb-4 text-muted-foreground text-sm leading-relaxed">
                                                {item.description}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Includes / Excludes */}
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div>
                                <h3 className="font-bold mb-3 flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-emerald-500" /> {t('included')}
                                </h3>
                                <ul className="space-y-2">
                                    {trip.includes.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                                            <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold mb-3 flex items-center gap-2">
                                    <XCircle className="w-5 h-5 text-rose-500" /> {t('notIncluded')}
                                </h3>
                                <ul className="space-y-2">
                                    {trip.excludes.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                                            <XCircle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar booking card */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-3xl p-6 sticky top-24">
                            <div className="text-center mb-6">
                                <div className="text-4xl font-black text-primary">{formatPrice(trip.price)}</div>
                                <div className="text-sm text-muted-foreground">per person</div>
                            </div>

                            <div className="space-y-3 mb-6 text-sm">
                                <div className="flex justify-between text-muted-foreground border-b border-border pb-2">
                                    <span>Duration</span><span className="font-semibold text-foreground">{trip.duration} days</span>
                                </div>
                                <div className="flex justify-between text-muted-foreground border-b border-border pb-2">
                                    <span>Difficulty</span>
                                    <span className="font-semibold text-foreground capitalize">{trip.difficulty}</span>
                                </div>
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Rating</span>
                                    <span className="font-semibold text-foreground flex items-center gap-1">
                                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {trip.rating}
                                    </span>
                                </div>
                            </div>

                            <Link href={`/bookings?trip=${trip._id}`} className="block">
                                <Button variant="gradient" size="lg" className="w-full text-base">
                                    {t('bookTrip')}
                                </Button>
                            </Link>

                            <p className="text-xs text-muted-foreground text-center mt-3">
                                Free cancellation within 48 hours
                            </p>

                            <div className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl">
                                <p className="text-sm text-emerald-700 dark:text-emerald-400 font-medium text-center">
                                    🔒 Secure booking — pay 20% to confirm
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}
