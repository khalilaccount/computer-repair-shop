// components/dashboard/DashboardNavbar.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Home,
    Ticket,
    PlusCircle,
    User,
    Settings,
    Bell,
    Cpu,
    Menu,
    X,
    LogOut,
    ChevronDown
} from 'lucide-react';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs';
import { LogoutLink } from '@kinde-oss/kinde-auth-nextjs/components';

export default function DashboardNavbar() {
    const pathname = usePathname();
    const { user, isAuthenticated } = useKindeBrowserClient();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    // Navigation items
    const navItems = [
        { href: '/dashboard', label: 'Dashboard', icon: Home, active: pathname === '/dashboard' },
        { href: '/dashboard/tickets', label: 'My Tickets', icon: Ticket, active: pathname.includes('/dashboard/tickets') && pathname !== '/dashboard/new-ticket' },
        { href: '/dashboard/new-ticket', label: 'New Ticket', icon: PlusCircle, active: pathname === '/dashboard/new-ticket' },
    ];

    // Mock notifications (replace with real data)
    const notifications = [
        { id: 1, text: 'Your repair quote is ready', time: '2h ago', unread: true },
        { id: 2, text: 'Technician assigned to ticket #123', time: '1d ago', unread: true },
        { id: 3, text: 'Device diagnostic completed', time: '2d ago', unread: false },
    ];

    if (!isAuthenticated) {
        return null; // Or show loading/redirect
    }

    return (
        <>
            {/* Navbar */}
            <nav className="bg-gray-900/80 backdrop-blur-md border-b border-gray-700 sticky top-0 z-50">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Left: Logo & Brand */}
                        <div className="flex items-center space-x-3">
                            <Link href="/" className="flex items-center space-x-2">
                                <div className="bg-violet-600 p-2 rounded-lg">
                                    <Cpu className="w-6 h-6" />
                                </div>
                                <div className="hidden md:block">
                                    <h1 className="text-lg font-bold">TechFix Pro</h1>
                                    <p className="text-xs text-gray-400">Repair Dashboard</p>
                                </div>
                            </Link>
                        </div>

                        {/* Center: Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${item.active
                                        ? 'bg-violet-600 text-white'
                                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                        }`}
                                >
                                    <item.icon className="w-4 h-4" />
                                    <span className="font-medium">{item.label}</span>
                                </Link>
                            ))}
                        </div>

                        {/* Right: User Menu & Actions */}
                        <div className="flex items-center space-x-4">
                            {/* Home Link */}
                            <Link
                                href="/"
                                className="hidden md:flex items-center text-gray-300 hover:text-violet-400 transition-colors text-sm"
                            >
                                <Home className="w-4 h-4 mr-1" />
                                Home
                            </Link>

                            {/* Notifications */}
                            <div className="relative">
                                <button
                                    className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors relative"
                                    onClick={() => setIsUserMenuOpen(false)}
                                >
                                    <Bell className="w-5 h-5" />
                                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-xs rounded-full flex items-center justify-center">
                                        2
                                    </span>
                                </button>

                                {/* Notifications Dropdown */}
                                <div className="absolute right-0 mt-2 w-80 bg-gray-900 border border-gray-700 rounded-xl shadow-lg overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                    <div className="p-4 border-b border-gray-700">
                                        <h3 className="font-bold">Notifications</h3>
                                    </div>
                                    <div className="max-h-96 overflow-y-auto">
                                        {notifications.map((notification) => (
                                            <div
                                                key={notification.id}
                                                className={`p-4 border-b border-gray-700 hover:bg-gray-800 cursor-pointer ${notification.unread ? 'bg-gray-800/50' : ''
                                                    }`}
                                            >
                                                <div className="flex justify-between items-start">
                                                    <p className="text-sm">{notification.text}</p>
                                                    <span className="text-xs text-gray-400">{notification.time}</span>
                                                </div>
                                                {notification.unread && (
                                                    <div className="inline-block mt-2 px-2 py-1 bg-violet-600 text-xs rounded-full">
                                                        New
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-4 border-t border-gray-700">
                                        <Link
                                            href="/dashboard/notifications"
                                            className="text-violet-400 hover:text-violet-300 text-sm"
                                        >
                                            View all notifications
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Settings */}
                            <Link
                                href="/dashboard/settings"
                                className="hidden md:block p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                            >
                                <Settings className="w-5 h-5" />
                            </Link>

                            {/* User Menu */}
                            <div className="relative">
                                <button
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    className="flex items-center space-x-2 p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center">
                                        {user?.picture ? (
                                            <img
                                                src={user.picture}
                                                alt={user.given_name || 'User'}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <User className="w-5 h-5" />
                                        )}
                                    </div>
                                    <div className="hidden md:block text-left">
                                        <p className="text-sm font-medium">{user?.given_name || 'User'}</p>
                                        <p className="text-xs text-gray-400">{user?.email}</p>
                                    </div>
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                </button>

                                {/* User Dropdown Menu */}
                                {isUserMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-xl shadow-lg overflow-hidden z-50">
                                        <div className="p-4 border-b border-gray-700">
                                            <p className="font-bold">{user?.given_name} {user?.family_name}</p>
                                            <p className="text-sm text-gray-400 truncate">{user?.email}</p>
                                        </div>
                                        <div className="py-2">
                                            <Link
                                                href="/dashboard/profile"
                                                className="flex items-center px-4 py-2 text-sm hover:bg-gray-800 transition-colors"
                                                onClick={() => setIsUserMenuOpen(false)}
                                            >
                                                <User className="w-4 h-4 mr-2" />
                                                My Profile
                                            </Link>
                                            <Link
                                                href="/dashboard/settings"
                                                className="flex items-center px-4 py-2 text-sm hover:bg-gray-800 transition-colors"
                                                onClick={() => setIsUserMenuOpen(false)}
                                            >
                                                <Settings className="w-4 h-4 mr-2" />
                                                Settings
                                            </Link>
                                        </div>
                                        <div className="border-t border-gray-700 p-2">
                                            <LogoutLink className="flex items-center justify-center w-full px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm transition-colors">
                                                <LogOut className="w-4 h-4 mr-2" />
                                                Sign Out
                                            </LogoutLink>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="md:hidden p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                            >
                                {isMobileMenuOpen ? (
                                    <X className="w-5 h-5" />
                                ) : (
                                    <Menu className="w-5 h-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    {isMobileMenuOpen && (
                        <div className="md:hidden py-4 border-t border-gray-700">
                            <div className="flex flex-col space-y-2">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${item.active
                                            ? 'bg-violet-600 text-white'
                                            : 'text-gray-300 hover:bg-gray-800'
                                            }`}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <item.icon className="w-5 h-5" />
                                        <span className="font-medium">{item.label}</span>
                                    </Link>
                                ))}
                                <div className="pt-4 border-t border-gray-700">
                                    <Link
                                        href="/"
                                        className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <Home className="w-5 h-5" />
                                        <span>Back to Home</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Click outside to close dropdowns */}
            {isUserMenuOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsUserMenuOpen(false)}
                />
            )}
        </>
    );
}