export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Privacy Policy</h1>
        <p className="text-slate-400 text-sm">Last updated: June 2026</p>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 prose prose-slate max-w-none text-slate-700 leading-relaxed flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-slate-900">1. Introduction</h2>
          <p>
            H&D House Cleaning Services ("we", "our", or "us"), located at Piplod, Surat, Gujarat, is committed to safeguarding your privacy. This Privacy Policy outlines how we collect, use, disclose, and protect your personal information when you visit our website or book our cleaning services in accordance with applicable Indian data protection laws, including the Digital Personal Data Protection Act, 2023.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">2. Information We Collect</h2>
          <p>
            When you interact with our website or submit a booking request, we may collect:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-2">
            <li>Personal details such as your full name, phone number, and email address.</li>
            <li>Property address in Surat and service preferences.</li>
            <li>Communication history through WhatsApp or email.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900">3. How Information Is Used</h2>
          <p>
            We use the collected information strictly for:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-2">
            <li>Processing and confirming your cleaning service bookings.</li>
            <li>Communicating appointment schedules and updates.</li>
            <li>Improving our customer support and service quality.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900">4. Data Security</h2>
          <p>
            We implement reasonable security practices and technical safeguards to protect your personal information from unauthorized access, alteration, or disclosure.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">5. Contact Information</h2>
          <p>
            If you have any questions regarding this Privacy Policy, please contact us at h.dcleaningservice2026@gmail.com or call +91 73839 68674.
          </p>
        </div>
      </section>
    </div>
  );
}
