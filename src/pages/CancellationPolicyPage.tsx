export default function CancellationPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Cancellation & Refund Policy</h1>
        <p className="text-slate-400 text-sm">Last updated: June 2026</p>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 prose prose-slate max-w-none text-slate-700 leading-relaxed flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-slate-900">1. Booking Cancellation</h2>
          <p>
            You may cancel or reschedule your cleaning appointment by contacting us via WhatsApp (+91 73839 68674) or phone at least 4 hours prior to the scheduled start time without any cancellation fees.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">2. Rescheduling Policy</h2>
          <p>
            We accommodate rescheduling requests based on slot availability. Please inform our team as early as possible if you wish to change your cleaning date or time.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">3. Refunds</h2>
          <p>
            In case of advance payments where services are cancelled within the permissible cancellation window, refunds will be processed via original payment methods within 5-7 business days.
          </p>
        </div>
      </section>
    </div>
  );
}
