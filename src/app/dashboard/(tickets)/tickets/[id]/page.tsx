// app/dashboard/tickets/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    ArrowLeft,
    Ticket,
    Clock,
    CheckCircle,
    AlertCircle,
    Cpu,
    MapPin,
    Phone,
    FileText,
    Calendar,
    User,
    MessageSquare,
    Download,
    Printer,
    Share2,
    Loader2,
    Wrench,
    Shield,
    HardDrive,
    Smartphone,
    Monitor,
    Tablet,
    Edit,
    Trash2,
    ChevronRight,
    Tag,
    History,
    Mail,
    Settings,
    Bell
} from 'lucide-react';

type TicketDetail = {
    id: number;
    title: string;
    description: string;
    status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    customerAddress: string;
    customerZip: string;
    customerPhone: string;
    customerNotes: string;
    shopNotes: string;
    assignedTechnicianId?: string;
    createdAt: string;
    updatedAt: string;
};

export default function SingleTicketPage() {
    const params = useParams();
    const router = useRouter();
    const [ticket, setTicket] = useState<TicketDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const res = await fetch(`/api/tickets/${params.id}`);
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.error || 'Failed to fetch ticket');
                }

                setTicket(data.ticket);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchTicket();
        }
    }, [params.id]);

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this ticket? This action cannot be undone.')) {
            return;
        }

        setIsDeleting(true);
        try {
            const res = await fetch(`/api/tickets/${params.id}`, {
                method: 'DELETE',
            });

            if (!res.ok) {
                throw new Error('Failed to delete ticket');
            }

            router.push('/dashboard/tickets');
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsDeleting(false);
        }
    };

    const getStatusConfig = (status: string) => {
        switch (status) {
            case 'OPEN':
                return { icon: <Clock className="w-5 h-5" />, label: 'Open', color: 'text-blue-400', bgColor: 'bg-blue-900/20', borderColor: 'border-blue-700/50' };
            case 'IN_PROGRESS':
                return { icon: <Wrench className="w-5 h-5" />, label: 'In Progress', color: 'text-amber-400', bgColor: 'bg-amber-900/20', borderColor: 'border-amber-700/50' };
            case 'CLOSED':
                return { icon: <CheckCircle className="w-5 h-5" />, label: 'Closed', color: 'text-green-400', bgColor: 'bg-green-900/20', borderColor: 'border-green-700/50' };
            default:
                return { icon: <Ticket className="w-5 h-5" />, label: status, color: 'text-gray-400', bgColor: 'bg-gray-900/20', borderColor: 'border-gray-700/50' };
        }
    };

    const getPriorityConfig = (priority: string) => {
        switch (priority) {
            case 'HIGH':
                return { icon: <AlertCircle className="w-4 h-4" />, label: 'High', color: 'text-red-400', bgColor: 'bg-red-900/20', borderColor: 'border-red-700/50' };
            case 'MEDIUM':
                return { icon: <AlertCircle className="w-4 h-4" />, label: 'Medium', color: 'text-yellow-400', bgColor: 'bg-yellow-900/20', borderColor: 'border-yellow-700/50' };
            case 'LOW':
                return { icon: <Clock className="w-4 h-4" />, label: 'Low', color: 'text-green-400', bgColor: 'bg-green-900/20', borderColor: 'border-green-700/50' };
            default:
                return { icon: <Tag className="w-4 h-4" />, label: priority, color: 'text-gray-400', bgColor: 'bg-gray-900/20', borderColor: 'border-gray-700/50' };
        }
    };

    const getDeviceIcon = (title: string) => {
        const lowerTitle = title.toLowerCase();
        if (lowerTitle.includes('laptop') || lowerTitle.includes('macbook')) {
            return <Cpu className="w-6 h-6" />;
        } else if (lowerTitle.includes('phone') || lowerTitle.includes('iphone') || lowerTitle.includes('android')) {
            return <Smartphone className="w-6 h-6" />;
        } else if (lowerTitle.includes('desktop') || lowerTitle.includes('pc')) {
            return <Monitor className="w-6 h-6" />;
        } else if (lowerTitle.includes('tablet') || lowerTitle.includes('ipad')) {
            return <Tablet className="w-6 h-6" />;
        } else if (lowerTitle.includes('hard drive') || lowerTitle.includes('ssd') || lowerTitle.includes('storage')) {
            return <HardDrive className="w-6 h-6" />;
        }
        return <Cpu className="w-6 h-6" />;
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const calculateTimeElapsed = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        if (diffDays > 0) {
            return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
        }
        if (diffHours > 0) {
            return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
        }
        return 'Just now';
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-violet-500 mx-auto" />
                    <p className="mt-4 text-gray-300">Loading ticket details...</p>
                </div>
            </div>
        );
    }

    if (error || !ticket) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-8">
                <Link
                    href="/dashboard/tickets"
                    className="inline-flex items-center text-violet-400 hover:text-violet-300 mb-6"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Back to Tickets
                </Link>

                <div className="bg-red-900/20 border border-red-700/50 rounded-xl p-8 text-center">
                    <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold mb-2">Ticket Not Found</h1>
                    <p className="text-gray-300 mb-6">
                        {error || "The ticket you're looking for doesn't exist or you don't have permission to view it."}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link
                            href="/dashboard/tickets"
                            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-medium transition-colors"
                        >
                            View All Tickets
                        </Link>
                        <Link
                            href="/dashboard/tickets/new"
                            className="px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-medium transition-colors"
                        >
                            Create New Ticket
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const statusConfig = getStatusConfig(ticket.status);
    const priorityConfig = getPriorityConfig(ticket.priority);

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                    <Link
                        href="/dashboard/tickets"
                        className="inline-flex items-center text-violet-400 hover:text-violet-300"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Back to Tickets
                    </Link>

                </div>

                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                    <div className="flex items-start space-x-4">
                        <div className="bg-violet-900/30 p-3 rounded-xl">
                            {getDeviceIcon(ticket.title)}
                        </div>
                        <div>
                            <div className="flex items-center flex-wrap gap-3 mb-2">
                                <h1 className="text-3xl font-bold">{ticket.title}</h1>
                                <div className={`inline-flex items-center px-3 py-1 rounded-full ${statusConfig.bgColor} border ${statusConfig.borderColor}`}>
                                    <span className="mr-2">{statusConfig.icon}</span>
                                    <span className={`font-medium ${statusConfig.color}`}>{statusConfig.label}</span>
                                </div>
                            </div>
                            <p className="text-gray-400">Ticket #{ticket.id} • Created {calculateTimeElapsed(ticket.createdAt)}</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={() => {
                                // Edit functionality would go here
                                router.push(`/dashboard/tickets/${ticket.id}/edit`);
                            }}
                            className="inline-flex items-center px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg font-medium transition-colors"
                        >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                        </button>
                        <button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="inline-flex items-center px-4 py-2 bg-red-900/20 hover:bg-red-900/30 text-red-400 hover:text-red-300 border border-red-700/50 rounded-lg font-medium transition-colors disabled:opacity-50"
                        >
                            {isDeleting ? (
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : (
                                <Trash2 className="w-4 h-4 mr-2" />
                            )}
                            Delete
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Description Card */}
                    <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
                        <h2 className="text-xl font-bold mb-4 flex items-center">
                            <FileText className="w-5 h-5 mr-2 text-violet-400" />
                            Issue Description
                        </h2>
                        <div className="prose prose-invert max-w-none">
                            <div className="whitespace-pre-wrap text-gray-300 leading-relaxed bg-gray-800/30 rounded-lg p-4">
                                {ticket.description}
                            </div>
                        </div>
                    </div>

                    {/* Timeline Card */}
                    <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
                        <h2 className="text-xl font-bold mb-6 flex items-center">
                            <History className="w-5 h-5 mr-2 text-amber-400" />
                            Ticket Timeline
                        </h2>

                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="bg-blue-900/30 p-2 rounded-full">
                                    <Ticket className="w-5 h-5 text-blue-400" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-medium">Ticket Created</h3>
                                        <span className="text-sm text-gray-400">{calculateTimeElapsed(ticket.createdAt)}</span>
                                    </div>
                                    <p className="text-gray-400 text-sm mt-1">{formatDate(ticket.createdAt)}</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-violet-900/30 p-2 rounded-full">
                                    <Settings className="w-5 h-5 text-violet-400" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-medium">Status Updated</h3>
                                        <span className="text-sm text-gray-400">{calculateTimeElapsed(ticket.updatedAt)}</span>
                                    </div>
                                    <p className="text-gray-400 text-sm mt-1">
                                        Status changed to <span className={`${statusConfig.color} font-medium`}>{ticket.status}</span>
                                    </p>
                                </div>
                            </div>

                            {ticket.shopNotes && (
                                <div className="flex items-start space-x-4">
                                    <div className="bg-green-900/30 p-2 rounded-full">
                                        <MessageSquare className="w-5 h-5 text-green-400" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-medium">Technician Notes Added</h3>
                                            <span className="text-sm text-gray-400">Recently</span>
                                        </div>
                                        <p className="text-gray-400 text-sm mt-1">Shop notes have been updated</p>
                                    </div>
                                </div>
                            )}

                            <div className="text-center">
                                <button className="inline-flex items-center text-violet-400 hover:text-violet-300 text-sm">
                                    <ChevronRight className="w-4 h-4 mr-1" />
                                    View Full Timeline
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Shop Notes (if available) */}
                    {ticket.shopNotes && (
                        <div className="bg-gradient-to-r from-amber-900/20 to-orange-900/20 border border-amber-700/50 rounded-xl p-6">
                            <h2 className="text-xl font-bold mb-4 flex items-center">
                                <Shield className="w-5 h-5 mr-2 text-amber-400" />
                                Technician Notes
                            </h2>
                            <div className="whitespace-pre-wrap text-gray-300 leading-relaxed bg-amber-900/10 rounded-lg p-4 border border-amber-700/30">
                                {ticket.shopNotes}
                            </div>
                            <div className="flex items-center text-sm text-amber-300 mt-4">
                                <User className="w-4 h-4 mr-2" />
                                <span>Assigned technician will update these notes as work progresses.</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Priority & Status Card */}
                    <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
                        <h3 className="font-bold mb-4">Ticket Details</h3>

                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-gray-400 mb-2">Priority</p>
                                <div className={`inline-flex items-center px-3 py-2 rounded-lg ${priorityConfig.bgColor} border ${priorityConfig.borderColor}`}>
                                    <span className="mr-2">{priorityConfig.icon}</span>
                                    <span className={`font-medium ${priorityConfig.color}`}>{priorityConfig.label}</span>
                                </div>
                            </div>

                            <div>
                                <p className="text-sm text-gray-400 mb-2">Status</p>
                                <div className={`inline-flex items-center px-3 py-2 rounded-lg ${statusConfig.bgColor} border ${statusConfig.borderColor}`}>
                                    <span className="mr-2">{statusConfig.icon}</span>
                                    <span className={`font-medium ${statusConfig.color}`}>{statusConfig.label}</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-700">
                                <p className="text-sm text-gray-400 mb-2">Created</p>
                                <p className="text-gray-300">{formatDate(ticket.createdAt)}</p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-400 mb-2">Last Updated</p>
                                <p className="text-gray-300">{formatDate(ticket.updatedAt)}</p>
                            </div>
                        </div>
                    </div>

                    {/* Customer Information */}
                    <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
                        <h3 className="font-bold mb-4 flex items-center">
                            <User className="w-5 h-5 mr-2 text-violet-400" />
                            Customer Information
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-gray-400 mb-1 flex items-center">
                                    <Phone className="w-4 h-4 mr-2" />
                                    Phone
                                </p>
                                <p className="text-gray-300">{ticket.customerPhone}</p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-400 mb-1 flex items-center">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    Address
                                </p>
                                <p className="text-gray-300">{ticket.customerAddress}</p>
                                <p className="text-gray-400 text-sm">{ticket.customerZip}</p>
                            </div>
                        </div>
                    </div>

                    {/* Customer Notes */}
                    {ticket.customerNotes && (
                        <div className="bg-gradient-to-r from-violet-900/20 to-purple-900/20 border border-violet-700/50 rounded-xl p-6">
                            <h3 className="font-bold mb-3 flex items-center">
                                <FileText className="w-5 h-5 mr-2 text-violet-400" />
                                Your Notes
                            </h3>
                            <div className="text-gray-300 text-sm whitespace-pre-wrap">
                                {ticket.customerNotes}
                            </div>
                        </div>
                    )}


                    {/* Support Info */}
                    <div className="bg-gradient-to-r from-amber-900/20 to-orange-900/20 border border-amber-700/50 rounded-xl p-5">
                        <div className="flex items-center mb-3">
                            <div className="bg-amber-600 p-2 rounded-lg mr-3">
                                <Bell className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold">Need Immediate Help?</h4>
                                <p className="text-sm text-gray-300">Call our support line</p>
                            </div>
                        </div>
                        <a
                            href="tel:+15551234567"
                            className="block text-center py-2 bg-amber-800 hover:bg-amber-700 rounded-lg font-medium transition-colors"
                        >
                            (555) 123-4567
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Navigation */}
            <div className="mt-12 pt-8 border-t border-gray-700">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="text-sm text-gray-400">
                        <p>Ticket ID: {ticket.id} • Last updated: {calculateTimeElapsed(ticket.updatedAt)}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}