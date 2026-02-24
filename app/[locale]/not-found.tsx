'use client';

import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Home, Plane, Search } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
            {/* Animated plane */}
            <motion.div
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 100 }}
                className="relative mb-8"
            >
                <div className="text-8xl animate-float">✈️</div>
                <div className="absolute -inset-8 bg-blue-500/10 rounded-full blur-2xl animate-pulse" />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <span className="text-8xl font-black gradient-text block mb-4">404</span>
                <h1 className="text-3xl font-bold text-foreground mb-3">Page Not Found</h1>
                <p className="text-muted-foreground text-lg max-w-md mb-10">
                    Looks like you've ventured off the map! The page you're looking for doesn't exist.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <Link href="/">
                        <Button variant="gradient" size="lg" className="gap-2">
                            <Home className="w-5 h-5" /> Back to Home
                        </Button>
                    </Link>
                    <Link href="/trips">
                        <Button variant="outline" size="lg" className="gap-2">
                            <Search className="w-5 h-5" /> Explore Trips
                        </Button>
                    </Link>
                </div>
            </motion.div>

            {/* Background decoration */}
            <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
            </div>
        </div>
    );
}
