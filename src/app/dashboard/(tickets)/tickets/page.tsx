// app/dashboard/tickets/page.tsx
'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Ticket,
    PlusCircle,
    Search,
    Filter,
    Clock,
    CheckCircle,
    AlertCircle,
    ChevronRight,
    Cpu,
    Smartphone,
    Monitor,
    Tablet,
    Loader2,
    Eye,
    MessageSquare,
    Calendar,
    MapPin,
    Phone,
    FileText,
    ArrowUpDown,
    RefreshCw,
    Shield,
    MoreVertical
} from "lucide-react";

type TicketData = {
    id: number;
    title: string;
    description: string;
    status: string;
    priority: string;
    customerAddress: string;
    customerZip: string;
    customerPhone: string;
    customerNotes: string;
    createdAt: string;
    updatedAt: string;
};

export default function CustomerTicketsPage() {
    const [tickets, setTickets] = useState<TicketData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [priorityFilter, setPriorityFilter] = useState("ALL");
    const [sortBy, setSortBy] = useState("newest");
    const [refreshing, setRefreshing] = useState(false);

    const fetchTickets = async () => {
        setRefreshing(true);
        try {
            const res = await fetch("/api/tickets/customer");
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to fetch tickets");
            }

            setTickets(data.tickets || []);
            setError("");
        } catch (err: any) {
            setError(err.message);
            console.error("Error fetching tickets:", err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, []);

    // Filter and sort tickets
    const filteredTickets = tickets
        .filter(ticket => {
            const matchesSearch = searchTerm === "" ||
                ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                `#${ticket.id}`.includes(searchTerm);

            const matchesStatus = statusFilter === "ALL" || ticket.status === statusFilter;
            const matchesPriority = priorityFilter === "ALL" || ticket.priority === priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case "newest":
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                case "oldest":
                    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
                case "priority":
                    const priorityOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };
                    return priorityOrder[b.priority as keyof typeof priorityOrder] -
                        priorityOrder[a.priority as keyof typeof priorityOrder];
                default:
                    return 0;
            }
        });

    // Status badge styling - more compact
    const getStatusBadge = (status: string) => {
        const statusConfig = {
            OPEN: { icon: <Clock className="w-3 h-3" />, color: "bg-blue-900/30 text-blue-400", label: "Open" },
            IN_PROGRESS: { icon: <Loader2 className="w-3 h-3 animate-spin" />, color: "bg-amber-900/30 text-amber-400", label: "In Progress" },
            CLOSED: { icon: <CheckCircle className="w-3 h-3" />, color: "bg-green-900/30 text-green-400", label: "Closed" },
        };

        const config = statusConfig[status as keyof typeof statusConfig] ||
            { icon: null, color: "bg-gray-700 text-gray-400", label: status };

        return (
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
                {config.icon && <span className="mr-1">{config.icon}</span>}
                {config.label}
            </span>
        );
    };

    // Priority badge styling - more compact
    const getPriorityBadge = (priority: string) => {
        const priorityConfig = {
            HIGH: { icon: <AlertCircle className="w-3 h-3" />, color: "bg-red-900/30 text-red-400", label: "High" },
            MEDIUM: { icon: <AlertCircle className="w-3 h-3" />, color: "bg-yellow-900/30 text-yellow-400", label: "Medium" },
            LOW: { icon: <Clock className="w-3 h-3" />, color: "bg-green-900/30 text-green-400", label: "Low" },
        };

        const config = priorityConfig[priority as keyof typeof priorityConfig] ||
            { icon: null, color: "bg-gray-700 text-gray-400", label: priority };

        return (
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
                {config.icon && <span className="mr-1">{config.icon}</span>}
                {config.label}
            </span>
        );
    };

    // Device icon based on title
    const getDeviceIcon = (title: string) => {
        const lowerTitle = title.toLowerCase();
        if (lowerTitle.includes('laptop') || lowerTitle.includes('macbook')) {
            return <Cpu className="w-4 h-4" />;
        } else if (lowerTitle.includes('phone') || lowerTitle.includes('iphone')) {
            return <Smartphone className="w-4 h-4" />;
        } else if (lowerTitle.includes('desktop') || lowerTitle.includes('pc')) {
            return <Monitor className="w-4 h-4" />;
        } else if (lowerTitle.includes('tablet') || lowerTitle.includes('ipad')) {
            return <Tablet className="w-4 h-4" />;
        }
        return <Cpu className="w-4 h-4" />;
    };

    // Format date to be more compact
    const formatCompactDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return "Today";
        if (diffDays === 1) return "Yesterday";
        if (diffDays < 7) return `${diffDays}d ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    // Loading skeleton - more compact
    if (loading) {
        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <div className="h-7 w-40 bg-gray-800 rounded mb-2 animate-pulse"></div>
                        <div className="h-3 w-60 bg-gray-800 rounded animate-pulse"></div>
                    </div>
                    <div className="h-9 w-32 bg-gray-800 rounded animate-pulse"></div>
                </div>

                <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-gray-900/60 backdrop-blur-sm rounded-lg border border-gray-700 p-4 animate-pulse">
                            <div className="flex justify-between items-center mb-3">
                                <div className="h-5 w-3/4 bg-gray-800 rounded"></div>
                                <div className="h-6 w-16 bg-gray-800 rounded-full"></div>
                            </div>
                            <div className="h-3 w-full bg-gray-800 rounded mb-2"></div>
                            <div className="h-3 w-2/3 bg-gray-800 rounded"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header - More Compact */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <div className="flex items-center mb-1">
                        <div className="bg-violet-600 p-1.5 rounded-lg mr-2">
                            <Ticket className="w-5 h-5" />
                        </div>
                        <h1 className="text-2xl font-bold">My Repair Tickets</h1>
                    </div>
                    <p className="text-sm text-gray-400">
                        {tickets.length} ticket{tickets.length !== 1 ? 's' : ''} total
                    </p>
                </div>

                <Link
                    href="/dashboard/tickets/new"
                    className="flex items-center px-4 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 rounded-lg font-medium transition-all text-sm whitespace-nowrap"
                >
                    <PlusCircle className="w-4 h-4 mr-1.5" />
                    New Ticket
                </Link>
            </div>

            {/* Stats Overview - More Compact */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-gray-900/60 backdrop-blur-sm p-4 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-400">Total</p>
                            <p className="text-lg font-bold">{tickets.length}</p>
                        </div>
                        <div className="bg-blue-900/30 p-2 rounded">
                            <Ticket className="w-4 h-4 text-blue-400" />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900/60 backdrop-blur-sm p-4 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-400">Open</p>
                            <p className="text-lg font-bold">{tickets.filter(t => t.status === 'OPEN').length}</p>
                        </div>
                        <div className="bg-amber-900/30 p-2 rounded">
                            <Clock className="w-4 h-4 text-amber-400" />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900/60 backdrop-blur-sm p-4 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-400">In Progress</p>
                            <p className="text-lg font-bold">{tickets.filter(t => t.status === 'IN_PROGRESS').length}</p>
                        </div>
                        <div className="bg-violet-900/30 p-2 rounded">
                            <Loader2 className="w-4 h-4 text-violet-400" />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900/60 backdrop-blur-sm p-4 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-400">Completed</p>
                            <p className="text-lg font-bold">{tickets.filter(t => t.status === 'CLOSED').length}</p>
                        </div>
                        <div className="bg-green-900/30 p-2 rounded">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls - More Compact */}
            <div className="bg-gray-900/60 backdrop-blur-sm rounded-lg border border-gray-700 p-4">
                <div className="flex flex-col md:flex-row gap-3">
                    {/* Search */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search tickets..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-1 focus:ring-violet-500 focus:border-transparent outline-none text-sm transition-all"
                        />
                    </div>

                    {/* Filters and Sort */}
                    <div className="flex flex-wrap gap-2">
                        <div className="relative">
                            <Filter className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="pl-8 pr-6 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-1 focus:ring-violet-500 focus:border-transparent outline-none appearance-none cursor-pointer text-sm"
                            >
                                <option value="ALL">All Status</option>
                                <option value="OPEN">Open</option>
                                <option value="IN_PROGRESS">In Progress</option>
                                <option value="CLOSED">Closed</option>
                            </select>
                        </div>

                        <div className="relative">
                            <AlertCircle className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <select
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value)}
                                className="pl-8 pr-6 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-1 focus:ring-violet-500 focus:border-transparent outline-none appearance-none cursor-pointer text-sm"
                            >
                                <option value="ALL">All Priority</option>
                                <option value="LOW">Low</option>
                                <option value="MEDIUM">Medium</option>
                                <option value="HIGH">High</option>
                            </select>
                        </div>

                        <button
                            onClick={fetchTickets}
                            disabled={refreshing}
                            className="flex items-center justify-center px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors disabled:opacity-50"
                            title="Refresh"
                        >
                            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-900/30 border border-red-700 rounded-lg p-4">
                    <div className="flex items-center">
                        <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
                        <div>
                            <h3 className="text-sm font-bold text-red-300">Error Loading Tickets</h3>
                            <p className="text-xs text-gray-300 mt-0.5">{error}</p>
                        </div>
                    </div>
                    <button
                        onClick={fetchTickets}
                        className="mt-3 px-3 py-1.5 bg-red-800 hover:bg-red-700 rounded text-xs font-medium transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Tickets List - More Compact Cards */}
            {filteredTickets.length === 0 ? (
                <div className="text-center py-8 bg-gray-900/60 backdrop-blur-sm rounded-lg border border-gray-700">
                    <div className="inline-flex items-center justify-center p-3 bg-gray-800 rounded-full mb-3">
                        <Ticket className="w-8 h-8 text-gray-600" />
                    </div>
                    <h3 className="text-lg font-bold mb-1">No tickets found</h3>
                    <p className="text-sm text-gray-400 mb-4">
                        {tickets.length === 0
                            ? "Submit your first repair request to get started."
                            : "No tickets match your current filters."}
                    </p>
                    <Link
                        href="/dashboard/tickets/new"
                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 rounded-lg font-medium text-sm transition-all"
                    >
                        <PlusCircle className="w-4 h-4 mr-1.5" />
                        Create Ticket
                    </Link>
                </div>
            ) : (
                <div className="space-y-3">
                    {filteredTickets.map(ticket => (
                        <div
                            key={ticket.id}
                            className="bg-gray-900/60 backdrop-blur-sm rounded-lg border border-gray-700 hover:border-violet-500 transition-all group"
                        >
                            <div className="p-4">
                                {/* Header - Single line with less spacing */}
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-2 flex-1 min-w-0">
                                        <div className="bg-violet-900/30 p-1.5 rounded">
                                            {getDeviceIcon(ticket.title)}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h2 className="text-sm font-bold truncate group-hover:text-violet-300 transition-colors">
                                                {ticket.title}
                                            </h2>
                                            <div className="flex items-center space-x-2 text-xs text-gray-400">
                                                <span>#{ticket.id}</span>
                                                <span>•</span>
                                                <span>{formatCompactDate(ticket.createdAt)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-1.5">
                                        {getStatusBadge(ticket.status)}
                                        {getPriorityBadge(ticket.priority)}
                                    </div>
                                </div>

                                {/* Description - More compact, single line */}
                                <p className="text-xs text-gray-300 mb-3 line-clamp-1">
                                    {ticket.description}
                                </p>

                                {/* Quick Info Row */}
                                <div className="flex items-center justify-between text-xs">
                                    <div className="flex items-center space-x-3 text-gray-400">
                                        <div className="flex items-center">
                                            <MapPin className="w-3 h-3 mr-1 text-gray-500" />
                                            <span className="truncate max-w-[100px]">{ticket.customerZip}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <Phone className="w-3 h-3 mr-1 text-gray-500" />
                                            <span className="truncate max-w-[100px]">{ticket.customerPhone}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-1">
                                        <Link
                                            href={`/dashboard/tickets/${ticket.id}`}
                                            className="inline-flex items-center px-2.5 py-1 bg-violet-600 hover:bg-violet-700 rounded text-xs font-medium transition-colors"
                                        >
                                            <Eye className="w-3 h-3 mr-1" />
                                            View
                                        </Link>

                                        <button className="inline-flex items-center px-2 py-1 bg-gray-800 hover:bg-gray-700 rounded text-xs transition-colors">
                                            <MessageSquare className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>

                                {/* Customer Notes Indicator - Only if exists */}
                                {ticket.customerNotes && (
                                    <div className="mt-2 pt-2 border-t border-gray-700">
                                        <div className="flex items-center text-xs text-gray-400">
                                            <FileText className="w-3 h-3 mr-1" />
                                            <span className="truncate">Has notes</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination/Count */}
            <div className="flex items-center justify-between text-sm text-gray-400">
                <div>
                    Showing <span className="font-medium">{filteredTickets.length}</span> of{" "}
                    <span className="font-medium">{tickets.length}</span> tickets
                </div>
                <div className="flex items-center space-x-2">
                    <Link
                        href="/dashboard/tickets/new"
                        className="text-violet-400 hover:text-violet-300 text-sm"
                    >
                        Need help?
                    </Link>
                </div>
            </div>

            {/* Compact Help Card */}
            <div className="bg-gradient-to-r from-violet-900/20 to-purple-900/20 border border-violet-700/50 rounded-lg p-4">
                <div className="flex items-center">
                    <div className="bg-violet-600 p-2 rounded mr-3">
                        <Shield className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-sm font-bold">Need Help?</h3>
                        <p className="text-xs text-gray-300">
                            Our support team is available to answer questions.
                        </p>
                    </div>
                    <Link
                        href="/contact"
                        className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded text-xs font-medium transition-colors whitespace-nowrap"
                    >
                        Contact
                    </Link>
                </div>
            </div>
        </div>
    );
}