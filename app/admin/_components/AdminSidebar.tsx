'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard, Map, CalendarCheck, Database,
    ExternalLink, Plane, X
} from 'lucide-react';
import { useState } from 'react';

const NAV = [
    { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/admin/trips', icon: Map, label: 'Trips' },
    { href: '/admin/bookings', icon: CalendarCheck, label: 'Bookings' },
    { href: '/admin/seed', icon: Database, label: 'Seed DB' },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) =>
        href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-2.5 px-5 py-5 border-b border-gray-200">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md shadow-blue-500/30">
                    <Plane className="w-4 h-4 text-white -rotate-12" />
                </div>
                <div>
                    <div className="text-sm font-black text-gray-900">MussaTravel</div>
                    <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Admin</div>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-3 space-y-0.5">
                {NAV.map(({ href, icon: Icon, label }) => (
                    <Link
                        key={href}
                        href={href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive(href)
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                    >
                        <Icon className="w-4 h-4 shrink-0" />
                        {label}
                    </Link>
                ))}
            </nav>

            {/* Footer */}
            <div className="p-3 border-t border-gray-200">
                <a
                    href="/"
                    target="_blank"
                    rel="noopener"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                >
                    <ExternalLink className="w-4 h-4" />
                    View Site
                </a>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop sidebar */}
            <aside className="hidden lg:flex flex-col fixed inset-y-0 left-0 w-60 bg-white border-r border-gray-200 shadow-sm z-30">
                <SidebarContent />
            </aside>

            {/* Mobile top bar */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-30">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                        <Plane className="w-3.5 h-3.5 text-white -rotate-12" />
                    </div>
                    <span className="font-bold text-gray-900 text-sm">Admin</span>
                </div>
                <button onClick={() => setOpen(true)} className="p-1">
                    <LayoutDashboard className="w-5 h-5 text-gray-600" />
                </button>
            </div>

            {/* Mobile drawer */}
            {open && (
                <div className="lg:hidden fixed inset-0 z-40 flex">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
                    <aside className="relative bg-white w-60 h-full shadow-xl">
                        <button onClick={() => setOpen(false)} className="absolute top-3 right-3 p-1 text-gray-400 hover:text-gray-700">
                            <X className="w-5 h-5" />
                        </button>
                        <SidebarContent />
                    </aside>
                </div>
            )}
        </>
    );
}
