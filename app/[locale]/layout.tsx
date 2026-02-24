import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Toaster } from 'sonner';

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    if (!routing.locales.includes(locale as 'en' | 'hi' | 'od')) {
        notFound();
    }

    const messages = await getMessages();

    return (
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <NextIntlClientProvider messages={messages}>
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
                <Toaster position="top-right" richColors closeButton />
            </NextIntlClientProvider>
        </ThemeProvider>
    );
}
