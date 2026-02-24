'use client';

import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Tag, Headphones, Sparkles, Award, Globe2 } from 'lucide-react';

const ICONS = [Shield, Tag, Headphones, Sparkles];

export default function WhyUs() {
    const t = useTranslations('whyUs');
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

    const featureKeys = ['guide', 'price', 'support', 'custom'] as const;
    const stats = [
        { value: '15+', key: 'years' },
        { value: '10K+', key: 'travelers' },
        { value: '50+', key: 'destinations' },
        { value: '4.9', key: 'rating' },
    ];

    return (
        <section ref={ref} className="section relative overflow-hidden">
            {/* Parallax background orb */}
            <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
            </motion.div>

            <div className="section-inner relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Stats */}
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className="badge-pill mb-4 inline-block"
                        >
                            {t('badge')}
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                            className="section-title text-left mb-4"
                        >
                            {t('title')}
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
                            className="text-muted-foreground text-lg mb-10"
                        >
                            {t('subtitle')}
                        </motion.p>

                        {/* Stats grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map(({ value, key }, i) => (
                                <motion.div
                                    key={key}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + i * 0.08 }}
                                    className="glass-card rounded-2xl p-6 text-center group hover:-translate-y-1 transition-transform duration-300"
                                >
                                    <div className="text-4xl font-black gradient-text mb-1">{value}</div>
                                    <div className="text-sm text-muted-foreground">{t(`stats.${key}`)}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Feature cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {featureKeys.map((key, i) => {
                            const Icon = ICONS[i];
                            return (
                                <motion.div
                                    key={key}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                    className="glass-card rounded-2xl p-6 group hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                        <Icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="font-bold text-foreground mb-2">{t(`features.${key}.title`)}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{t(`features.${key}.desc`)}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
