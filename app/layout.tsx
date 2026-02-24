import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "MussaTravel – Discover the World's Best Destinations",
  description:
    'Explore India & beyond with MussaTravel. Book handcrafted tours, treks, beach escapes, and cultural experiences. Available in English, Hindi, and Odia.',
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params?: Promise<{ locale?: string }>;
}) {
  const locale = (await params?.then?.((p) => p?.locale)) ?? 'en';

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${outfit.className} antialiased min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
