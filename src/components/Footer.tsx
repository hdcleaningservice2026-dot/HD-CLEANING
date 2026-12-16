import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Heart, ShieldCheck } from 'lucide-react';
import { Service } from '../types';

interface FooterProps {
  services: Service[];
}

export default function Footer({ services }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-24 sm:pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: About */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/Glossy_H_D_House_Cleaning_Logo2_6cc34e60.png"
                alt="H&D House Cleaning Services Logo"
                className="w-14 h-14 object-contain bg-white/10 p-1.5 rounded-xl"
              />
              <div className="flex flex-col">
                <span className="font-bold text-xl text-white tracking-tight">
                  H&D <span className="text-blue-400">HOUSE CLEANING</span>
                </span>
                <span className="text-xs text-slate-400 tracking-widest uppercase font-medium">
                  Professional Cleaning in Surat
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Give your home and workplace the care they deserve with H&D House Cleaning Services. Professional residential and commercial cleaning solutions designed to make your spaces fresh, spotless and comfortable.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/hd_housecleaningservice/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900 hover:bg-pink-600 text-white flex items-center justify-center transition-colors border border-slate-800"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/917383968674"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900 hover:bg-green-600 text-white flex items-center justify-center transition-colors border border-slate-800"
                aria-label="WhatsApp"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white font-semibold text-base uppercase tracking-wider mb-2">Quick Links</h3>
            <Link to="/" className="text-sm text-slate-400 hover:text-white transition-colors">Home</Link>
            <Link to="/about-us" className="text-sm text-slate-400 hover:text-white transition-colors">About Us</Link>
            <Link to="/services" className="text-sm text-slate-400 hover:text-white transition-colors">Our Services</Link>
            <Link to="/blogs" className="text-sm text-slate-400 hover:text-white transition-colors">Cleaning Blogs</Link>
            <Link to="/contact-us" className="text-sm text-slate-400 hover:text-white transition-colors">Contact Us</Link>
            <Link to="/book-now" className="text-sm text-blue-400 hover:text-blue-300 font-medium">Book a Service</Link>
            <Link to="/admin" className="text-sm text-amber-400 hover:text-amber-300 font-medium flex items-center gap-1.5 pt-1">
              <ShieldCheck className="w-4 h-4" /> Admin
            </Link>
          </div>

          {/* Col 3: Popular Services */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white font-semibold text-base uppercase tracking-wider mb-2">Popular Services</h3>
            {services.slice(0, 5).map((srv) => (
              <Link
                key={srv.id}
                to={`/services/${srv.slug}`}
                className="text-sm text-slate-400 hover:text-white transition-colors truncate"
              >
                {srv.title}
              </Link>
            ))}
            <Link to="/services" className="text-xs text-blue-400 hover:text-blue-300 font-medium pt-1">
              View All Services &rarr;
            </Link>
          </div>

          {/* Col 4: Contact Info */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white font-semibold text-base uppercase tracking-wider mb-2">Contact Us</h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-green-400 shrink-0 mt-1" />
              <span>House No. 11, Jalaram Society, Near Night Bajar, Kargil Chowk, Piplod, Surat – 395007, Gujarat</span>
            </div>
            <a href="tel:+917383968674" className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-white">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <span>+91 73839 68674</span>
            </a>
            <a href="mailto:h.dcleaningservice2026@gmail.com" className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-white truncate">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <span className="truncate">h.dcleaningservice2026@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal Links & Copyright */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link to="/cancellation-policy" className="hover:text-white transition-colors">Cancellation & Refund Policy</Link>
            <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
            <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
          <div className="text-center text-slate-400">
            &copy; 2026 H&D House Cleaning Services, Surat. All rights reserved. Built with Purple days marketing.
          </div>
        </div>
      </div>
    </footer>
  );
}
