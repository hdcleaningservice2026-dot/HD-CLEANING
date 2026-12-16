export default function DisclaimerPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Disclaimer</h1>
        <p className="text-slate-400 text-sm">Last updated: June 2026</p>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 prose prose-slate max-w-none text-slate-700 leading-relaxed flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-slate-900">1. Website Information</h2>
          <p>
            The information provided on H&D House Cleaning Services website is for general informational purposes only. While we strive to keep information accurate and up-to-date, we make no representations or warranties of any kind regarding completeness or accuracy.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">2. Cleaning Results</h2>
          <p>
            Cleaning outcomes may vary depending on property condition, surface age, and permanent stain types. We utilize professional methods to achieve the best possible results.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">3. Limitation of Liability</h2>
          <p>
            H&D House Cleaning Services shall not be held liable for any direct or indirect damages arising from the use of this website or service bookings, subject to applicable Surat jurisdiction laws.
          </p>
        </div>
      </section>
    </div>
  );
}
