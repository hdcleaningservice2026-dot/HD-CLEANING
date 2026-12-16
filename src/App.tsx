import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppData } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import MobileAppNav from './components/MobileAppNav';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactPage from './pages/ContactPage';
import BookingPage from './pages/BookingPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import CancellationPolicyPage from './pages/CancellationPolicyPage';
import DisclaimerPage from './pages/DisclaimerPage';
import SitemapPage from './pages/SitemapPage';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data');
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error('Failed to fetch app data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium tracking-wide">Loading H&D House Cleaning Services...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans selection:bg-blue-600 selection:text-white">
        <Header services={data.services} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage services={data.services} blogs={data.blogs} testimonials={data.testimonials} settings={data.settings} />} />
            <Route path="/about-us" element={<AboutPage services={data.services} />} />
            <Route path="/services" element={<ServicesPage services={data.services} />} />
            <Route path="/services/:slug" element={<ServiceDetailPage services={data.services} />} />
            <Route path="/blogs" element={<BlogsPage blogs={data.blogs} />} />
            <Route path="/blogs/:slug" element={<BlogDetailPage blogs={data.blogs} />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/book-now" element={<BookingPage services={data.services} onBookingSubmitted={fetchData} />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
            <Route path="/cancellation-policy" element={<CancellationPolicyPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/sitemap" element={<SitemapPage services={data.services} blogs={data.blogs} />} />
            <Route path="/admin" element={
              <AdminDashboard
                services={data.services}
                blogs={data.blogs}
                testimonials={data.testimonials}
                bookings={data.bookings}
                inquiries={data.inquiries}
                settings={data.settings}
                gallery={data.gallery}
                onDataUpdated={fetchData}
              />
            } />
          </Routes>
        </main>
        <Footer services={data.services} />
        <WhatsAppButton />
        <MobileAppNav />
      </div>
    </BrowserRouter>
  );
}
