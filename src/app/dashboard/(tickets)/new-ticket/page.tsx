// app/dashboard/tickets/new/page.tsx
'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    ArrowLeft,
    PlusCircle,
    AlertCircle,
    Loader2,
    FileText,
    MapPin,
    Phone,
    AlertTriangle,
    Clock,
    Zap
} from 'lucide-react';
import { createTicketSchema } from '../../../../../lib/zod/ticket';

export default function TicketFormPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        customerAddress: '',
        customerZip: '',
        customerPhone: '',
        customerNotes: '',
        priority: 'MEDIUM' as 'LOW' | 'MEDIUM' | 'HIGH',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const priorities = [
        { value: 'LOW', icon: <Clock className="w-5 h-5" />, label: 'Low', desc: 'Standard repair time (5-7 days)', color: 'bg-green-500' },
        { value: 'MEDIUM', icon: <AlertTriangle className="w-5 h-5" />, label: 'Medium', desc: 'Priority repair (2-3 days)', color: 'bg-yellow-500' },
        { value: 'HIGH', icon: <Zap className="w-5 h-5" />, label: 'High', desc: 'Emergency repair (24 hours)', color: 'bg-red-500' },
    ];

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setErrors({});
        setMessage('');
        setIsSubmitting(true);

        const normalizedData = {
            ...formData,
            customerNotes: formData.customerNotes || undefined,
        };

        const parsed = createTicketSchema.safeParse(normalizedData);

        if (!parsed.success) {
            const fieldErrors: Record<string, string> = {};
            parsed.error.issues.forEach((issue) => {
                const field = issue.path[0] as string;
                fieldErrors[field] = issue.message;
            });
            setErrors(fieldErrors);
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await fetch('/api/tickets', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(parsed.data), // ✅ FIXED
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to create ticket');
            }

            setMessage('Ticket created successfully!');
            setTimeout(() => router.push('/dashboard/tickets'), 1500);
        } catch (err: any) {
            setMessage(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <Link
                    href="/dashboard/tickets"
                    className="inline-flex items-center text-violet-400 hover:text-violet-300 mb-6"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Back to Tickets
                </Link>

                <div className="flex items-center mb-6">
                    <div className="bg-violet-600 p-3 rounded-lg mr-4">
                        <PlusCircle className="w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold">Create New Repair Ticket</h1>
                        <p className="text-gray-400">Fill out the form below to submit a repair request</p>
                    </div>
                </div>
            </div>

            {/* Main Form */}
            <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700 p-6 md:p-8">
                {message && (
                    <div className={`mb-6 p-4 rounded-lg ${message.includes('success')
                        ? 'bg-green-900/30 border border-green-700'
                        : 'bg-red-900/30 border border-red-700'
                        }`}>
                        <div className="flex items-center">
                            {message.includes('success') ? (
                                <AlertCircle className="w-5 h-5 text-green-400 mr-2" />
                            ) : (
                                <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
                            )}
                            <p className={message.includes('success') ? 'text-green-300' : 'text-red-300'}>
                                {message}
                            </p>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium mb-2 flex items-center">
                            <FileText className="w-4 h-4 mr-2 text-gray-400" />
                            Title *
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Brief description of the issue"
                            className={`w-full px-4 py-3 bg-gray-800 border ${errors.title ? 'border-red-500' : 'border-gray-700'
                                } rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all`}
                        />
                        {errors.title && (
                            <p className="mt-2 text-sm text-red-400">{errors.title}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Description *</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Please provide detailed information about the issue..."
                            className={`w-full px-4 py-3 bg-gray-800 border ${errors.description ? 'border-red-500' : 'border-gray-700'
                                } rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all resize-none`}
                        />
                        {errors.description && (
                            <p className="mt-2 text-sm text-red-400">{errors.description}</p>
                        )}
                    </div>

                    {/* Priority */}
                    <div>
                        <label className="block text-sm font-medium mb-3">Priority Level *</label>
                        <div className="grid grid-cols-3 gap-3">
                            {priorities.map((priority) => (
                                <label
                                    key={priority.value}
                                    className={`flex flex-col items-center p-4 border rounded-lg cursor-pointer transition-all ${formData.priority === priority.value
                                        ? 'border-violet-500 bg-violet-900/20'
                                        : 'border-gray-700 hover:border-violet-500 hover:bg-gray-800/50'
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="priority"
                                        value={priority.value}
                                        checked={formData.priority === priority.value}
                                        onChange={handleChange}
                                        className="sr-only"
                                    />
                                    <div className={`w-10 h-10 rounded-full ${priority.color} bg-opacity-20 flex items-center justify-center mb-2`}>
                                        {priority.icon}
                                    </div>
                                    <span className="font-medium">{priority.label}</span>
                                    <span className="text-xs text-gray-400 mt-1 text-center">
                                        {priority.desc}
                                    </span>
                                </label>
                            ))}
                        </div>
                        {errors.priority && (
                            <p className="mt-2 text-sm text-red-400">{errors.priority}</p>
                        )}
                    </div>

                    {/* Contact Information */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium mb-2 flex items-center">
                                <Phone className="w-4 h-4 mr-2 text-gray-400" />
                                Phone Number *
                            </label>
                            <input
                                type="tel"
                                name="customerPhone"
                                value={formData.customerPhone}
                                onChange={handleChange}
                                placeholder="Your contact phone number"
                                className={`w-full px-4 py-3 bg-gray-800 border ${errors.customerPhone ? 'border-red-500' : 'border-gray-700'
                                    } rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all`}
                            />
                            {errors.customerPhone && (
                                <p className="mt-2 text-sm text-red-400">{errors.customerPhone}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">ZIP Code *</label>
                            <input
                                type="text"
                                name="customerZip"
                                value={formData.customerZip}
                                onChange={handleChange}
                                placeholder="12345"
                                className={`w-full px-4 py-3 bg-gray-800 border ${errors.customerZip ? 'border-red-500' : 'border-gray-700'
                                    } rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all`}
                            />
                            {errors.customerZip && (
                                <p className="mt-2 text-sm text-red-400">{errors.customerZip}</p>
                            )}
                        </div>
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block text-sm font-medium mb-2 flex items-center">
                            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                            Address *
                        </label>
                        <input
                            type="text"
                            name="customerAddress"
                            value={formData.customerAddress}
                            onChange={handleChange}
                            placeholder="Street address for pickup/delivery"
                            className={`w-full px-4 py-3 bg-gray-800 border ${errors.customerAddress ? 'border-red-500' : 'border-gray-700'
                                } rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all`}
                        />
                        {errors.customerAddress && (
                            <p className="mt-2 text-sm text-red-400">{errors.customerAddress}</p>
                        )}
                    </div>

                    {/* Additional Notes */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Additional Notes (Optional)</label>
                        <textarea
                            name="customerNotes"
                            value={formData.customerNotes}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Any additional information that might help our technicians..."
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all resize-none"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6 border-t border-gray-700">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 rounded-lg font-semibold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    Creating Ticket...
                                </>
                            ) : (
                                <>
                                    <PlusCircle className="w-5 h-5 mr-2" />
                                    Create Repair Ticket
                                </>
                            )}
                        </button>
                        <p className="text-center text-gray-400 text-sm mt-3">
                            Our team will contact you within 24 hours with a quote.
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}