// app/dashboard/page.tsx - Widget Based
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs';
import {
    Clock,
    CheckCircle,
    AlertCircle,
    TrendingUp,
    MessageSquare,
    Calendar,
    Loader2,
    Cpu
} from 'lucide-react';

export default function DashboardPage() {
    const { user, isAuthenticated } = useKindeBrowserClient();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    if (!isAuthenticated || isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
            </div>
        );
    }

    const widgets = [
        {
            title: 'Active Repairs',
            value: '5',
            icon: <Cpu className="w-5 h-5" />,
            color: 'text-blue-400',
            bgColor: 'bg-blue-900/20'
        },
        {
            title: 'Completed This Month',
            value: '12',
            icon: <CheckCircle className="w-5 h-5" />,
            color: 'text-green-400',
            bgColor: 'bg-green-900/20'
        },
        {
            title: 'Urgent Issues',
            value: '1',
            icon: <AlertCircle className="w-5 h-5" />,
            color: 'text-red-400',
            bgColor: 'bg-red-900/20'
        },
        {
            title: 'Avg. Repair Time',
            value: '2.5 days',
            icon: <Clock className="w-5 h-5" />,
            color: 'text-amber-400',
            bgColor: 'bg-amber-900/20'
        }
    ];

    return (
        <div className="space-y-6">
            {/* Welcome */}
            <div>
                <h1 className="text-2xl font-bold">
                    Dashboard
                </h1>
                <p className="text-gray-400 text-sm">
                    Welcome back, {user?.given_name}
                </p>
            </div>

            {/* Widgets Grid */}
            <div className="grid grid-cols-2 gap-4">
                {widgets.map((widget, index) => (
                    <div
                        key={index}
                        className={`${widget.bgColor} backdrop-blur-sm rounded-xl border border-gray-700 p-4`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-400">{widget.title}</p>
                                <p className={`text-2xl font-bold mt-1 ${widget.color}`}>
                                    {widget.value}
                                </p>
                            </div>
                            <div className={`p-2 rounded-lg ${widget.bgColor}`}>
                                <div className={widget.color}>
                                    {widget.icon}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700 p-5">
                    <div className="flex items-center mb-4">
                        <Calendar className="w-5 h-5 text-violet-400 mr-2" />
                        <h2 className="font-bold">Recent Activity</h2>
                    </div>

                    <div className="space-y-3">
                        {[
                            { text: 'Quote approved for ticket #123', time: 'Yesterday' },
                            { text: 'Device diagnostics completed', time: '2 days ago' },
                            { text: 'New repair request submitted', time: '1 week ago' },
                        ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between py-2">
                                <p className="text-sm">{item.text}</p>
                                <span className="text-xs text-gray-400">{item.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700 p-5">
                    <div className="flex items-center mb-4">
                        <MessageSquare className="w-5 h-5 text-amber-400 mr-2" />
                        <h2 className="font-bold">Quick Actions</h2>
                    </div>

                    <div className="space-y-2">
                        <Link
                            href="/dashboard/tickets/new"
                            className="block w-full text-center py-2.5 bg-violet-600 hover:bg-violet-700 rounded-lg font-medium transition-colors"
                        >
                            New Repair Request
                        </Link>
                        <Link
                            href="/dashboard/tickets"
                            className="block w-full text-center py-2.5 bg-gray-800 hover:bg-gray-700 rounded-lg font-medium transition-colors"
                        >
                            View All Tickets
                        </Link>
                        <Link
                            href="/contact"
                            className="block w-full text-center py-2.5 border border-gray-600 hover:border-violet-500 text-violet-400 hover:text-violet-300 rounded-lg font-medium transition-colors"
                        >
                            Contact Support
                        </Link>
                    </div>
                </div>
            </div>

            {/* System Status */}
            <div className="text-center text-gray-400 text-sm">
                <div className="inline-flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span>All systems operational</span>
                </div>
            </div>
        </div>
    );
}