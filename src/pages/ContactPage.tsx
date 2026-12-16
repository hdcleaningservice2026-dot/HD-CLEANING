import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Instagram, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Home Deep Cleaning',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [mapUrl, setMapUrl] = useState('https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.439853926831!2d72.7842!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04dec81432f89%3A0x8031548e678a1a38!2sPiplod%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data && data.mapEmbedUrl) {
          setMapUrl(data.mapEmbedUrl);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        // Also open WhatsApp prefilled
        const waText = encodeURIComponent(
          `Hello H&D House Cleaning Services,\n\nNew Inquiry from Website:\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nMessage: ${formData.message}`
        );
        window.open(`https://wa.me/917383968674?text=${waText}`, '_blank');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2 block">Get In Touch</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Contact H&D House Cleaning Services in Surat
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions or need a cleaning quotation? Get in touch with H&D House Cleaning Services. Our team will be happy to discuss your requirements.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2 block">Reach Us</span>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Let's Discuss Your Cleaning Needs</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Contact us via phone, WhatsApp, or email, or visit our office in Piplod, Surat.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Our Office Address</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    House No. 11, Jalaram Society, Near Night Bajar, Kargil Chowk, Piplod, Surat – 395007, Gujarat, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">WhatsApp & Call</h4>
                  <a href="tel:+917383968674" className="text-blue-600 font-semibold text-sm hover:underline block">
                    +91 73839 68674
                  </a>
                  <a
                    href="https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-green-600 font-medium hover:underline mt-1 inline-block"
                  >
                    Chat on WhatsApp &rarr;
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Email Address</h4>
                  <a href="mailto:h.dcleaningservice2026@gmail.com" className="text-blue-600 font-semibold text-sm hover:underline break-all">
                    h.dcleaningservice2026@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
            {submitted ? (
              <div className="text-center py-16 flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Inquiry Sent Successfully!</h3>
                <p className="text-slate-600 max-w-md text-sm leading-relaxed">
                  Thank you for your inquiry. Your request has been saved in our admin panel and automated email notifications with H&D branding have been sent to our team and your email inbox.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Send Us an Inquiry</h3>
                  <p className="text-slate-600 text-sm">Fill in your details and we will get back to you promptly.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-700">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-700">Email Address</label>
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-700">Select Service</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                    >
                      <option>Home Deep Cleaning</option>
                      <option>Kitchen Deep Cleaning</option>
                      <option>Bathroom Deep Cleaning</option>
                      <option>Sofa Cleaning</option>
                      <option>Office Cleaning</option>
                      <option>Other Cleaning Service</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-slate-700">Message / Requirements</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your cleaning requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-base active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Google Maps Embed (Dynamically loaded from admin settings) */}
      <section className="h-96 w-full bg-slate-200">
        <iframe
          title="H&D House Cleaning Services Surat Location"
          src={mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
}
