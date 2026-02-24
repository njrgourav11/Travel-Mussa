'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ArrowRight, MapPin, Shield, Clock, Star } from 'lucide-react';

const STATS = [
    { value: '15+', label: 'Years' },
    { value: '10K+', label: 'Travelers' },
    { value: '50+', label: 'Destinations' },
    { value: '4.9★', label: 'Rating' },
];

const FLOATING = [
    { label: 'Bali, Indonesia', delay: 0 },
    { label: 'Himalaya, India', delay: 0.4 },
    { label: 'Kerala Backwaters', delay: 0.8 },
];

const FADE_UP = {
    hidden: { opacity: 0, y: 24 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.55, ease: 'easeOut' } }),
};

export default function HeroSection() {
    const t = useTranslations('hero');
    const [search, setSearch] = useState('');

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-background">

            {/* ── Soft ambient blobs ───────────────────────────────── */}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-blue-500/10 blur-3xl" />
                <div className="absolute -bottom-48 -right-48 w-[600px] h-[600px] rounded-full bg-cyan-400/10 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
            </div>

            {/* ── Subtle dot grid ─────────────────────────────────── */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage: `radial-gradient(circle, var(--foreground) 1px, transparent 1px)`,
                    backgroundSize: '32px 32px',
                }}
            />

            {/* ── Main content ────────────────────────────────────── */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-24">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left column */}
                    <div>
                        {/* Badge */}
                        <motion.div custom={0} variants={FADE_UP} initial="hidden" animate="show">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/8 text-primary text-sm font-semibold mb-6">
                                <Shield className="w-3.5 h-3.5" />
                                {t('badge')}
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1 custom={1} variants={FADE_UP} initial="hidden" animate="show"
                            className="text-5xl lg:text-6xl xl:text-7xl font-black text-foreground leading-[1.04] mb-6 tracking-tight">
                            {t('heading1')}{' '}
                            <span className="gradient-text">{t('heading2')}</span>
                            <br />{t('heading3')}
                        </motion.h1>

                        {/* Subheading */}
                        <motion.p custom={2} variants={FADE_UP} initial="hidden" animate="show"
                            className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-md">
                            {t('subheading')}
                        </motion.p>

                        {/* Search bar */}
                        <motion.div custom={3} variants={FADE_UP} initial="hidden" animate="show"
                            className="flex gap-3 max-w-md mb-8">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder={t('searchPlaceholder')}
                                    className="pl-10 h-12 text-base"
                                />
                            </div>
                            <Link href={search ? `/trips?search=${encodeURIComponent(search)}` : '/trips'}>
                                <Button variant="gradient" size="lg" className="h-12 px-6">
                                    {t('searchButton')}
                                </Button>
                            </Link>
                        </motion.div>

                        {/* CTA row */}
                        <motion.div custom={4} variants={FADE_UP} initial="hidden" animate="show"
                            className="flex flex-wrap gap-3 mb-12">
                            <Link href="/trips">
                                <Button variant="gradient" size="xl" className="gap-2 shadow-xl shadow-blue-500/20">
                                    {t('cta')} <ArrowRight className="w-5 h-5" />
                                </Button>
                            </Link>
                            <Link href="/about">
                                <Button variant="secondary" size="xl">
                                    About Us
                                </Button>
                            </Link>
                        </motion.div>

                        {/* Stats row */}
                        <motion.div custom={5} variants={FADE_UP} initial="hidden" animate="show"
                            className="flex items-center gap-8 border-t border-border pt-8">
                            {STATS.map((s) => (
                                <div key={s.label}>
                                    <div className="text-2xl font-black text-foreground">{s.value}</div>
                                    <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right column — visual card stack */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="hidden lg:block relative"
                    >
                        {/* Main card */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500">
                            <div className="absolute inset-0 flex flex-col justify-between p-8">
                                {/* Top labels */}
                                <div className="flex flex-wrap gap-2">
                                    {FLOATING.map((f, i) => (
                                        <motion.div
                                            key={f.label}
                                            animate={{ y: [0, -6, 0] }}
                                            transition={{ duration: 2.5 + i, repeat: Infinity, delay: f.delay }}
                                            className="glass rounded-xl px-3 py-1.5 text-white text-xs font-medium flex items-center gap-1.5"
                                        >
                                            <MapPin className="w-3 h-3 text-white/80" />
                                            {f.label}
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Bottom trip preview card */}
                                <div className="glass-card rounded-2xl p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-xl shrink-0">🏖️</div>
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-foreground text-sm truncate">Kerala Houseboat Tour</div>
                                            <div className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 7 days</span>
                                                <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400 fill-amber-400" /> 4.9</span>
                                            </div>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <div className="font-black text-foreground text-sm">₹12,999</div>
                                            <div className="text-xs text-muted-foreground">/ person</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Centered text overlay */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="text-center">
                                    <div className="text-7xl mb-3">✈️</div>
                                    <div className="text-white/60 text-sm font-medium tracking-widest uppercase">Your Next Adventure</div>
                                </div>
                            </div>
                        </div>

                        {/* Floating accent card */}
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 3.5, repeat: Infinity }}
                            className="absolute -bottom-6 -left-10 glass-card rounded-2xl px-5 py-4 shadow-xl"
                        >
                            <div className="flex items-center gap-3">
                                <div className="text-2xl">🌟</div>
                                <div>
                                    <div className="text-sm font-bold text-foreground">Premium Service</div>
                                    <div className="text-xs text-muted-foreground">Trusted by 10K+ travelers</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
