import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, MessageCircle, Sparkles } from 'lucide-react';

export default function MobileAppNav() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="lg:hidden fixed bottom-4 left-4 right-4 z-50 bg-[#0b4f3a] text-white py-3 px-6 rounded-full shadow-2xl flex items-center justify-between border border-emerald-600/50 backdrop-blur-md">
      <Link
        to="/"
        className={`flex flex-col items-center gap-1 transition-all hover:scale-110 ${
          isActive('/') ? 'text-amber-300 font-bold' : 'text-slate-200 hover:text-white'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px]">Home</span>
      </Link>

      <Link
        to="/services"
        className={`flex flex-col items-center gap-1 transition-all hover:scale-110 ${
          isActive('/services') ? 'text-amber-300 font-bold' : 'text-slate-200 hover:text-white'
        }`}
      >
        <Sparkles className="w-5 h-5" />
        <span className="text-[10px]">Services</span>
      </Link>

      <a
        href="https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-slate-200 hover:text-white transition-all hover:scale-110"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-[10px]">WhatsApp</span>
      </a>

      <Link
        to="/book-now"
        className={`flex flex-col items-center gap-1 transition-all hover:scale-110 ${
          isActive('/book-now') ? 'text-amber-300 font-bold' : 'text-slate-200 hover:text-white'
        }`}
      >
        <Calendar className="w-5 h-5 text-amber-300" />
        <span className="text-[10px] font-bold text-amber-300">Book</span>
      </Link>
    </div>
  );
}
