// app/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  RegisterLink, 
  LoginLink,
  LogoutLink 
} from '@kinde-oss/kinde-auth-nextjs/components';
import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs';
import {
  Cpu,
  ShieldCheck,
  Users,
  AlertTriangle,
  Clock,
  HardDrive,
  Shield,
  Wrench,
  Zap,
  Trophy,
  ArrowRight
} from 'lucide-react';

export default function HomePage() {
  const { isAuthenticated, user } = useKindeBrowserClient();
  const [isDiscountBarVisible, setIsDiscountBarVisible] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Discount Information Bar */}
      {isDiscountBarVisible && (
        <div className="relative z-40 bg-gradient-to-r from-violet-600 to-purple-700 text-white py-2 px-4 text-center">
          <div className="container mx-auto flex justify-between items-center">
            <span className="font-semibold">
              🎉 Special Offer: Get 50% OFF on your second device repair! Limited time offer.
            </span>
            <button
              onClick={() => setIsDiscountBarVisible(false)}
              className="text-white hover:text-gray-200 text-xl"
              aria-label="Close discount banner"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10">
        {/* Navigation Bar */}
        <nav className="bg-gray-900/80 backdrop-blur-md border-b border-gray-700 sticky top-0 z-30">
          <div className="container mx-auto px-4 py-3">
            <div className="flex justify-between items-center">
              {/* Logo and Shop Name */}
              <div className="flex items-center space-x-3">
                <div className="bg-violet-600 p-2 rounded-lg">
                  <Cpu className="w-8 h-8" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                    TechFix Pro
                  </h1>
                  <p className="text-xs text-gray-400">Computer Repair Specialists</p>
                </div>
              </div>

              {/* Right Side Links */}
              <div className="flex items-center space-x-6">
                {/* Important Info Link */}
                <Link 
                  href="/disclaimer" 
                  className="flex items-center text-gray-300 hover:text-violet-400 text-sm transition-colors hidden md:flex"
                >
                  <AlertTriangle className="w-4 h-4 mr-1" />
                  Important Information
                </Link>

                {/* Authentication Buttons */}
                {!isAuthenticated ? (
                  <div className="flex items-center space-x-4">
                    <LoginLink className="flex items-center px-4 py-2 text-sm bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
                      Sign In
                    </LoginLink>
                    <RegisterLink className="flex items-center px-4 py-2 text-sm bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors">
                      Get Started
                    </RegisterLink>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-300">
                      Welcome, {user?.given_name || 'User'}
                    </span>
                    <LogoutLink className="flex items-center px-4 py-2 text-sm bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
                      Sign Out
                    </LogoutLink>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Expert Computer Repair
              </span>
              <br />
              <span className="text-3xl md:text-5xl font-light">
                When Every Byte Matters
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Fast, reliable, and professional repair services for all your devices. 
              Get back to work with our expert technicians.
            </p>

            {/* Discount Highlight Card */}
            <div className="bg-gradient-to-r from-violet-900/40 to-purple-900/40 border border-violet-700/50 rounded-xl p-6 mb-12 backdrop-blur-sm max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="bg-violet-600 p-3 rounded-full">
                  <Trophy className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold">50% OFF Second Device</h2>
              </div>
              <p className="text-gray-300 mb-4">
                Bring us two devices and get 50% off on the repair of your second device!
                Perfect for families, students, and small businesses.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                {!isAuthenticated ? (
                  <RegisterLink className="flex items-center justify-center px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-semibold transition-colors w-full sm:w-auto text-center">
                    Claim Your Discount
                  </RegisterLink>
                ) : (
                  <Link 
                    href="/services" 
                    className="flex items-center justify-center px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-semibold transition-colors w-full sm:w-auto text-center"
                  >
                    Book Repair Now
                  </Link>
                )}
                <Link 
                  href="/discount-terms" 
                  className="flex items-center justify-center px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-semibold transition-colors w-full sm:w-auto text-center"
                >
                  Terms & Conditions
                </Link>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-violet-500 transition-colors">
                <div className="text-violet-400 mb-4">
                  <Zap className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-xl font-bold mb-2">Fast Repairs</h3>
                <p className="text-gray-400">Most repairs completed within 24 hours</p>
              </div>
              
              <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-violet-500 transition-colors">
                <div className="text-violet-400 mb-4">
                  <ShieldCheck className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-xl font-bold mb-2">Quality Warranty</h3>
                <p className="text-gray-400">90-day warranty on all repairs</p>
              </div>
              
              <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-violet-500 transition-colors">
                <div className="text-violet-400 mb-4">
                  <Users className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-xl font-bold mb-2">Expert Technicians</h3>
                <p className="text-gray-400">Certified professionals with 5+ years experience</p>
              </div>
            </div>

            {/* Services Section */}
            <div className="mt-20">
              <h2 className="text-3xl font-bold mb-10 text-center bg-gradient-to-r from-violet-300 to-purple-300 bg-clip-text text-transparent">
                Our Services
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Laptop Repair', icon: <Cpu className="w-8 h-8" />, desc: 'Screen replacement, keyboard fixes' },
                  { name: 'Virus Removal', icon: <Shield className="w-8 h-8" />, desc: 'Malware cleanup & protection' },
                  { name: 'Data Recovery', icon: <HardDrive className="w-8 h-8" />, desc: 'Retrieve lost files & data' },
                  { name: 'Hardware Upgrade', icon: <Wrench className="w-8 h-8" />, desc: 'SSD, RAM, Battery upgrades' },
                ].map((service, index) => (
                  <div key={index} className="bg-gray-900/60 backdrop-blur-sm p-5 rounded-xl border border-gray-700 hover:border-violet-500 transition-all hover:scale-[1.02]">
                    <div className="text-violet-400 mb-3 flex justify-center">{service.icon}</div>
                    <h4 className="text-lg font-bold mb-2 text-center">{service.name}</h4>
                    <p className="text-gray-400 text-sm text-center">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        {/* Footer with Disclaimer */}
        <footer className="border-t border-gray-800 mt-20">
          <div className="container mx-auto px-4 py-8">
            <div className="bg-gray-900/60 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-4">
                <div className="text-yellow-500 flex-shrink-0">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2 text-white">Important Disclaimer</h3>
                  <p className="text-gray-300 text-sm">
                    TechFix Pro is not responsible for damages or data loss that: 1) Were present before 
                    repair service, 2) Result from pre-existing conditions, 3) Occur during customer 
                    mishandling after service, or 4) Are unrelated to the specific repair service performed. 
                    We always perform thorough diagnostics and provide transparent assessments before any work begins.
                  </p>
                  <Link 
                    href="/disclaimer" 
                    className="flex items-center text-violet-400 hover:text-violet-300 text-sm font-medium mt-3 inline-block"
                  >
                    Read Full Disclaimer <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center mt-8 pt-6 border-t border-gray-800">
              <div className="text-gray-400 text-sm mb-4 md:mb-0">
                <p>© {new Date().getFullYear()} TechFix Pro Computer Repair Shop. All rights reserved.</p>
              </div>
              <div className="flex space-x-6">
                <Link href="/privacy" className="text-gray-400 hover:text-violet-400 text-sm transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-gray-400 hover:text-violet-400 text-sm transition-colors">
                  Terms of Service
                </Link>
                <Link href="/contact" className="text-gray-400 hover:text-violet-400 text-sm transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}