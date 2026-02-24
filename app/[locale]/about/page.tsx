'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Target, Eye, Heart, Globe2 } from 'lucide-react';

const TEAM = [
    { name: 'Rajesh Patra', role: 'Founder & CEO', emoji: '👨‍💼', bio: 'With 20 years of global travel expertise, Rajesh founded MussaTravel to share the world\'s beauty.' },
    { name: 'Priya Mehra', role: 'Head of Tours', emoji: '👩‍🌏', bio: 'Priya curates extraordinary itineraries from 50+ personal travel experiences across 30 countries.' },
    { name: 'Arjun Das', role: 'Lead Adventure Guide', emoji: '🧗', bio: 'Certified mountaineer and trek leader with over 200 successful Himalayan expeditions.' },
    { name: 'Sunita Rao', role: 'Customer Experience', emoji: '👩‍💻', bio: '24/7 support lead ensuring every traveler gets five-star service from booking to return.' },
];

const VALUES = [
    { icon: Heart, label: 'Passion', desc: 'We are travelers first — our recommendations come from the heart.' },
    { icon: Globe2, label: 'Sustainability', desc: 'We partner with eco-conscious lodges and support local communities.' },
    { icon: Target, label: 'Excellence', desc: 'No detail too small. We obsess over every element of your trip.' },
    { icon: Eye, label: 'Transparency', desc: 'Clear pricing, honest recommendations, zero hidden fees.' },
];

export default function AboutPage() {
    const t = useTranslations('about');

    return (
        <div className="min-h-screen pt-24 pb-16">
            {/* Hero */}
            <div className="hero-gradient text-white py-24 px-4 mb-16 relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-float" />
                    <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-float delay-300" />
                </div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
                        {t('badge')}
                    </motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black mb-6 text-white">
                        {t('title')}
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="text-white/70 text-lg leading-relaxed">
                        {t('subtitle')}
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 space-y-20">
                {/* Mission & Vision */}
                <div className="grid md:grid-cols-2 gap-8">
                    {[
                        { icon: Target, key: 'mission', gradient: 'from-blue-500 to-cyan-500' },
                        { icon: Eye, key: 'vision', gradient: 'from-amber-500 to-orange-500' },
                    ].map(({ icon: Icon, key, gradient }, i) => (
                        <motion.div key={key}
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                            className="glass-card rounded-3xl p-8"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5`}>
                                <Icon className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{t(`${key}.title` as any)}</h3>
                            <p className="text-muted-foreground leading-relaxed">{t(`${key}.desc` as any)}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Values */}
                <div>
                    <div className="section-header">
                        <h2 className="section-title">Our Values</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {VALUES.map((v, i) => (
                            <motion.div
                                key={v.label}
                                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                                className="glass-card rounded-3xl p-6 text-center group hover:-translate-y-2 transition-transform duration-300"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                    <v.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="font-bold mb-2">{v.label}</h3>
                                <p className="text-sm text-muted-foreground">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Team */}
                <div>
                    <div className="section-header">
                        <h2 className="section-title">{t('team.title')}</h2>
                        <p className="section-subtitle">{t('team.subtitle')}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {TEAM.map((member, i) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                                className="glass-card rounded-3xl p-6 text-center group hover:-translate-y-2 transition-transform duration-300"
                            >
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center text-4xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                                    {member.emoji}
                                </div>
                                <h3 className="font-bold mb-0.5">{member.name}</h3>
                                <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                                <p className="text-muted-foreground text-xs leading-relaxed">{member.bio}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
