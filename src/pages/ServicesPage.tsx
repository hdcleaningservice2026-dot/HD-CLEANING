import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, Calendar, Phone } from 'lucide-react';
import { Service } from '../types';

interface ServicesPageProps {
  services: Service[];
}

export default function ServicesPage({ services }: ServicesPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2 block">Our Offerings</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Professional Cleaning Services in Surat
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Explore professional cleaning solutions from H&D House Cleaning Services. Whether you need help maintaining your home, refreshing your furniture or keeping your workplace clean, find a suitable cleaning service for your requirements.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((srv) => (
              <div key={srv.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-200 flex flex-col group">
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                    {srv.shortDescription}
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <Link
                      to={`/services/${srv.slug}`}
                      className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium py-2.5 rounded-xl text-center text-sm transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      to="/book-now"
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl text-center text-sm shadow-md transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 flex flex-col items-center gap-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Need a Customized Cleaning Package?
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Contact our team to discuss your exact requirements and get a personalized cleaning quotation in Surat.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Link
              to="/book-now"
              className="bg-white hover:bg-slate-100 text-blue-700 font-bold px-8 py-4 rounded-xl shadow-xl transition-all text-base"
            >
              Book Service Now
            </Link>
            <a
              href="https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl shadow-xl transition-all text-base flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
