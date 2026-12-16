import { useParams, Link, useNavigate } from 'react-router-dom';
import { Sparkles, CheckCircle2, Clock, Calendar, Phone, ArrowRight, MapPin, ChevronDown } from 'lucide-react';
import { Service } from '../types';
import { useState } from 'react';

interface ServiceDetailPageProps {
  services: Service[];
}

export default function ServiceDetailPage({ services }: ServiceDetailPageProps) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service = services.find((s) => s.slug === slug || s.id === slug);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Service Not Found</h2>
        <p className="text-slate-600 mb-6">The cleaning service you are looking for does not exist or has been removed.</p>
        <Link to="/services" className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl">
          View All Services
        </Link>
      </div>
    );
  }

  const relatedServices = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Banner */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-3.5 py-1.5 rounded-full text-xs font-semibold self-start border border-blue-400/30">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>H&D Professional Cleaning</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {service.title}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {service.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>Duration: {service.duration}</span>
              </div>

            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={service.image}
              alt={service.title}
              className="rounded-2xl shadow-2xl object-cover w-full h-[320px] border border-slate-700"
            />
          </div>
        </div>
      </section>

      {/* Content Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Overview</h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Key Benefits */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Key Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* What's Included */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">What's Included in This Service</h2>
              <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.inclusions.map((inc, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></div>
                    <span className="text-sm text-slate-800 font-medium">{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cleaning Process */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Our Step-by-Step Process</h2>
              <div className="flex flex-col gap-4">
                {service.process.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-slate-800 font-medium text-sm sm:text-base pt-1">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
              <div className="flex flex-col gap-3">
                {service.faq.map((f, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full text-left p-5 flex justify-between items-center gap-4 font-bold text-slate-900 hover:text-blue-600"
                      >
                        <span className="text-base">{f.q}</span>
                        <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-200 pt-3">
                          {f.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar Booking Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white p-6 rounded-3xl shadow-xl border border-slate-200 flex flex-col gap-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest block mb-1">Service Duration</span>
                <div className="text-lg font-bold text-slate-900">{service.duration}</div>
              </div>

              <div className="flex flex-col gap-3 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Professional Equipment Included</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Trained Cleaning Experts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Available Across Surat</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <Link
                  to="/book-now"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl text-center shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book This Service</span>
                </Link>
                <a
                  href={`https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning%2C%20I%20would%20like%20to%20book%20the%20${encodeURIComponent(service.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 rounded-xl text-center shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Book via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">Related Cleaning Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedServices.map((srv) => (
              <div key={srv.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-200 flex flex-col group">
                <div className="relative h-48 overflow-hidden">
                  <img src={srv.image} alt={srv.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />

                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600">{srv.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed mb-4 flex-grow">{srv.shortDescription}</p>
                  <Link
                    to={`/services/${srv.slug}`}
                    className="text-blue-600 font-semibold text-xs flex items-center gap-1"
                  >
                    <span>View Details &rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
