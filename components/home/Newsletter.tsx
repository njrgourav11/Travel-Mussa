'use client';

import { useState, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
    const t = useTranslations('newsletter');
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) { setSubmitted(true); setEmail(''); }
    };

    return (
        <section ref={ref} className="relative section overflow-hidden">
            {/* Parallax background */}
            <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
                <div className="absolute inset-0 hero-gradient opacity-90" />
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-float delay-300" />
            </motion.div>

            <div className="relative z-10 section-inner text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
                        <Mail className="w-4 h-4 text-cyan-400" />
                        {t('badge')}
                    </span>

                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{t('title')}</h2>
                    <p className="text-white/70 text-lg mb-10">{t('subtitle')}</p>

                    {submitted ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center gap-3 text-white"
                        >
                            <CheckCircle2 className="w-16 h-16 text-emerald-400" />
                            <p className="text-xl font-semibold">You're subscribed!</p>
                            <p className="text-white/60">We'll send you the best travel deals soon.</p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
                            <Input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={t('placeholder')}
                                className="flex-1 glass border-white/20 text-white placeholder:text-white/50 h-12 focus-visible:ring-cyan-400"
                            />
                            <Button type="submit" variant="gradient" size="lg" className="gap-2 shrink-0">
                                <Send className="w-4 h-4" />
                                {t('button')}
                            </Button>
                        </form>
                    )}

                    <p className="text-white/40 text-xs mt-4">{t('privacy')}</p>
                </motion.div>
            </div>
        </section>
    );
}
