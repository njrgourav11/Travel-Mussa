'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Loader2 } from 'lucide-react';

interface ItineraryItem { day: number; title: string; description: string; }

export interface TripFormData {
    title: string; description: string; destination: string; country: string;
    price: number; duration: number; maxGroupSize: number;
    category: string; difficulty: string; featured: boolean;
    images: string[]; includes: string[]; excludes: string[];
    itinerary: ItineraryItem[];
}

const CATEGORIES = ['adventure', 'cultural', 'beach', 'mountain', 'wildlife', 'luxury'];
const DIFFICULTIES = ['easy', 'moderate', 'challenging'];

const DEFAULT: TripFormData = {
    title: '', description: '', destination: '', country: 'India',
    price: 5000, duration: 5, maxGroupSize: 15,
    category: 'adventure', difficulty: 'easy', featured: false,
    images: [''], includes: [''], excludes: [''],
    itinerary: [{ day: 1, title: '', description: '' }],
};

function ArrayField({ label, values, onChange, placeholder }: {
    label: string; values: string[]; onChange: (v: string[]) => void; placeholder?: string;
}) {
    const update = (i: number, val: string) => { const n = [...values]; n[i] = val; onChange(n); };
    const add = () => onChange([...values, '']);
    const remove = (i: number) => onChange(values.filter((_, idx) => idx !== i));
    return (
        <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">{label}</label>
            <div className="space-y-2">
                {values.map((v, i) => (
                    <div key={i} className="flex gap-2">
                        <input value={v} onChange={e => update(i, e.target.value)}
                            placeholder={placeholder}
                            className="flex-1 h-9 px-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        {values.length > 1 && (
                            <button type="button" onClick={() => remove(i)}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                ))}
                <button type="button" onClick={add}
                    className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Add
                </button>
            </div>
        </div>
    );
}

export default function TripForm({ initial, tripId }: { initial?: Partial<TripFormData>; tripId?: string }) {
    const router = useRouter();
    const [form, setForm] = useState<TripFormData>({ ...DEFAULT, ...initial });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const set = <K extends keyof TripFormData>(k: K, v: TripFormData[K]) =>
        setForm(prev => ({ ...prev, [k]: v }));

    const handleItinerary = (i: number, field: keyof ItineraryItem, value: string | number) => {
        const updated = form.itinerary.map((item, idx) => idx === i ? { ...item, [field]: value } : item);
        set('itinerary', updated);
    };
    const addDay = () => set('itinerary', [...form.itinerary, { day: form.itinerary.length + 1, title: '', description: '' }]);
    const removeDay = (i: number) => set('itinerary', form.itinerary.filter((_, idx) => idx !== i));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true); setError('');
        const cleanImages = form.images.filter(Boolean);
        const cleanIncludes = form.includes.filter(Boolean);
        const cleanExcludes = form.excludes.filter(Boolean);
        const body = { ...form, images: cleanImages, includes: cleanIncludes, excludes: cleanExcludes };
        try {
            const res = await fetch(tripId ? `/api/trips/${tripId}` : '/api/trips', {
                method: tripId ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (data.success) { router.push('/admin/trips'); router.refresh(); }
            else setError(data.error || 'Failed to save');
        } catch { setError('Network error'); }
        setSaving(false);
    };

    const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
        <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">{label}</label>
            {children}
        </div>
    );

    const inputCls = 'w-full h-10 px-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white';
    const selectCls = 'w-full h-10 px-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white';

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{error}</div>}

            {/* Basic Info */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
                <h2 className="font-bold text-gray-900">Basic Information</h2>
                <Field label="Title *">
                    <input required value={form.title} onChange={e => set('title', e.target.value)}
                        placeholder="Amazing Kerala Backwaters" className={inputCls} />
                </Field>
                <Field label="Description *">
                    <textarea required value={form.description} onChange={e => set('description', e.target.value)}
                        rows={4} placeholder="A detailed description of the trip..."
                        className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                    <Field label="Destination *">
                        <input required value={form.destination} onChange={e => set('destination', e.target.value)}
                            placeholder="Kerala" className={inputCls} />
                    </Field>
                    <Field label="Country *">
                        <input required value={form.country} onChange={e => set('country', e.target.value)}
                            placeholder="India" className={inputCls} />
                    </Field>
                </div>
            </section>

            {/* Details */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
                <h2 className="font-bold text-gray-900">Trip Details</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Field label="Price (₹) *">
                        <input required type="number" min={0} value={form.price} onChange={e => set('price', +e.target.value)} className={inputCls} />
                    </Field>
                    <Field label="Duration (days) *">
                        <input required type="number" min={1} value={form.duration} onChange={e => set('duration', +e.target.value)} className={inputCls} />
                    </Field>
                    <Field label="Max Group Size">
                        <input type="number" min={1} value={form.maxGroupSize} onChange={e => set('maxGroupSize', +e.target.value)} className={inputCls} />
                    </Field>
                    <Field label="Category">
                        <select value={form.category} onChange={e => set('category', e.target.value)} className={selectCls}>
                            {CATEGORIES.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                        </select>
                    </Field>
                    <Field label="Difficulty">
                        <select value={form.difficulty} onChange={e => set('difficulty', e.target.value)} className={selectCls}>
                            {DIFFICULTIES.map(d => <option key={d} value={d} className="capitalize">{d}</option>)}
                        </select>
                    </Field>
                    <Field label="Featured">
                        <select value={form.featured ? 'true' : 'false'} onChange={e => set('featured', e.target.value === 'true')} className={selectCls}>
                            <option value="false">No</option>
                            <option value="true">Yes</option>
                        </select>
                    </Field>
                </div>
            </section>

            {/* Images */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="font-bold text-gray-900 mb-4">Images (URLs)</h2>
                <ArrayField label="" values={form.images} onChange={v => set('images', v)} placeholder="https://images.unsplash.com/…" />
            </section>

            {/* Includes / Excludes */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="font-bold text-gray-900 mb-5">Includes & Excludes</h2>
                <div className="grid sm:grid-cols-2 gap-8">
                    <ArrayField label="✅ Includes" values={form.includes} onChange={v => set('includes', v)} placeholder="Hotel accommodation" />
                    <ArrayField label="❌ Excludes" values={form.excludes} onChange={v => set('excludes', v)} placeholder="International flights" />
                </div>
            </section>

            {/* Itinerary */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="font-bold text-gray-900 mb-5">Itinerary</h2>
                <div className="space-y-4">
                    {form.itinerary.map((item, i) => (
                        <div key={i} className="border border-gray-200 rounded-xl p-4 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-blue-600 uppercase">Day {item.day}</span>
                                {form.itinerary.length > 1 && (
                                    <button type="button" onClick={() => removeDay(i)} className="text-gray-400 hover:text-red-500">
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>
                            <input value={item.title} onChange={e => handleItinerary(i, 'title', e.target.value)}
                                placeholder="Day title  e.g. Arrival in Kochi" className={inputCls} />
                            <textarea value={item.description} onChange={e => handleItinerary(i, 'description', e.target.value)}
                                rows={2} placeholder="What happens this day..."
                                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                        </div>
                    ))}
                    <button type="button" onClick={addDay}
                        className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        <Plus className="w-4 h-4" /> Add Day
                    </button>
                </div>
            </section>

            {/* Submit */}
            <div className="flex gap-3">
                <button type="submit" disabled={saving}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60 shadow-md shadow-blue-500/20">
                    {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                    {saving ? 'Saving…' : tripId ? 'Save Changes' : 'Create Trip'}
                </button>
                <button type="button" onClick={() => router.back()}
                    className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
                    Cancel
                </button>
            </div>
        </form>
    );
}
