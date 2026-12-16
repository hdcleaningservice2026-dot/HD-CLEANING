import { Link } from 'react-router-dom';
import { Sparkles, Shield, CheckCircle2, Award, Calendar, Phone, Heart } from 'lucide-react';
import { Service } from '../types';

interface AboutPageProps {
  services: Service[];
}

export default function AboutPage({ services }: AboutPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2 block">About Our Company</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            About H&D House Cleaning Services
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Dedicated professional cleaning solutions for residential and commercial spaces in Surat, Gujarat.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-3.5 py-1.5 rounded-full text-xs font-semibold self-start">
              <Sparkles className="w-4 h-4" />
              <span>Surat’s Trusted Cleaning Service</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              A Cleaner Space, A Happier Life
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              At H&D House Cleaning Services, we believe a clean environment makes everyday life more comfortable and enjoyable. We are committed to providing professional cleaning solutions for residential and commercial spaces across Surat.
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              Our team consists of trained cleaning professionals equipped with modern tools, specialized machinery, and eco-safe cleaning agents to ensure every corner of your property shines.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Our Mission</h4>
                  <p className="text-xs text-slate-600">To make homes and workplaces cleaner, fresher and more comfortable through dependable cleaning services.</p>
                </div>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-start gap-3">
                <Award className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Our Vision</h4>
                  <p className="text-xs text-slate-600">To become a trusted cleaning service provider in Surat by focusing on quality, customer satisfaction and attention to detail.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1000"
                alt="H&D Team Working"
                className="w-full h-[480px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach & Values */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2 block">Our Standards</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">How We Deliver Excellence</h2>
            <p className="text-slate-600 text-sm mt-3">Every project is handled with precision and care.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Thorough Inspection</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We assess your property’s condition and specific requirements before starting any cleaning task.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Safe & Modern Tools</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We utilize heavy-duty vacuum extraction, floor scrubbers, and safe formulations that protect your surfaces.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Customer Satisfaction</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our job is only complete when you inspect and are thoroughly satisfied with the pristine cleanliness of your space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 flex flex-col items-center gap-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Experience the H&D Clean Difference Today
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Book professional cleaning services for your home or office in Surat.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Link
              to="/book-now"
              className="bg-white hover:bg-slate-100 text-blue-700 font-bold px-8 py-4 rounded-xl shadow-xl transition-all text-base"
            >
              Book a Cleaning Service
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
