import type { Metadata } from 'next';
import AdminSidebar from './_components/AdminSidebar';

export const metadata: Metadata = {
    title: 'Admin — MussaTravel',
    robots: 'noindex',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className="bg-gray-50 text-gray-900 antialiased min-h-screen flex">
                <AdminSidebar />
                <div className="flex-1 flex flex-col min-h-screen lg:ml-60">
                    <main className="flex-1 p-6">{children}</main>
                </div>
            </body>
        </html>
    );
}
