// app/discount-terms/page.tsx
'use client';

import Link from 'next/link';
import {
  Tag,
  Clock,
  Shield,
  Users,
  Cpu,
  Smartphone,
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

export default function DiscountTermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full mb-6">
            <Tag className="w-12 h-12" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
            50% Discount Terms & Conditions
          </h1>
          <p className="text-gray-300 text-lg">
            Everything you need to know about our special offer
          </p>
        </div>

        <div className="space-y-8">
          {/* Eligibility Section */}
          <section className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-violet-700/50">
            <div className="flex items-center mb-4">
              <Users className="w-8 h-8 text-violet-400 mr-3" />
              <h2 className="text-2xl font-bold text-white">Eligibility Requirements</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Both devices must be from the same customer</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Devices must be brought in during the same service visit</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Valid for all device types (laptops, desktops, tablets)</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <XCircle className="w-5 h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Not valid with other promotions or discounts</span>
                </div>
                <div className="flex items-start">
                  <XCircle className="w-5 h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Does not apply to data recovery services</span>
                </div>
                <div className="flex items-start">
                  <XCircle className="w-5 h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Cannot be combined with warranty claims</span>
                </div>
              </div>
            </div>
          </section>

          {/* Discount Details */}
          <section className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
            <div className="flex items-center mb-6">
              <Tag className="w-8 h-8 text-violet-400 mr-3" />
              <h2 className="text-2xl font-bold text-violet-300">Discount Details</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-violet-900/30 p-2 rounded-lg mr-4">
                  <Cpu className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Which Device Gets Discounted?</h3>
                  <p className="text-gray-300">
                    The discount applies to the <span className="text-violet-300 font-semibold">second device only</span>. 
                    The device with the lower repair cost will automatically receive the 50% discount.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-violet-900/30 p-2 rounded-lg mr-4">
                  <Smartphone className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">What's Included in the Discount?</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-300">
                    <li>50% off labor costs only (parts are excluded)</li>
                    <li>Standard diagnostic fee is waived for the second device</li>
                    <li>Warranty still applies to all repairs</li>
                    <li>Discount applies to the total labor cost before tax</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-violet-900/30 p-2 rounded-lg mr-4">
                  <Clock className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Validity Period</h3>
                  <p className="text-gray-300">
                    This offer is valid from <span className="text-violet-300">January 1, 2024</span> to 
                    <span className="text-violet-300"> December 31, 2024</span>. Repairs must be completed 
                    within this period to qualify for the discount.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* How to Claim */}
          <section className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
            <div className="flex items-center mb-6">
              <Shield className="w-8 h-8 text-violet-400 mr-3" />
              <h2 className="text-2xl font-bold text-violet-300">How to Claim Your Discount</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-gray-800/50 rounded-lg">
                <div className="bg-violet-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold">1</div>
                <p className="text-gray-300">Bring both devices to our shop for assessment</p>
              </div>
              
              <div className="flex items-center p-4 bg-gray-800/50 rounded-lg">
                <div className="bg-violet-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold">2</div>
                <p className="text-gray-300">Our technicians will provide separate quotes for each device</p>
              </div>
              
              <div className="flex items-center p-4 bg-gray-800/50 rounded-lg">
                <div className="bg-violet-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold">3</div>
                <p className="text-gray-300">The 50% discount will be automatically applied to the second device's labor costs</p>
              </div>
              
              <div className="flex items-center p-4 bg-gray-800/50 rounded-lg">
                <div className="bg-violet-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold">4</div>
                <p className="text-gray-300">Approve the final quote and we'll begin repairs immediately</p>
              </div>
            </div>
          </section>

          {/* Important Notes */}
          <section className="bg-yellow-900/20 backdrop-blur-sm p-6 rounded-xl border border-yellow-700/50">
            <div className="flex items-center mb-4">
              <AlertCircle className="w-8 h-8 text-yellow-400 mr-3" />
              <h2 className="text-2xl font-bold text-yellow-300">Important Notes</h2>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">•</span>
                Discount cannot be applied retroactively to previous repairs
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">•</span>
                We reserve the right to modify or terminate this offer at any time
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">•</span>
                Discount does not apply to emergency or after-hours services
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">•</span>
                Minimum labor charge of $50 applies to discounted repairs
              </li>
            </ul>
          </section>

          {/* CTA Section */}
          <div className="text-center mt-12 space-y-6">
            <div className="bg-gradient-to-r from-violet-900/30 to-purple-900/30 border border-violet-700/50 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-3">Ready to Save 50%?</h3>
              <p className="text-gray-300 mb-6">
                Bring us your devices today and take advantage of this limited-time offer!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/" 
                  className="flex items-center justify-center px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-semibold transition-colors"
                >
                  Book Appointment Now
                </Link>
                <Link 
                  href="/contact" 
                  className="flex items-center justify-center px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-semibold transition-colors"
                >
                  Contact Us for Questions
                </Link>
              </div>
            </div>
            
            <Link 
              href="/" 
              className="inline-flex items-center text-violet-400 hover:text-violet-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}