import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles, Shield, Clock, CheckCircle2, ArrowRight, Phone,
  Calendar, MapPin, Star, Play, Check, ChevronDown, Award, Instagram, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Service, Blog, Testimonial, Settings } from '../types';

interface HomePageProps {
  services: Service[];
  blogs: Blog[];
  testimonials: Testimonial[];
  settings: Settings;
}

export default function HomePage({ services, blogs, testimonials, settings }: HomePageProps) {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const testimonialsScrollRef = useRef<HTMLDivElement>(null);

  const heroImgs = settings?.heroImages?.length ? settings.heroImages : [
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000'
  ];
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setCurrentHeroIdx((prev) => (prev + 1) % heroImgs.length);
    }, 4000);
    return () => clearInterval(heroTimer);
  }, [heroImgs.length]);

  // Autoplay testimonials ticker
  useEffect(() => {
    const ticker = setInterval(() => {
      if (testimonialsScrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = testimonialsScrollRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          testimonialsScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          testimonialsScrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
        }
      }
    }, 3500);
    return () => clearInterval(ticker);
  }, []);

  const faqs = [
    {
      q: 'What cleaning services does H&D provide?',
      a: 'We provide comprehensive home deep cleaning, kitchen cleaning, bathroom cleaning, sofa and carpet shampooing, office cleaning, and commercial cleaning services across Surat.'
    },
    {
      q: 'How can I book a cleaning service?',
      a: 'You can easily book online using our booking form, call us at +91 73839 68674, or connect with us directly on WhatsApp.'
    },
    {
      q: 'How can I get a cleaning quotation?',
      a: 'Quotations depend on your property size and specific cleaning requirements. You can check starting prices on our services page or contact our team for an exact estimate.'
    },
    {
      q: 'Do you provide home and office cleaning?',
      a: 'Yes, we provide professional cleaning solutions for residential homes, apartments, villas, offices, retail stores, and commercial spaces in Surat.'
    },
    {
      q: 'Which areas of Surat do you cover?',
      a: 'We cover Piplod, Vesu, Adajan, City Light, Althan, Pal, Dumas Road, Athwa, Ghod Dod Road, and all major residential and commercial areas across Surat.'
    },
    {
      q: 'Can I schedule cleaning for a preferred date?',
      a: 'Yes! During booking, you can select your preferred date and time slot, and our team will coordinate to confirm availability.'
    }
  ];

  const serviceAreas = [
    'Piplod', 'Vesu', 'Adajan', 'City Light', 'Althan', 'Pal', 'Dumas Road', 'Athwa', 'Ghod Dod Road', 'Katargam', 'Rander'
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-4 py-2 rounded-full text-xs sm:text-sm font-medium self-center lg:self-start">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Surat's Premier Cleaning Experts</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Professional Cleaning Services in Surat – <span className="text-blue-400">A Cleaner Space, A Happier Life!</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Give your home and workplace the care they deserve with H&D House Cleaning Services. Discover professional cleaning solutions designed to make your spaces fresh, spotless and comfortable.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                to="/book-now"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-base hover:scale-105 active:scale-95"
              >
                <Calendar className="w-5 h-5" />
                <span>Book a Cleaning Service</span>
              </Link>
              <a
                href="https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-base hover:scale-105 active:scale-95"
              >
                <Phone className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Verified Professionals</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Eco-Safe Products</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-green-500 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
              <img
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000"
                alt="Professional Cleaning Expert"
                className="relative rounded-2xl shadow-2xl object-cover w-full h-[400px] sm:h-[480px] border border-slate-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">Why Surat Trusts Us</h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">Your Trusted Cleaning Partner in Surat</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Sparkles className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Professional Cleaning Solutions</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Advanced machinery and specialized cleaning agents designed for spotless results.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Shield className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Attention to Detail</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Meticulous cleaning ensuring no corner, fan blade, or tile grout is overlooked.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Clock className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Convenient Booking</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Hassle-free scheduling at your preferred date and time with instant confirmation.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Award className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Residential & Commercial</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Tailored cleaning packages for homes, apartments, offices, and commercial spaces.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Cleaning Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2 block">Our Expertise</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Popular Cleaning Services</h2>
            </div>
            <Link
              to="/services"
              className="mt-4 md:mt-0 text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 text-sm group"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((srv) => (
              <div key={srv.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-100 flex flex-col group">
                <div className="relative h-56 overflow-hidden">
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



      {/* Why Choose H&D */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2 block">Excellence in Cleaning</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Why Choose H&D House Cleaning Services?
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              We take pride in delivering spotless spaces and reliable customer service across Surat. Here is what sets our team apart:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Attention to Detail</h4>
                  <p className="text-xs text-slate-600">Thorough cleaning covering every neglected spot.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Dedicated Support</h4>
                  <p className="text-xs text-slate-600">Responsive customer care and scheduling assistance.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Convenient Scheduling</h4>
                  <p className="text-xs text-slate-600">Flexible dates and time slots tailored to you.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Hygiene Focused</h4>
                  <p className="text-xs text-slate-600">Sanitized spaces for a healthier lifestyle.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000"
                alt="Kitchen Deep Cleaning Service"
                className="w-full h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2 block">Simple Process</span>
            <h2 className="text-3xl sm:text-4xl font-bold">How It Works</h2>
            <p className="text-slate-400 text-sm mt-3">Book your professional cleaning service in 4 easy steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-800/80 border border-slate-700/80 p-8 rounded-2xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                1
              </div>
              <h3 className="text-lg font-bold text-white mb-3 pt-2">Choose Service</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Explore our residential and commercial cleaning services and select what fits your requirements.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 p-8 rounded-2xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                2
              </div>
              <h3 className="text-lg font-bold text-white mb-3 pt-2">Submit Booking</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Fill out our booking request form with your property details and preferred schedule.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 p-8 rounded-2xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                3
              </div>
              <h3 className="text-lg font-bold text-white mb-3 pt-2">Confirm Schedule</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Our team will contact you via WhatsApp or phone to verify your appointment details.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 p-8 rounded-2xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-green-600 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                4
              </div>
              <h3 className="text-lg font-bold text-white mb-3 pt-2">Enjoy Cleaner Space</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Relax while our professional cleaners transform your space into a spotless environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Autoplay / Slide Left-to-Right Ticker */}
      <section className="py-20 bg-slate-50 border-t border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-12 text-center">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2 block">Customer Feedback</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">What Our Customers Say</h2>
          <p className="text-slate-600 text-sm mt-3">Verified reviews from homeowners and offices across Surat.</p>
        </div>

        <div
          ref={testimonialsScrollRef}
          className="flex gap-8 overflow-x-auto px-4 sm:px-8 pb-6 pt-2 no-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="shrink-0 w-[320px] sm:w-[380px] bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between snap-start"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">
                  "{t.comment}"
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                  <span className="text-xs text-slate-500">{t.location}</span>
                </div>
                <span className="text-xs text-slate-400">{t.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Service Areas in Surat */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2 block">Coverage</span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Cleaning Services Across Surat</h2>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto mb-12">
            We provide prompt, dependable cleaning services across all major localities of Surat.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {serviceAreas.map((area, idx) => (
              <div
                key={idx}
                className="bg-slate-800 border border-slate-700 text-slate-200 px-6 py-3 rounded-xl text-sm font-medium hover:bg-blue-600 hover:border-blue-600 transition-colors flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2 block">Expert Advice</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Latest Cleaning Tips & Guides</h2>
            </div>
            <Link
              to="/blogs"
              className="mt-4 md:mt-0 text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 text-sm group"
            >
              <span>View All Blogs</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.slice(0, 3).map((blog) => (
              <div key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-200 flex flex-col group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {blog.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors leading-snug">
                    {blog.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                    {blog.excerpt}
                  </p>
                  <Link
                    to={`/blogs/${blog.slug}`}
                    className="text-blue-600 font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2 block">Got Questions?</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-all">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-6 flex justify-between items-center gap-4 font-bold text-slate-900 hover:text-blue-600 transition-colors"
                  >
                    <span className="text-base sm:text-lg">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-200 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 flex flex-col items-center gap-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready for a Cleaner, Fresher Space?
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Let H&D House Cleaning Services help you maintain a cleaner and more comfortable environment in Surat.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Link
              to="/book-now"
              className="bg-white hover:bg-slate-100 text-blue-700 font-bold px-8 py-4 rounded-xl shadow-xl transition-all text-base hover:scale-105 active:scale-95"
            >
              Book Your Service
            </Link>
            <a
              href="https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl shadow-xl transition-all text-base flex items-center gap-2 hover:scale-105 active:scale-95"
            >
              <Phone className="w-5 h-5" />
              <span>Contact Us on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
