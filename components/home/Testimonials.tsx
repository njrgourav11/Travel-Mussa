'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
    { name: 'Priya Sharma', location: 'Delhi, India', avatar: '👩', rating: 5, text: 'The Golden Triangle tour was absolutely magical! Every detail was perfectly arranged – from our hotel to the Taj Mahal sunrise visit. MussaTravel made my dream vacation a reality.' },
    { name: 'Arjun Nair', location: 'Kochi, India', avatar: '👨', rating: 5, text: 'Kerala backwaters on a houseboat was breathtaking. The guide was knowledgeable and the food was incredible. 10/10 would book again!' },
    { name: 'Sita Patra', location: 'Bhubaneswar, Odisha', avatar: '👩🏽', rating: 5, text: 'ଆମ ଭ୍ରମଣ ଅଭିଜ୍ଞତା ଅତ୍ୟନ୍ତ ସୁନ୍ଦର ଥିଲା। Mussa Travel ଆମ ପ୍ରତ୍ୟାଶା ଠାରୁ ଅଧିକ ଭଲ ସେବା ଦେଲା।' },
    { name: 'Rahul Singh', location: 'Mumbai, India', avatar: '🧑', rating: 5, text: 'The Kedarkantha trek was the most challenging and rewarding experience of my life. Our guide ensured we were always safe while pushing us to reach the summit!' },
    { name: 'Anita Gupta', location: 'Jaipur, India', avatar: '👩🏻', rating: 5, text: 'बाली की यात्रा अविश्वसनीय थी। मंदिर से समुद्र तट तक, सब कुछ परफेक्ट था। हमारा गाइड बहुत जानकार और मित्रवत था।' },
    { name: 'David Chen', location: 'Singapore', avatar: '👨🏻', rating: 5, text: 'The Andaman Island package exceeded all expectations. Crystal clear waters, perfect coral reefs, and an impeccable service. Worth every penny!' },
];

export default function Testimonials() {
    const t = useTranslations('testimonials');

    return (
        <section className="section bg-muted/30 dark:bg-slate-900/40 overflow-hidden">
            <div className="section-inner">
                <div className="section-header">
                    <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="badge-pill mb-3 inline-block">
                        {t('badge')}
                    </motion.span>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="section-title">
                        {t('title')}
                    </motion.h2>
                    <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="section-subtitle">
                        {t('subtitle')}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ delay: i * 0.07 }}
                            className="glass-card rounded-2xl p-6 flex flex-col gap-4 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative"
                        >
                            <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />

                            {/* Stars */}
                            <div className="flex gap-0.5">
                                {Array.from({ length: item.rating }).map((_, si) => (
                                    <Star key={si} className="w-4 h-4 text-amber-400 fill-amber-400" />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                                &ldquo;{item.text}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-2 border-t border-border">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xl">
                                    {item.avatar}
                                </div>
                                <div>
                                    <div className="font-semibold text-sm text-foreground">{item.name}</div>
                                    <div className="text-xs text-muted-foreground">{item.location}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
