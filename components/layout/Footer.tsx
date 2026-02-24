'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Plane, Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube, Heart } from 'lucide-react';

export default function Footer() {
    const t = useTranslations('footer');
    const tNav = useTranslations('nav');

    const quickLinks = [
        { href: '/', label: tNav('home') },
        { href: '/trips', label: tNav('trips') },
        { href: '/destinations', label: tNav('destinations') },
        { href: '/bookings', label: tNav('bookings') },
        { href: '/about', label: tNav('about') },
        { href: '/contact', label: tNav('contact') },
    ];

    const supportLinks = [
        { href: '#', label: t('helpCenter') },
        { href: '#', label: t('privacy') },
        { href: '#', label: t('terms') },
        { href: '#', label: t('cancellation') },
    ];

    return (
        <footer className="bg-slate-900 text-slate-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                                <Plane className="w-5 h-5 text-white -rotate-12" />
                            </div>
                            <span className="text-xl font-bold text-white">
                                Mussa<span className="text-cyan-400">Travel</span>
                            </span>
                        </Link>
                        <p className="text-sm text-slate-400 leading-relaxed mb-6">
                            {t('tagline')}
                        </p>
                        <div className="flex gap-3">
                            {[
                                { icon: Instagram, name: 'instagram', href: '#' },
                                { icon: Twitter, name: 'twitter', href: '#' },
                                { icon: Facebook, name: 'facebook', href: '#' },
                                { icon: Youtube, name: 'youtube', href: '#' },
                            ].map(({ icon: Icon, name, href }) => (
                                <a
                                    key={name}
                                    href={href}
                                    className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">{t('quickLinks')}</h3>
                        <ul className="space-y-2.5">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-slate-400 hover:text-cyan-400 transition-colors duration-200 flex items-center gap-1.5 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-cyan-500 group-hover:w-2 transition-all" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">{t('support')}</h3>
                        <ul className="space-y-2.5">
                            {supportLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-slate-400 hover:text-cyan-400 transition-colors duration-200 flex items-center gap-1.5 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-cyan-500 group-hover:w-2 transition-all" />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Contact</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-sm text-slate-400">
                                <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                                <span>123 Travel Street, Bhubaneswar, Odisha 751001</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-400">
                                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                                <a href="tel:+919876543210" className="hover:text-cyan-400 transition-colors">+91 98765 43210</a>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-400">
                                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                                <a href="mailto:hello@mussatravel.com" className="hover:text-cyan-400 transition-colors">hello@mussatravel.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-800 pt-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-slate-500">
                            © {new Date().getFullYear()} MussaTravel. {t('rights')}
                        </p>
                        <p className="text-sm text-slate-500 flex items-center gap-1">
                            {t('madeWith')} <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> in Odisha
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
