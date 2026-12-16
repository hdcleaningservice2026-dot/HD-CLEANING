import { useState, useEffect } from 'react';
import { ShieldCheck, Lock, Calendar, FileText, Sparkles, Star, Trash2, Plus, CheckCircle, Clock, XCircle, LogOut, Edit, Save, Upload, Download, Instagram, Mail, MapPin, Settings as SettingsIcon } from 'lucide-react';
import { Service, Blog, Testimonial, Booking, Inquiry, Settings, GalleryData } from '../types';

interface AdminDashboardProps {
  services: Service[];
  blogs: Blog[];
  testimonials: Testimonial[];
  bookings: Booking[];
  inquiries: Inquiry[];
  settings: Settings;
  gallery: GalleryData;
  onDataUpdated: () => void;
}

export default function AdminDashboard({ services, blogs, testimonials, bookings, inquiries, settings, gallery, onDataUpdated }: AdminDashboardProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'bookings' | 'inquiries' | 'services' | 'blogs' | 'testimonials' | 'settings'>('bookings');

  // Editing state
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [mapUrlInput, setMapUrlInput] = useState(settings?.mapEmbedUrl || '');
  const [heroImages, setHeroImages] = useState<string[]>(settings?.heroImages || []);

  useEffect(() => {
    if (settings?.mapEmbedUrl) {
      setMapUrlInput(settings.mapEmbedUrl);
    }
    if (settings?.heroImages) {
      setHeroImages(settings.heroImages);
    }
  }, [settings]);

  const handleUploadHeroImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const result = reader.result as string;
        const updated = [...heroImages, result];
        setHeroImages(updated);
        try {
          await fetch('/api/settings', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mapEmbedUrl: mapUrlInput, heroImages: updated })
          });
          alert('Hero banner image uploaded and added successfully!');
          onDataUpdated();
        } catch (err) {
          console.error(err);
          alert('Failed to upload hero image.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteHeroImage = async (index: number) => {
    try {
      const updated = heroImages.filter((_, idx) => idx !== index);
      setHeroImages(updated);
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mapEmbedUrl: mapUrlInput, heroImages: updated })
      });
      alert('Hero banner image removed successfully!');
      onDataUpdated();
    } catch (err) {
      console.error(err);
      alert('Failed to remove hero image.');
    }
  };

  const handleReplaceHeroImage = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const result = reader.result as string;
        const updated = [...heroImages];
        updated[index] = result;
        setHeroImages(updated);
        try {
          await fetch('/api/settings', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mapEmbedUrl: mapUrlInput, heroImages: updated })
          });
          alert('Hero banner image replaced successfully!');
          onDataUpdated();
        } catch (err) {
          console.error(err);
          alert('Failed to replace hero image.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // New Service Form State
  const [newService, setNewService] = useState({
    title: '',
    shortDescription: '',
    description: '',
    duration: '3 - 5 Hours',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1200'
  });

  // New Blog Form State
  const [newBlog, setNewBlog] = useState({
    title: '',
    category: 'Home Cleaning Tips',
    excerpt: '',
    content: '',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1200'
  });



  // New Testimonial Form State
  const [newTestimonial, setNewTestimonial] = useState({
    name: '',
    location: 'Surat',
    rating: 5,
    comment: ''
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password: password.trim() })
      });
      const data = await res.json();
      if (data.success) {
        setIsLoggedIn(true);
        setError('');
      } else {
        setError('Invalid credentials. Check email & password.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    }
  };

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        await onDataUpdated();
        alert(`Booking ${id} status updated to ${status}!`);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update booking status.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        await onDataUpdated();
        alert('Inquiry deleted successfully.');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to delete inquiry.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mapEmbedUrl: mapUrlInput })
      });
      const data = await res.json();
      if (data.success) {
        await onDataUpdated();
        alert('Google Maps address settings updated successfully!');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update settings.');
    }
  };

  const exportBookingsToCSV = () => {
    const headers = ['Booking ID', 'Service', 'Property Type', 'Property Size', 'Rooms', 'Date', 'Time', 'Customer Name', 'Phone', 'Email', 'Address', 'Status', 'Created At'];
    const rows = bookings.map(b => [
      b.id,
      `"${b.service}"`,
      `"${b.propertyType}"`,
      `"${b.propertySize}"`,
      `"${b.rooms}"`,
      b.date,
      b.time,
      `"${b.name}"`,
      `"${b.phone}"`,
      `"${b.email}"`,
      `"${b.address.replace(/"/g, '""')}"`,
      b.status,
      b.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `HD_Bookings_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportInquiriesToCSV = () => {
    const headers = ['Inquiry ID', 'Customer Name', 'Phone', 'Email', 'Service', 'Message', 'Created At'];
    const rows = inquiries.map(i => [
      i.id,
      `"${i.name}"`,
      `"${i.phone}"`,
      `"${i.email}"`,
      `"${i.service}"`,
      `"${i.message.replace(/"/g, '""')}"`,
      i.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `HD_Inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'newService' | 'editService' | 'newBlog' | 'editBlog') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (type === 'newService') setNewService({ ...newService, image: result });
        else if (type === 'editService' && editingService) setEditingService({ ...editingService, image: result });
        else if (type === 'newBlog') setNewBlog({ ...newBlog, image: result });
        else if (type === 'editBlog' && editingBlog) setEditingBlog({ ...editingBlog, image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newService,
          benefits: ['Professional deep cleaning', 'Eco-safe products', 'Trained cleaners'],
          process: ['Inspection', 'Cleaning', 'Final check'],
          inclusions: ['Dusting', 'Scrubbing', 'Sanitization'],
          faq: [{ q: 'How long does it take?', a: 'Typically 3-4 hours.' }]
        })
      });
      const data = await res.json();
      if (data.success) {
        setNewService({
          title: '',
          shortDescription: '',
          description: '',
          duration: '3 - 5 Hours',
          image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1200'
        });
        await onDataUpdated();
        alert('Service published successfully!');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to publish service.');
    }
  };

  const handleUpdateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    try {
      const res = await fetch(`/api/services/${editingService.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingService)
      });
      const data = await res.json();
      if (data.success) {
        setEditingService(null);
        await onDataUpdated();
        alert('Service updated successfully!');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update service.');
    }
  };

  const handleDeleteService = async (id: string) => {
    try {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        await onDataUpdated();
        alert('Service deleted successfully.');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to delete service.');
    }
  };

  const handleAddBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBlog)
      });
      const data = await res.json();
      if (data.success) {
        setNewBlog({
          title: '',
          category: 'Home Cleaning Tips',
          excerpt: '',
          content: '',
          image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1200'
        });
        await onDataUpdated();
        alert('Blog article published successfully!');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to publish blog.');
    }
  };

  const handleUpdateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;
    try {
      const res = await fetch(`/api/blogs/${editingBlog.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingBlog)
      });
      const data = await res.json();
      if (data.success) {
        setEditingBlog(null);
        await onDataUpdated();
        alert('Blog updated successfully!');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update blog.');
    }
  };

  const handleDeleteBlog = async (id: string) => {
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        await onDataUpdated();
        alert('Blog deleted successfully.');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to delete blog.');
    }
  };



  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTestimonial)
      });
      const data = await res.json();
      if (data.success) {
        setNewTestimonial({
          name: '',
          location: 'Surat',
          rating: 5,
          comment: ''
        });
        await onDataUpdated();
        alert('Testimonial published successfully!');
      } else {
        alert('Failed to publish testimonial.');
      }
    } catch (err) {
      console.error(err);
      alert('Error publishing testimonial.');
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        await onDataUpdated();
        alert('Testimonial deleted successfully.');
      } else {
        alert('Failed to delete testimonial.');
      }
    } catch (err) {
      console.error(err);
      alert('Error deleting testimonial.');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col min-h-[80vh] items-center justify-center bg-slate-50 px-4">
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200 w-full max-w-md">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Login</h1>
            <p className="text-slate-500 text-xs mt-1">H&D House Cleaning Services CMS</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3.5 rounded-xl mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Admin Email ID</label>
              <input
                type="text"
                required
                placeholder="h.dcleaningservice2026@gmail.com"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
              />
            </div>
            <button
              type="submit"
              className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl shadow-lg transition-all text-sm"
            >
              Login to Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-100 text-slate-800">
      {/* Top Navbar */}
      <header className="bg-slate-900 text-white py-4 px-8 shadow-md flex justify-between items-center">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-blue-400" />
          <h1 className="text-lg font-bold">H&D Admin Dashboard</h1>
        </div>
        <button
          onClick={() => setIsLoggedIn(false)}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 border border-slate-700"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 w-full flex flex-col gap-8">
        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-200">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'bookings' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Calendar className="w-4 h-4" /> Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'inquiries' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Mail className="w-4 h-4" /> Inquiries ({inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'services' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Services ({services.length})
          </button>
          <button
            onClick={() => setActiveTab('blogs')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'blogs' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-4 h-4" /> Blogs ({blogs.length})
          </button>

          <button
            onClick={() => setActiveTab('testimonials')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'testimonials' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Star className="w-4 h-4" /> Testimonials ({testimonials.length})
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'settings' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <SettingsIcon className="w-4 h-4" /> Settings & Map
          </button>
        </div>

        {/* Tab 1: Bookings */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Customer Booking Requests</h2>
                <p className="text-xs text-slate-500">Manage and update status of customer cleaning appointments.</p>
              </div>
              <button
                onClick={exportBookingsToCSV}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow"
              >
                <Download className="w-4 h-4" /> Export Bookings to Excel (CSV)
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs uppercase tracking-wider border-b border-slate-200">
                    <th className="p-4">Ref ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Service</th>
                    <th className="p-4">Property</th>
                    <th className="p-4">Schedule</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50">
                      <td className="p-4 font-mono font-bold text-blue-600">{b.id}</td>
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{b.name}</div>
                        <div className="text-xs text-slate-500">{b.phone}</div>
                      </td>
                      <td className="p-4 font-medium text-slate-800">{b.service}</td>
                      <td className="p-4 text-xs text-slate-600">{b.propertyType} ({b.propertySize})</td>
                      <td className="p-4 text-xs text-slate-600">{b.date} ({b.time})</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 ${
                          b.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                          b.status === 'Completed' ? 'bg-blue-100 text-blue-700' :
                          b.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateBookingStatus(b.id, 'Confirmed')}
                            className="bg-green-50 hover:bg-green-100 text-green-700 px-3 py-1.5 rounded-lg text-xs font-medium"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => updateBookingStatus(b.id, 'Completed')}
                            className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-xs font-medium"
                          >
                            Complete
                          </button>
                          <button
                            onClick={() => updateBookingStatus(b.id, 'Cancelled')}
                            className="bg-red-50 hover:bg-red-100 text-red-700 px-3 py-1.5 rounded-lg text-xs font-medium"
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Inquiries */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Contact Page Inquiries</h2>
                <p className="text-xs text-slate-500">View and manage inquiries submitted from the Contact Us form.</p>
              </div>
              <button
                onClick={exportInquiriesToCSV}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow"
              >
                <Download className="w-4 h-4" /> Export Inquiries to Excel (CSV)
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs uppercase tracking-wider border-b border-slate-200">
                    <th className="p-4">ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Service</th>
                    <th className="p-4">Message</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {inquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-slate-50">
                      <td className="p-4 font-mono font-bold text-blue-600">{inq.id}</td>
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{inq.name}</div>
                        <div className="text-xs text-slate-500">{inq.phone} • {inq.email}</div>
                      </td>
                      <td className="p-4 font-medium text-slate-800">{inq.service}</td>
                      <td className="p-4 text-xs text-slate-600 max-w-xs truncate">{inq.message}</td>
                      <td className="p-4 text-xs text-slate-500">{new Date(inq.createdAt).toLocaleDateString()}</td>
                      <td className="p-4">
                        <button
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-xl transition-colors"
                          title="Delete Inquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Services */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                {editingService ? <Edit className="w-5 h-5 text-blue-600" /> : <Plus className="w-5 h-5 text-blue-600" />}
                {editingService ? 'Edit Service' : 'Add New Service'}
              </h2>
              <form onSubmit={editingService ? handleUpdateService : handleAddService} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Service Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Home Deep Cleaning"
                    value={editingService ? editingService.title : newService.title}
                    onChange={(e) => editingService ? setEditingService({ ...editingService, title: e.target.value }) : setNewService({ ...newService, title: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Upload Service Image</label>
                  <label className="flex-1 cursor-pointer bg-slate-50 border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-4 text-center transition-colors flex flex-col items-center gap-1">
                    <Upload className="w-5 h-5 text-blue-600" />
                    <span className="text-xs text-slate-600 font-medium">Click to upload image file</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, editingService ? 'editService' : 'newService')}
                      className="hidden"
                    />
                  </label>
                  {(editingService ? editingService.image : newService.image) && (
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden mt-2 border">
                      <img src={editingService ? editingService.image : newService.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Short Description</label>
                  <input
                    type="text"
                    required
                    placeholder="Brief summary..."
                    value={editingService ? editingService.shortDescription : newService.shortDescription}
                    onChange={(e) => editingService ? setEditingService({ ...editingService, shortDescription: e.target.value }) : setNewService({ ...newService, shortDescription: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Full Description</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Detailed description..."
                    value={editingService ? editingService.description : newService.description}
                    onChange={(e) => editingService ? setEditingService({ ...editingService, description: e.target.value }) : setNewService({ ...newService, description: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  ></textarea>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm shadow flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" /> {editingService ? 'Update Service' : 'Publish Service'}
                  </button>
                  {editingService && (
                    <button
                      type="button"
                      onClick={() => setEditingService(null)}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold px-4 py-3 rounded-xl text-sm"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white p-6 rounded-3xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Manage Services ({services.length})</h2>
              <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-2">
                {services.map((srv) => (
                  <div key={srv.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200 gap-4">
                    <div className="flex items-center gap-4">
                      <img src={srv.image} alt={srv.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{srv.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-1">{srv.shortDescription}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setEditingService(srv)}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-2.5 rounded-xl transition-colors"
                        title="Edit Service"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteService(srv.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-xl transition-colors"
                        title="Delete Service"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Blogs */}
        {activeTab === 'blogs' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                {editingBlog ? <Edit className="w-5 h-5 text-blue-600" /> : <Plus className="w-5 h-5 text-blue-600" />}
                {editingBlog ? 'Edit Blog Article' : 'Publish New Blog'}
              </h2>
              <form onSubmit={editingBlog ? handleUpdateBlog : handleAddBlog} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Article Title</label>
                  <input
                    type="text"
                    required
                    placeholder="Title..."
                    value={editingBlog ? editingBlog.title : newBlog.title}
                    onChange={(e) => editingBlog ? setEditingBlog({ ...editingBlog, title: e.target.value }) : setNewBlog({ ...newBlog, title: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Upload Blog Image</label>
                  <label className="flex-1 cursor-pointer bg-slate-50 border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-4 text-center transition-colors flex flex-col items-center gap-1">
                    <Upload className="w-5 h-5 text-blue-600" />
                    <span className="text-xs text-slate-600 font-medium">Click to upload image file</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, editingBlog ? 'editBlog' : 'newBlog')}
                      className="hidden"
                    />
                  </label>
                  {(editingBlog ? editingBlog.image : newBlog.image) && (
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden mt-2 border">
                      <img src={editingBlog ? editingBlog.image : newBlog.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Category</label>
                  <select
                    value={editingBlog ? editingBlog.category : newBlog.category}
                    onChange={(e) => editingBlog ? setEditingBlog({ ...editingBlog, category: e.target.value }) : setNewBlog({ ...newBlog, category: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  >
                    <option>Home Cleaning Tips</option>
                    <option>Deep Cleaning Guides</option>
                    <option>Kitchen Cleaning</option>
                    <option>Bathroom Cleaning</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Short Excerpt</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Short summary..."
                    value={editingBlog ? editingBlog.excerpt : newBlog.excerpt}
                    onChange={(e) => editingBlog ? setEditingBlog({ ...editingBlog, excerpt: e.target.value }) : setNewBlog({ ...newBlog, excerpt: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  ></textarea>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Full Content</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Full article content..."
                    value={editingBlog ? editingBlog.content : newBlog.content}
                    onChange={(e) => editingBlog ? setEditingBlog({ ...editingBlog, content: e.target.value }) : setNewBlog({ ...newBlog, content: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  ></textarea>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm shadow flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" /> {editingBlog ? 'Update Article' : 'Publish Article'}
                  </button>
                  {editingBlog && (
                    <button
                      type="button"
                      onClick={() => setEditingBlog(null)}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold px-4 py-3 rounded-xl text-sm"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white p-6 rounded-3xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Manage Blogs ({blogs.length})</h2>
              <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-2">
                {blogs.map((blog) => (
                  <div key={blog.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200 gap-4">
                    <div className="flex items-center gap-4">
                      <img src={blog.image} alt={blog.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{blog.title}</h4>
                        <span className="text-xs text-slate-500">{blog.category}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setEditingBlog(blog)}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-2.5 rounded-xl transition-colors"
                        title="Edit Blog"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteBlog(blog.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-xl transition-colors"
                        title="Delete Blog"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}



        {/* Tab 6: Testimonials */}
        {activeTab === 'testimonials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-600" /> Add New Testimonial
              </h2>
              <form onSubmit={handleAddTestimonial} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Customer Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Patel"
                    value={newTestimonial.name}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Location in Surat</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vesu, Surat"
                    value={newTestimonial.location}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, location: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Rating (1 to 5 Stars)</label>
                  <select
                    value={newTestimonial.rating}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, rating: parseInt(e.target.value) })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  >
                    <option value={5}>5 Stars - Excellent</option>
                    <option value={4}>4 Stars - Very Good</option>
                    <option value={3}>3 Stars - Good</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Review Comment</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Customer feedback..."
                    value={newTestimonial.comment}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, comment: e.target.value })}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm shadow"
                >
                  Publish Testimonial
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white p-6 rounded-3xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Manage Testimonials ({testimonials.length})</h2>
              <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-2">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-amber-500">
                          {[...Array(t.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                          ))}
                        </div>
                        <button
                          onClick={() => handleDeleteTestimonial(t.id)}
                          className="text-red-500 hover:bg-red-100 p-2 rounded-xl transition-colors"
                          title="Delete Testimonial"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-slate-700 text-xs italic mt-2">"{t.comment}"</p>
                    </div>
                    <div className="pt-2 border-t border-slate-200 text-xs flex justify-between">
                      <span className="font-bold text-slate-900">{t.name}</span>
                      <span className="text-slate-500">{t.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 7: Settings & Map */}
        {activeTab === 'settings' && (
          <div className="flex flex-col gap-8 max-w-4xl">
            {/* Hero Banner Images Management */}
            <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Homepage Hero Banner Slider Images</h2>
              <p className="text-xs text-slate-500 mb-6">Upload and manage images for the homepage hero banner autoplay slider.</p>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-slate-700">Upload New Hero Image</label>
                  <label className="cursor-pointer bg-slate-50 border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-6 text-center transition-colors flex flex-col items-center gap-2">
                    <Upload className="w-6 h-6 text-blue-600" />
                    <span className="text-sm text-slate-700 font-medium">Click to upload image file from your device</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadHeroImage}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800 mb-3">Current Slider Images ({heroImages.length})</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {heroImages.map((imgUrl, idx) => (
                      <div key={idx} className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm group h-40 bg-slate-100 flex flex-col justify-between">
                        <img src={imgUrl} alt={`Hero ${idx + 1}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                          <label className="cursor-pointer bg-white hover:bg-slate-100 text-slate-900 px-3 py-1.5 rounded-xl text-xs font-semibold shadow flex items-center gap-1">
                            <Upload className="w-3.5 h-3.5" /> Change
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleReplaceHeroImage(idx, e)}
                              className="hidden"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => handleDeleteHeroImage(idx)}
                            className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-xl shadow transition-colors"
                            title="Delete Image"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Settings */}
            <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Google Maps Embed Settings</h2>
              <p className="text-xs text-slate-500 mb-6">Update the Google Maps iframe embed URL for the Contact Us page.</p>

              <form onSubmit={handleSaveSettings} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Google Maps Embed URL (src iframe attribute)</label>
                  <textarea
                    rows={4}
                    required
                    value={mapUrlInput}
                    onChange={(e) => setMapUrlInput(e.target.value)}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-blue-600"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl text-sm shadow transition-all"
                >
                  Save Google Maps Settings
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
