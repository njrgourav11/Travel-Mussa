'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send, Loader2, User } from 'lucide-react';

const schema = z.object({
    name: z.string().min(2, 'Name is too short'),
    email: z.string().email('Invalid email'),
    subject: z.string().min(4, 'Subject too short'),
    message: z.string().min(10, 'Message too short'),
});

type FormData = z.infer<typeof schema>;

const CONTACT_INFO = [
    { icon: MapPin, label: 'Address', value: '123 Travel Street, Bhubaneswar, Odisha 751001' },
    { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
    { icon: Mail, label: 'Email', value: 'hello@mussatravel.com' },
    { icon: Clock, label: 'Working Hours', value: 'Mon–Sat: 9 AM – 7 PM IST' },
];

export default function ContactPage() {
    const t = useTranslations('contact');
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
        useForm<FormData>({ resolver: zodResolver(schema) });

    const onSubmit = async (data: FormData) => {
        await new Promise((r) => setTimeout(r, 1000));
        toast.success(t('success'));
        reset();
    };

    return (
        <div className="min-h-screen pt-24 pb-16">
            {/* Hero */}
            <div className="hero-gradient text-white py-20 px-4 mb-12 relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-10 right-20 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-float" />
                </div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
                        {t('badge')}
                    </motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black mb-4">{t('title')}</motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                        className="text-white/70 text-lg">{t('subtitle')}</motion.p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10">
                {/* Contact form */}
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    <div className="glass-card rounded-3xl p-8">
                        <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            <div className="space-y-1.5">
                                <Label htmlFor="name">{t('form.name')} *</Label>
                                <div className="relative">
                                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input id="name" {...register('name')} placeholder="Your name" className="pl-10" />
                                </div>
                                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="email">{t('form.email')} *</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input id="email" type="email" {...register('email')} placeholder="you@example.com" className="pl-10" />
                                </div>
                                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="subject">{t('form.subject')} *</Label>
                                <Input id="subject" {...register('subject')} placeholder="How can we help?" />
                                {errors.subject && <p className="text-xs text-destructive">{errors.subject.message}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="message">{t('form.message')} *</Label>
                                <Textarea id="message" {...register('message')} placeholder="Tell us more..." className="min-h-32" />
                                {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                            </div>
                            <Button type="submit" variant="gradient" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                                {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> {t('form.submit')}</>}
                            </Button>
                        </form>
                    </div>
                </motion.div>

                {/* Contact info + map placeholder */}
                <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-6">
                    <div className="glass-card rounded-3xl p-8">
                        <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                        <div className="space-y-5">
                            {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
                                <div key={label} className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                        <Icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-0.5">{label}</div>
                                        <div className="text-foreground font-medium">{value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Map placeholder */}
                    <div className="glass-card rounded-3xl overflow-hidden h-48 relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center">
                            <div className="text-center">
                                <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
                                <p className="text-muted-foreground text-sm">Bhubaneswar, Odisha, India</p>
                                <a
                                    href="https://maps.google.com/?q=Bhubaneswar,Odisha"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary text-sm font-medium hover:underline"
                                >
                                    Open in Google Maps →
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
