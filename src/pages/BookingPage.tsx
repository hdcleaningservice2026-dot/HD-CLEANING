import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, CheckCircle2, ArrowRight, ArrowLeft, Phone, MapPin, User, FileText, Check } from 'lucide-react';
import { Service } from '../types';

interface BookingPageProps {
  services: Service[];
  onBookingSubmitted: () => void;
}

export default function BookingPage({ services, onBookingSubmitted }: BookingPageProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    services: [] as string[],
    propertyType: 'Apartment',
    propertySize: '2 BHK',
    rooms: '3 Rooms + 2 Bathrooms',
    date: '',
    time: '09:00 AM',
    flexible: 'Yes',
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
    agreed: false
  });

  const [submittedBooking, setSubmittedBooking] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const toggleServiceSelection = (srvName: string) => {
    const exists = formData.services.includes(srvName);
    if (exists) {
      setFormData({ ...formData, services: formData.services.filter(s => s !== srvName) });
    } else {
      setFormData({ ...formData, services: [...formData.services, srvName] });
    }
  };

  const handleNext = () => {
    if (step === 1 && formData.services.length === 0) {
      alert('Please select at least one cleaning service.');
      return;
    }
    if (step === 4) {
      if (!formData.name || !formData.phone) {
        alert('Please enter your Full Name and Mobile Number.');
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePrev = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreed) {
      alert('Please agree to the Privacy Policy and Terms & Conditions.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        service: formData.services.join(', ')
      };
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setSubmittedBooking(data.booking);
        onBookingSubmitted();

        // Open WhatsApp with pre-filled message
        const waText = encodeURIComponent(
          `Hello H&D House Cleaning Services,\n\nI have submitted a new cleaning booking request:\nBooking Ref: ${data.booking.id}\nServices: ${formData.services.join(', ')}\nProperty: ${formData.propertyType} (${formData.propertySize})\nPreferred Date: ${formData.date} at ${formData.time}\nName: ${formData.name}\nPhone: ${formData.phone}\nAddress: ${formData.address}`
        );
        window.open(`https://wa.me/917383968674?text=${waText}`, '_blank');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const availableServicesList = [
    'Home Deep Cleaning',
    'Kitchen Deep Cleaning',
    'Bathroom Deep Cleaning',
    'Sofa Cleaning',
    'Carpet Cleaning',
    'Office Cleaning',
    'Commercial Cleaning',
    'Full House Cleaning',
    'Other'
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2 block">Easy Appointment</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Book Your Cleaning Service in Surat
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Select one or multiple cleaning services, and our team will contact you to discuss your cleaning requirements and availability.
          </p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          {submittedBooking ? (
            <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-slate-200 text-center flex flex-col items-center gap-6 animate-fadeIn">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Booking Request Submitted!</h2>
              <p className="text-slate-600 max-w-lg text-sm sm:text-base leading-relaxed">
                Thank you, <span className="font-semibold text-slate-800">{submittedBooking.name}</span>. Your booking reference number is <span className="font-bold text-blue-600">{submittedBooking.id}</span>. Our team has received your request and will contact you shortly to confirm your schedule.
              </p>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 w-full max-w-md text-left text-sm flex flex-col gap-3">
                <div className="flex justify-between">
                  <span className="text-slate-500">Services:</span>
                  <span className="font-bold text-slate-800">{submittedBooking.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Property:</span>
                  <span className="font-bold text-slate-800">{submittedBooking.propertyType} ({submittedBooking.propertySize})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Preferred Date:</span>
                  <span className="font-bold text-slate-800">{submittedBooking.date} ({submittedBooking.time})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Phone:</span>
                  <span className="font-bold text-slate-800">{submittedBooking.phone}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <a
                  href={`https://wa.me/917383968674?text=Hello%20H%26D%20House%20Cleaning%2C%20checking%20my%20booking%20ref%20${submittedBooking.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md text-sm flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" /> Open WhatsApp Chat
                </a>
                <Link
                  to="/"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md text-sm"
                >
                  Return to Home
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
              {/* Progress Steps Header */}
              <div className="bg-slate-900 text-white p-6 sm:p-8 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">Step {step} of 5</span>
                  <h2 className="text-xl sm:text-2xl font-bold">
                    {step === 1 && 'Select Cleaning Service'}
                    {step === 2 && 'Property Details'}
                    {step === 3 && 'Schedule & Timing'}
                    {step === 4 && 'Customer Details'}
                    {step === 5 && 'Review & Confirm'}
                  </h2>
                </div>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div
                      key={s}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        step === s
                          ? 'bg-blue-600 text-white shadow-lg scale-110'
                          : step > s
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6 sm:p-10 flex flex-col gap-8">
                {/* Step 1: Multi-Select Services (No auto-selection) */}
                {step === 1 && (
                  <div className="flex flex-col gap-6 animate-fadeIn">
                    <label className="text-base font-bold text-slate-900">Choose one or multiple cleaning services you need:</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {availableServicesList.map((srvName) => {
                        const isSelected = formData.services.includes(srvName);
                        return (
                          <div
                            key={srvName}
                            onClick={() => toggleServiceSelection(srvName)}
                            className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                              isSelected
                                ? 'border-blue-600 bg-blue-50/60 shadow-md'
                                : 'border-slate-200 hover:border-slate-300 bg-white'
                            }`}
                          >
                            <span className="font-semibold text-slate-800 text-sm">{srvName}</span>
                            <div className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${
                              isSelected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white'
                            }`}>
                              {isSelected && <Check className="w-4 h-4" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Property Details */}
                {step === 2 && (
                  <div className="flex flex-col gap-6 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-900">Property Type</label>
                        <select
                          value={formData.propertyType}
                          onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                          className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                        >
                          <option>Apartment</option>
                          <option>Independent House</option>
                          <option>Villa</option>
                          <option>Office</option>
                          <option>Shop</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-900">Property Size</label>
                        <select
                          value={formData.propertySize}
                          onChange={(e) => setFormData({ ...formData, propertySize: e.target.value })}
                          className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                        >
                          <option>1 BHK</option>
                          <option>2 BHK</option>
                          <option>3 BHK</option>
                          <option>4 BHK</option>
                          <option>Custom / Office Space</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-900">Number of Rooms / Bathrooms</label>
                      <input
                        type="text"
                        placeholder="e.g. 3 Rooms + 2 Bathrooms"
                        value={formData.rooms}
                        onChange={(e) => setFormData({ ...formData, rooms: e.target.value })}
                        className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: Schedule */}
                {step === 3 && (
                  <div className="flex flex-col gap-6 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-900">Preferred Date *</label>
                        <input
                          type="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-900">Preferred Time Slot</label>
                        <select
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                        >
                          <option>09:00 AM - 12:00 PM</option>
                          <option>12:00 PM - 03:00 PM</option>
                          <option>03:00 PM - 06:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-900">Flexible Scheduling?</label>
                      <select
                        value={formData.flexible}
                        onChange={(e) => setFormData({ ...formData, flexible: e.target.value })}
                        className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                      >
                        <option>Yes, flexible by a few hours</option>
                        <option>No, strict timing preferred</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 4: Customer Details */}
                {step === 4 && (
                  <div className="flex flex-col gap-6 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-900">Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-900">Mobile Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-900">Email Address</label>
                      <input
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-900">Full Property Address in Surat *</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="House/Flat No, Society, Area, Surat"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600"
                      ></textarea>
                    </div>
                  </div>
                )}

                {/* Step 5: Confirmation */}
                {step === 5 && (
                  <div className="flex flex-col gap-6 animate-fadeIn">
                    <h3 className="text-lg font-bold text-slate-900 border-b pb-3">Review Your Booking Summary</h3>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="sm:col-span-2">
                        <span className="text-slate-500 block text-xs">Selected Services:</span>
                        <span className="font-bold text-blue-600 text-base">{formData.services.join(', ') || 'None selected'}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-xs">Property Type & Size:</span>
                        <span className="font-bold text-slate-800">{formData.propertyType} ({formData.propertySize})</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-xs">Preferred Schedule:</span>
                        <span className="font-bold text-slate-800">{formData.date || 'Not specified'} ({formData.time})</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-xs">Contact Person:</span>
                        <span className="font-bold text-slate-800">{formData.name} ({formData.phone})</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-slate-500 block text-xs">Service Address:</span>
                        <span className="font-bold text-slate-800">{formData.address || 'Surat'}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <input
                        type="checkbox"
                        id="agree"
                        required
                        checked={formData.agreed}
                        onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                        className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                      />
                      <label htmlFor="agree" className="text-xs sm:text-sm text-slate-700">
                        I agree to the <Link to="/privacy-policy" target="_blank" className="text-blue-600 underline">Privacy Policy</Link> and <Link to="/terms-and-conditions" target="_blank" className="text-blue-600 underline">Terms & Conditions</Link>.
                      </label>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex flex-row items-center justify-between pt-6 border-t border-slate-200 gap-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-5 sm:px-6 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 active:scale-95"
                    >
                      <ArrowLeft className="w-4 h-4" /> Previous
                    </button>
                  ) : (
                    <div></div>
                  )}

                  {step < 5 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 sm:px-8 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md ml-auto active:scale-95"
                    >
                      <span>Next Step</span> <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 sm:px-8 py-3.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg ml-auto active:scale-95"
                    >
                      <span>{loading ? 'Submitting...' : 'Submit Booking Request'}</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
