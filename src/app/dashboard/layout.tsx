// app/dashboard/layout.tsx
import { ReactNode } from 'react';
import DashboardNavbar from '../../components/dashboard/DashboardNavbar';

export default function DashboardLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
            <DashboardNavbar />
            <main className="container mx-auto px-4 py-8">
                {children}
            </main>
        </div>
    );
}