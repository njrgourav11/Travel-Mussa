import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import TripForm from '../_components/TripForm';

export default function NewTripPage() {
    return (
        <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
                <Link href="/admin/trips" className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-black text-gray-900">New Trip</h1>
                    <p className="text-sm text-gray-500">Create a new trip listing</p>
                </div>
            </div>
            <TripForm />
        </div>
    );
}
