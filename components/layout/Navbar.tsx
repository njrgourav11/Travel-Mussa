'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { Link, usePathname } from '@/i18n/navigation';
import { useParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Globe, Menu, X, Sun, Moon, Plane } from 'lucide-react';

const LOCALE_LABELS: Record<string, string> = {
    en: 'EN', hi: 'हि', od: 'ଓ',
};
const LOCALE_FULL: Record<string, string> = {
    en: 'English', hi: 'हिन्दी', od: 'ଓଡ଼ିଆ',
};

export default function Navbar() {
    const t = useTranslations('nav');
    const { theme, setTheme } = useTheme();
    const pathname = usePathname();
    const params = useParams();
    const currentLocale = (params?.locale as string) || 'en';

    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const onScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const links = [
        { href: '/' as const, label: t('home') },
        { href: '/trips' as const, label: t('trips') },
        { href: '/destinations' as const, label: t('destinations') },
        { href: '/bookings' as const, label: t('bookings') },
        { href: '/about' as const, label: t('about') },
        { href: '/contact' as const, label: t('contact') },
    ];

    const isActive = (href: string) =>
        href === '/' ? pathname === '/' : pathname.startsWith(href);

    return (
        <>
            <header
                className={cn(
                    'fixed inset-x-0 top-0 z-50 transition-all duration-300',
                    scrolled
                        ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
                        : 'bg-transparent'
                )}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-6">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 shrink-0 group mr-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md shadow-blue-500/30 group-hover:scale-110 transition-transform">
                            <Plane className="w-4 h-4 text-white -rotate-12" />
                        </div>
                        <span className="text-lg font-black tracking-tight text-foreground">
                            Mussa<span className="text-blue-600">Travel</span>
                        </span>
                    </Link>

                    {/* Desktop nav links — centred */}
                    <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
                        {links.map(({ href, label }) => (
                            <Link
                                key={href}
                                href={href}
                                className={cn(
                                    'relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                                    isActive(href)
                                        ? 'text-blue-600 dark:text-blue-400'
                                        : 'text-muted-foreground hover:text-foreground'
                                )}
                            >
                                {label}
                                {isActive(href) && (
                                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-600 dark:bg-blue-400" />
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Right controls */}
                    <div className="flex items-center gap-1 ml-auto shrink-0">

                        {/* Language switcher */}
                        <div className="relative">
                            <button
                                onClick={() => setLangOpen(!langOpen)}
                                className="flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                aria-label="Language"
                            >
                                <Globe className="w-4 h-4" />
                                <span className="hidden sm:inline">{LOCALE_LABELS[currentLocale]}</span>
                            </button>

                            {langOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setLangOpen(false)} />
                                    <div className="absolute right-0 top-full mt-2 w-36 bg-background border border-border rounded-xl shadow-xl overflow-hidden z-20">
                                        {Object.entries(LOCALE_FULL).map(([loc, name]) => (
                                            <a
                                                key={loc}
                                                href={`/${loc}${pathname}`}
                                                onClick={() => setLangOpen(false)}
                                                className={cn(
                                                    'block px-4 py-2.5 text-sm transition-colors hover:bg-muted',
                                                    loc === currentLocale
                                                        ? 'text-blue-600 font-semibold bg-blue-50 dark:bg-blue-950/30'
                                                        : 'text-foreground'
                                                )}
                                            >
                                                {name}
                                            </a>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Theme toggle */}
                        {mounted && (
                            <button
                                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                aria-label="Toggle theme"
                            >
                                {theme === 'dark'
                                    ? <Sun className="w-4 h-4 text-amber-400" />
                                    : <Moon className="w-4 h-4" />}
                            </button>
                        )}

                        {/* Book CTA */}
                        <Link href="/bookings" className="hidden sm:block ml-1">
                            <Button variant="gradient" size="sm" className="rounded-lg">
                                {t('bookNow')}
                            </Button>
                        </Link>

                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors ml-1"
                            aria-label="Menu"
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile drawer */}
            {mobileOpen && (
                <div className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background/98 backdrop-blur-md shadow-lg lg:hidden">
                    <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
                        {links.map(({ href, label }) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    'block px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                                    isActive(href)
                                        ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400'
                                        : 'text-foreground hover:bg-muted'
                                )}
                            >
                                {label}
                            </Link>
                        ))}
                        <Link href="/bookings" onClick={() => setMobileOpen(false)} className="block pt-2">
                            <Button variant="gradient" className="w-full">{t('bookNow')}</Button>
                        </Link>
                    </nav>
                </div>
            )}
        </>
    );
}
