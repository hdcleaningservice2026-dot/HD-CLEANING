import { useParams, Link } from 'react-router-dom';
import { Sparkles, Calendar, Clock, ArrowLeft, Share2, Phone, Calendar as CalendarIcon } from 'lucide-react';
import { Blog } from '../types';

interface BlogDetailPageProps {
  blogs: Blog[];
}

export default function BlogDetailPage({ blogs }: BlogDetailPageProps) {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug || b.id === slug);

  if (!blog) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Article Not Found</h2>
        <p className="text-slate-600 mb-6">The cleaning guide you requested does not exist.</p>
        <Link to="/blogs" className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl">
          Back to Blogs
        </Link>
      </div>
    );
  }

  const relatedBlogs = blogs.filter((b) => b.id !== blog.id).slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Blog Header */}
      <section className="bg-slate-900 text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 relative z-10 flex flex-col gap-6">
          <Link to="/blogs" className="text-blue-400 hover:text-blue-300 font-medium text-sm flex items-center gap-1.5 self-start">
            <ArrowLeft className="w-4 h-4" /> Back to Cleaning Tips
          </Link>
          <div className="flex items-center gap-3">
            <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">{blog.category}</span>
            <span className="text-slate-400 text-xs">•</span>
            <span className="text-slate-400 text-xs flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {blog.date}</span>
            <span className="text-slate-400 text-xs">•</span>
            <span className="text-slate-400 text-xs flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {blog.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {blog.title}
          </h1>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 flex flex-col gap-10">
          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200">
            <img src={blog.image} alt={blog.title} className="w-full h-[400px] object-cover" />
          </div>

          <div className="prose prose-slate max-w-none text-slate-700 text-base sm:text-lg leading-relaxed whitespace-pre-line">
            {blog.content}
          </div>

          {/* Call to Action Box */}
          <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 mt-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Need Professional Cleaning in Surat?</h3>
              <p className="text-slate-300 text-sm">Let H&D House Cleaning Services handle the tough cleaning for you.</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/book-now"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl text-sm shadow-md flex items-center gap-2"
              >
                <CalendarIcon className="w-4 h-4" /> Book Now
              </Link>
              <a
                href="https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl text-sm shadow-md flex items-center gap-2"
              >
                <Phone className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Blogs */}
      {relatedBlogs.length > 0 && (
        <section className="py-16 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Related Cleaning Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
              {relatedBlogs.map((b) => (
                <div key={b.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-200 flex flex-col group">
                  <div className="h-48 overflow-hidden">
                    <img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h4 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-blue-600">{b.title}</h4>
                    <p className="text-slate-600 text-xs mb-4 flex-grow">{b.excerpt}</p>
                    <Link to={`/blogs/${b.slug}`} className="text-blue-600 font-semibold text-xs">Read Article &rarr;</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
