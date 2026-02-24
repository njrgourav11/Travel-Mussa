'use client';

import { useState } from 'react';
import { Database, Loader2, CheckCircle, AlertTriangle } from 'lucide-react';

export default function SeedPage() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
    const [result, setResult] = useState<any>(null);

    const handleSeed = async () => {
        if (!confirm('This will clear existing data and insert fresh demo data. Continue?')) return;
        setStatus('loading');
        try {
            const res = await fetch('/api/seed');
            const data = await res.json();
            if (data.success) { setStatus('done'); setResult(data); }
            else { setStatus('error'); setResult(data); }
        } catch (e) {
            setStatus('error');
            setResult({ error: 'Network error. Is the dev server running?' });
        }
    };

    return (
        <div className="max-w-xl mx-auto">
            <h1 className="text-2xl font-black text-gray-900 mb-2">Seed Database</h1>
            <p className="text-sm text-gray-500 mb-8">
                Populate the database with demo trips, destinations, and bookings so the site looks complete.
            </p>

            <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
                <div className={`inline-flex w-16 h-16 rounded-2xl items-center justify-center mb-5 ${status === 'done' ? 'bg-emerald-100' :
                        status === 'error' ? 'bg-red-100' : 'bg-blue-100'
                    }`}>
                    {status === 'done' ? <CheckCircle className="w-8 h-8 text-emerald-600" /> :
                        status === 'error' ? <AlertTriangle className="w-8 h-8 text-red-600" /> :
                            <Database className="w-8 h-8 text-blue-600" />}
                </div>

                {status === 'idle' && (
                    <>
                        <h2 className="font-bold text-gray-900 text-lg mb-2">Ready to seed</h2>
                        <p className="text-sm text-gray-500 mb-6">
                            Inserts <strong>10 trips</strong>, <strong>6 destinations</strong>, and <strong>5 sample bookings</strong>.
                            Existing data will be cleared first.
                        </p>
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-6 text-left">
                            <p className="text-xs text-amber-700 font-medium">⚠️ Make sure <code className="bg-amber-100 px-1 rounded">MONGODB_URI</code> is set in your <code className="bg-amber-100 px-1 rounded">.env.local</code> file.</p>
                        </div>
                        <button onClick={handleSeed}
                            className="px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20">
                            Seed Now
                        </button>
                    </>
                )}

                {status === 'loading' && (
                    <>
                        <h2 className="font-bold text-gray-900 text-lg mb-2">Seeding…</h2>
                        <p className="text-sm text-gray-500">Connecting to MongoDB and inserting data.</p>
                        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mt-6" />
                    </>
                )}

                {status === 'done' && (
                    <>
                        <h2 className="font-bold text-emerald-700 text-lg mb-2">Database seeded! 🎉</h2>
                        <p className="text-sm text-gray-500 mb-4">
                            All demo data has been inserted successfully.
                        </p>
                        {result && (
                            <div className="bg-gray-50 rounded-xl p-4 text-left text-xs font-mono text-gray-600 mb-5 max-h-40 overflow-y-auto">
                                <pre>{JSON.stringify(result, null, 2)}</pre>
                            </div>
                        )}
                        <div className="flex justify-center gap-3">
                            <a href="/admin/trips" className="px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                                View Trips
                            </a>
                            <button onClick={() => { setStatus('idle'); setResult(null); }}
                                className="px-5 py-2 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors">
                                Seed Again
                            </button>
                        </div>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <h2 className="font-bold text-red-700 text-lg mb-2">Seeding failed</h2>
                        {result?.error && (
                            <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-5 text-left text-xs text-red-700 font-mono">
                                {result.error}
                            </div>
                        )}
                        <button onClick={() => { setStatus('idle'); setResult(null); }}
                            className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                            Try Again
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
