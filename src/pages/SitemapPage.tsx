import { Link } from 'react-router-dom';
import { Service, Blog } from '../types';

interface SitemapPageProps {
  services: Service[];
  blogs: Blog[];
}

export default function SitemapPage({ services, blogs }: SitemapPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Website Sitemap</h1>
        <p className="text-slate-400 text-sm">Navigate all pages and services of H&D House Cleaning Services</p>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-slate-900 border-b pb-2">Main Pages</h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link to="/" className="text-blue-600 hover:underline">Home</Link></li>
              <li><Link to="/about-us" className="text-blue-600 hover:underline">About Us</Link></li>
              <li><Link to="/services" className="text-blue-600 hover:underline">Our Services</Link></li>
              <li><Link to="/blogs" className="text-blue-600 hover:underline">Cleaning Tips & Blogs</Link></li>
              <li><Link to="/contact-us" className="text-blue-600 hover:underline">Contact Us</Link></li>
              <li><Link to="/book-now" className="text-blue-600 hover:underline">Book a Cleaning Service</Link></li>
              <li><Link to="/admin" className="text-blue-600 hover:underline">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-slate-900 border-b pb-2">Legal Policies</h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link to="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="text-blue-600 hover:underline">Terms & Conditions</Link></li>
              <li><Link to="/cancellation-policy" className="text-blue-600 hover:underline">Cancellation & Refund Policy</Link></li>
              <li><Link to="/disclaimer" className="text-blue-600 hover:underline">Disclaimer</Link></li>
              <li><Link to="/sitemap" className="text-blue-600 hover:underline">Sitemap</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4 md:col-span-2 pt-6">
            <h2 className="text-xl font-bold text-slate-900 border-b pb-2">Our Cleaning Services</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
              {services.map((srv) => (
                <li key={srv.id}>
                  <Link to={`/services/${srv.slug}`} className="text-blue-600 hover:underline">• {srv.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 md:col-span-2 pt-6">
            <h2 className="text-xl font-bold text-slate-900 border-b pb-2">Cleaning Blogs</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
              {blogs.map((b) => (
                <li key={b.id}>
                  <Link to={`/blogs/${b.slug}`} className="text-blue-600 hover:underline">• {b.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
