export default function TermsConditionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Terms & Conditions</h1>
        <p className="text-slate-400 text-sm">Last updated: June 2026</p>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 prose prose-slate max-w-none text-slate-700 leading-relaxed flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>
            By accessing and using the H&D House Cleaning Services website, you agree to comply with and be bound by these Terms & Conditions. If you do not agree, please refrain from using our website or booking services.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">2. Service Bookings & Confirmations</h2>
          <p>
            Booking requests submitted through our website are tentative. An appointment is considered confirmed only after our team verifies availability and contacts you via WhatsApp or phone.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">3. Customer Responsibilities</h2>
          <p>
            Customers must provide accurate property details, access to water and electricity during service, and ensure safe custody of valuable items prior to cleaning.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">4. Quotation and Payment</h2>
          <p>
            Quotation estimates provided online are indicative. Additional charges may apply for exceptionally neglected properties or extra rooms upon inspection and customer agreement.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">5. Limitation of Liability</h2>
          <p>
            H&D House Cleaning Services shall not be liable for any indirect or consequential loss arising from service delivery, subject to applicable laws in India.
          </p>
        </div>
      </section>
    </div>
  );
}
