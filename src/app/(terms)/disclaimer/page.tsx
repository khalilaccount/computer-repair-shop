// app/disclaimer/page.tsx
'use client';

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
          Important Disclaimer & Terms
        </h1>
        
        <div className="space-y-8">
          <section className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-violet-300">Repair Service Disclaimer</h2>
            <p className="text-gray-300 mb-4">
              TechFix Pro provides professional computer repair services with the utmost care and expertise. 
              However, please understand the following important points:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>We are not responsible for pre-existing conditions or damages that were present before our service</li>
              <li>Data loss prevention is our priority, but we cannot guarantee against data loss in all circumstances</li>
              <li>We provide transparent diagnostics and will inform you of all risks before proceeding</li>
              <li>Customers are responsible for backing up their data before service begins</li>
              <li>Warranty applies only to the specific parts and labor we provide</li>
            </ul>
          </section>

          <section className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-violet-300">50% Discount Terms</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Discount applies only to the second device brought in the same service order</li>
              <li>Both devices must be from the same customer/household</li>
              <li>Discount applies to labor costs only, not parts</li>
              <li>Cannot be combined with other offers or promotions</li>
              <li>Valid for a limited time only</li>
            </ul>
          </section>

          <section className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-violet-300">Limitation of Liability</h2>
            <p className="text-gray-300">
              Our liability for any claim related to our services is limited to the amount paid for the specific 
              repair service. We are not liable for consequential damages, lost profits, or data loss. 
              By using our services, you acknowledge and accept these terms.
            </p>
          </section>

          <div className="text-center mt-12">
            <a
              href="/"
              className="inline-block px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-semibold transition-colors"
            >
              Return to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}