'use client';

import { Suspense } from 'react';
import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { formatPrice, formatDate } from '@/lib/utils';
import { CalendarDays, Users, Phone, Mail, User, Search, Loader2, CheckCircle2 } from 'lucide-react';

const schema = z.object({
    name: z.string().min(2, 'Name must be at least 2 chars'),
    email: z.string().email('Invalid email'),
    phone: z.string().min(10, 'Enter a valid phone number'),
    tripId: z.string().min(1, 'Please select a trip'),
    travelers: z.coerce.number().min(1).max(20),
    travelDate: z.string().min(1, 'Select a travel date'),
    notes: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

interface Trip { _id: string; title: string; price: number; duration: number; }
interface Booking {
    _id: string; tripTitle: string; travelers: number;
    travelDate: string; totalPrice: number; status: string; createdAt: string;
}

const STATUS_VARIANT: Record<string, 'success' | 'warning' | 'destructive'> = {
    confirmed: 'success', pending: 'warning', cancelled: 'destructive',
};

function BookingsContent() {
    const t = useTranslations('bookings');
    const searchParams = useSearchParams();
    const [trips, setTrips] = useState<Trip[]>([]);
    const [lookupEmail, setLookupEmail] = useState('');
    const [myBookings, setMyBookings] = useState<Booking[]>([]);
    const [lookupLoading, setLookupLoading] = useState(false);
    const [lookupDone, setLookupDone] = useState(false);

    const {
        register, handleSubmit, formState: { errors, isSubmitting }, reset, setValue,
    } = useForm<FormData>({ resolver: zodResolver(schema) });

    useEffect(() => {
        fetch('/api/trips')
            .then((r) => r.json())
            .then((d) => setTrips(d.data || []))
            .catch(() => { });
        const tripId = searchParams.get('trip');
        if (tripId) setValue('tripId', tripId);
    }, [searchParams, setValue]);

    const onSubmit = async (data: FormData) => {
        try {
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const json = await res.json();
            if (json.success) { toast.success(t('success')); reset(); }
            else toast.error(t('error'));
        } catch { toast.error(t('error')); }
    };

    const handleLookup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLookupLoading(true);
        try {
            const res = await fetch(`/api/bookings?email=${encodeURIComponent(lookupEmail)}`);
            const json = await res.json();
            setMyBookings(json.data || []);
        } catch { setMyBookings([]); }
        setLookupDone(true);
        setLookupLoading(false);
    };

    return (
        <div className="min-h-screen pt-24 pb-16">
            {/* Header */}
            <div className="hero-gradient text-white py-16 px-4 mb-12">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black mb-3">{t('title')}</motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-white/70 text-lg">{t('subtitle')}</motion.p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10">
                {/* ── Booking Form ── */}
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    <div className="glass-card rounded-3xl p-8">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-foreground">
                            <CalendarDays className="w-6 h-6 text-blue-600" /> {t('title')}
                        </h2>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            {/* Name */}
                            <div className="space-y-1.5">
                                <Label htmlFor="bk-name">{t('form.name')} *</Label>
                                <div className="relative">
                                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input id="bk-name" {...register('name')} placeholder="John Doe" className="pl-10" />
                                </div>
                                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                            </div>
                            {/* Email */}
                            <div className="space-y-1.5">
                                <Label htmlFor="bk-email">{t('form.email')} *</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input id="bk-email" type="email" {...register('email')} placeholder="you@example.com" className="pl-10" />
                                </div>
                                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                            </div>
                            {/* Phone */}
                            <div className="space-y-1.5">
                                <Label htmlFor="bk-phone">{t('form.phone')} *</Label>
                                <div className="relative">
                                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input id="bk-phone" {...register('phone')} placeholder="+91 98765 43210" className="pl-10" />
                                </div>
                                {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
                            </div>
                            {/* Trip select */}
                            <div className="space-y-1.5">
                                <Label htmlFor="bk-trip">{t('form.trip')} *</Label>
                                <select id="bk-trip" {...register('tripId')}
                                    className="flex h-10 w-full rounded-xl border border-input bg-background text-foreground px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">-- Select a trip --</option>
                                    {trips.map((trip) => (
                                        <option key={trip._id} value={trip._id}>
                                            {trip.title} — {formatPrice(trip.price)}/person
                                        </option>
                                    ))}
                                </select>
                                {errors.tripId && <p className="text-xs text-destructive">{errors.tripId.message}</p>}
                            </div>
                            {/* Travelers + Date */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="bk-travelers">{t('form.travelers')} *</Label>
                                    <div className="relative">
                                        <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input id="bk-travelers" type="number" min={1} max={20} defaultValue={1} {...register('travelers')} className="pl-10" />
                                    </div>
                                    {errors.travelers && <p className="text-xs text-destructive">{errors.travelers.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="bk-date">{t('form.date')} *</Label>
                                    <Input id="bk-date" type="date" {...register('travelDate')} min={new Date().toISOString().split('T')[0]} />
                                    {errors.travelDate && <p className="text-xs text-destructive">{errors.travelDate.message}</p>}
                                </div>
                            </div>
                            {/* Notes */}
                            <div className="space-y-1.5">
                                <Label htmlFor="bk-notes">{t('form.notes')}</Label>
                                <Textarea id="bk-notes" {...register('notes')} placeholder="Any special requirements..." />
                            </div>
                            <Button type="submit" variant="gradient" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                                {isSubmitting
                                    ? <><Loader2 className="w-4 h-4 animate-spin" /> {t('form.submitting')}</>
                                    : <><CheckCircle2 className="w-4 h-4" /> {t('form.submit')}</>}
                            </Button>
                        </form>
                    </div>
                </motion.div>

                {/* ── My Bookings ── */}
                <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                    <div className="glass-card rounded-3xl p-8">
                        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2 text-foreground">
                            <Search className="w-6 h-6 text-blue-600" /> {t('myBookings.title')}
                        </h2>
                        <p className="text-muted-foreground text-sm mb-6">{t('myBookings.subtitle')}</p>
                        <form onSubmit={handleLookup} className="flex gap-2 mb-6">
                            <div className="relative flex-1">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input type="email" value={lookupEmail} onChange={(e) => setLookupEmail(e.target.value)}
                                    placeholder="your@email.com" className="pl-10" required />
                            </div>
                            <Button type="submit" variant="gradient" disabled={lookupLoading}>
                                {lookupLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                            </Button>
                        </form>

                        {lookupDone && (
                            myBookings.length === 0 ? (
                                <div className="text-center py-10 text-muted-foreground">
                                    <div className="text-4xl mb-3">📭</div>
                                    <p>{t('myBookings.noBookings')}</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {myBookings.map((b) => (
                                        <div key={b._id} className="rounded-2xl border border-border p-4 space-y-2 hover:border-blue-500/30 transition-colors">
                                            <div className="flex justify-between items-start gap-2">
                                                <h3 className="font-semibold text-sm text-foreground line-clamp-1">{b.tripTitle}</h3>
                                                <Badge variant={STATUS_VARIANT[b.status] || 'default'} className="capitalize shrink-0">
                                                    {t(`status.${b.status}` as any)}
                                                </Badge>
                                            </div>
                                            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {b.travelers} travelers</span>
                                                <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3" /> {formatDate(b.travelDate)}</span>
                                                <span className="font-semibold text-blue-600">{formatPrice(b.totalPrice)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default function BookingsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin" />
            </div>
        }>
            <BookingsContent />
        </Suspense>
    );
}
