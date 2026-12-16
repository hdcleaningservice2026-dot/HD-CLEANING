import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Menu, X, ChevronDown, Calendar } from 'lucide-react';
import { Service } from '../types';

interface HeaderProps {
  services: Service[];
}

export default function Header({ services }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="w-full sticky top-0 z-40 transition-all duration-300">
      {/* Top Contact Bar - Hidden on mobile view */}
      <div className="hidden sm:block bg-slate-900 text-slate-200 text-xs sm:text-sm py-2 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a href="tel:+917383968674" className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>+91 73839 68674</span>
            </a>
            <a href="mailto:h.dcleaningservice2026@gmail.com" className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              <span>h.dcleaningservice2026@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-green-400" />
              <span>Piplod, Surat – 395007</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`bg-white transition-all duration-300 ${isScrolled ? 'shadow-lg py-3' : 'py-4 shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          {/* Logo & Compact H&D HOUSE CLEANING in Poppins */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0">
            <img
              src="/assets/aistudio/Glossy_H_D_House_Cleaning_Logo2_6cc34e60.png"
              alt="H&D House Cleaning Services Logo"
              className="w-10 h-10 sm:w-14 sm:h-14 object-contain group-hover:scale-105 transition-transform"
            />
            <span className="font-extrabold text-xs sm:text-base md:text-lg text-slate-900 tracking-tight font-['Poppins'] whitespace-nowrap">
              H&D HOUSE<span className="text-blue-600 ml-1">CLEANING</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 font-semibold text-slate-700 text-sm md:text-base">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/about-us" className="hover:text-blue-600 transition-colors">About Us</Link>

            {/* Services Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <Link
                to="/services"
                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              >
                Services <ChevronDown className="w-4 h-4" />
              </Link>
              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 py-3 z-50 animate-fadeIn">
                  <div className="px-4 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Our Cleaning Services
                  </div>
                  {services.slice(0, 8).map((srv) => (
                    <Link
                      key={srv.id}
                      to={`/services/${srv.slug}`}
                      className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors truncate"
                    >
                      {srv.title}
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 mt-2 pt-2 px-4">
                    <Link
                      to="/services"
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center justify-between"
                    >
                      View All Services &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/blogs" className="hover:text-blue-600 transition-colors">Blogs</Link>
            <Link to="/contact-us" className="hover:text-blue-600 transition-colors">Contact Us</Link>
          </div>

          {/* CTA & WhatsApp Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-50 text-green-700 hover:bg-green-100 font-medium px-4.5 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm border border-green-200 hover:scale-105 active:scale-95"
            >
              <Phone className="w-4 h-4 text-green-600" />
              <span>+91 73839 68674</span>
            </a>
            <Link
              to="/book-now"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 text-sm hover:scale-105 active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center gap-2.5 shrink-0">
            <Link
              to="/book-now"
              className="bg-blue-600 text-white font-semibold px-3.5 py-2 rounded-lg text-xs flex items-center gap-1 shadow"
            >
              <Calendar className="w-3.5 h-3.5" /> Book
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-blue-600 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl py-6 px-6 flex flex-col gap-4 z-50 animate-fadeIn">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-medium py-2 border-b border-slate-100 hover:text-blue-600"
            >
              Home
            </Link>
            <Link
              to="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-medium py-2 border-b border-slate-100 hover:text-blue-600"
            >
              About Us
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-medium py-2 border-b border-slate-100 hover:text-blue-600 flex justify-between items-center"
            >
              <span>Our Services</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </Link>
            <div className="pl-4 flex flex-col gap-2 border-l-2 border-blue-100 my-1">
              {services.slice(0, 6).map((srv) => (
                <Link
                  key={srv.id}
                  to={`/services/${srv.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs text-slate-600 hover:text-blue-600 py-1"
                >
                  • {srv.title}
                </Link>
              ))}
            </div>
            <Link
              to="/blogs"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-medium py-2 border-b border-slate-100 hover:text-blue-600"
            >
              Cleaning Tips & Blogs
            </Link>
            <Link
              to="/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-medium py-2 border-b border-slate-100 hover:text-blue-600"
            >
              Contact Us
            </Link>
            <div className="pt-2 flex flex-col gap-3">
              <a
                href="https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white font-medium py-3 rounded-xl text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> WhatsApp Us
              </a>
              <Link
                to="/book-now"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-blue-600 text-white font-semibold py-3 rounded-xl text-center shadow-md flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" /> Book a Cleaning Service
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
