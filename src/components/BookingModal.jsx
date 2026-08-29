import React, { useState } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, Sparkles, MapPin, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { treatments, doctorProfile } from '../data/mockData';

export default function BookingModal({ isOpen, onClose, preselectedTreatment }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: 'Morning (10:00 AM – 1:00 PM)',
    reason: preselectedTreatment ? preselectedTreatment.title : 'General Nadi Pariksha & Consultation',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const timeSlots = [
    'Morning (10:00 AM – 1:00 PM)',
    'Afternoon (1:00 PM – 4:00 PM)',
    'Evening (4:30 PM – 7:30 PM)'
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required for patient registry';
    if (!formData.phone.trim() || formData.phone.length < 10) newErrors.phone = 'Please enter a valid 10-digit mobile number';
    if (!formData.date) newErrors.date = 'Please select your preferred appointment date';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate celebratory confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C1682A', '#D9A441', '#4A5D3A', '#FAF3E7']
      });
    } catch (err) {
      console.log('Confetti error:', err);
    }

    const randomId = 'PV-' + Math.floor(100000 + Math.random() * 900000);
    setBookingId(randomId);
    setIsSubmitted(true);

    // Launch WhatsApp text message with all consultation details
    const textMsg = `Namaste Nisarg Ayurveda Clinic,\n\nI would like to book a consultation (ID: ${randomId}).\n\n*Patient Name:* ${formData.name}\n*Mobile / WhatsApp:* ${formData.phone}\n*Preferred Date:* ${formData.date}\n*Time Slot:* ${formData.time}\n*Reason:* ${formData.reason}${formData.notes ? `\n*Notes / Symptoms:* ${formData.notes}` : ''}\n\nPlease confirm my appointment slot. Dhanyavad! 🙏`;
    const whatsappUrl = `https://wa.me/${doctorProfile.clinic.whatsapp}?text=${encodeURIComponent(textMsg)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ayurveda-brown/70 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#FAF3E7] rounded-3xl shadow-2xl border border-ayurveda-border overflow-hidden my-8">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-ayurveda-terracotta via-[#A8551E] to-ayurveda-brown p-6 md:p-8 text-ayurveda-ivory flex items-center justify-between relative">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-ayurveda-saffron shadow-sm">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-ayurveda-ivory">
                {isSubmitted ? 'Appointment Confirmed!' : 'Book Ayurvedic Consultation'}
              </h2>
              <p className="text-xs md:text-sm text-ayurveda-ivory/80 mt-0.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-ayurveda-saffron" />
                <span>With {doctorProfile.name} • {doctorProfile.clinic.name}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-ayurveda-ivory transition-colors focus:outline-none"
            aria-label="Close Booking Modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8">
          {isSubmitted ? (
            /* Success State */
            <div className="text-center py-6 space-y-6 animate-slide-up">
              <div className="w-20 h-20 bg-ayurveda-green/10 text-ayurveda-green rounded-full flex items-center justify-center mx-auto shadow-sm ring-8 ring-ayurveda-green/5">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              
              <div className="space-y-2">
                <span className="px-3 py-1 bg-ayurveda-saffron/30 text-ayurveda-brown rounded-full text-xs font-bold uppercase tracking-wider">
                  Confirmation Code: {bookingId}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-ayurveda-brown">
                  Dhanyavad, {formData.name}!
                </h3>
                <p className="text-sm md:text-base text-ayurveda-muted max-w-md mx-auto leading-relaxed">
                  Your appointment request for <strong className="text-ayurveda-terracotta">{formData.reason}</strong> has been formulated and sent to Dr. Khyati's clinic via <strong className="text-[#25D366]">WhatsApp</strong>! We have pre-filled all your booking options.
                </p>
              </div>

              {/* What Happens Next Card */}
              <div className="bg-ayurveda-card p-5 rounded-2xl border border-ayurveda-border/60 text-left max-w-lg mx-auto space-y-3">
                <h4 className="font-serif font-bold text-base text-ayurveda-brown flex items-center gap-2 border-b border-ayurveda-border/40 pb-2">
                  <Sparkles className="w-4 h-4 text-ayurveda-terracotta" /> What happens next?
                </h4>
                <ul className="space-y-2 text-xs md:text-sm text-ayurveda-brown/80 list-disc list-inside">
                  <li>Our reception assistant will call you within 2 hours to confirm your time slot.</li>
                  <li>Please avoid eating a heavy meal 2 hours prior to Nadi Pariksha (pulse examination).</li>
                  <li>Bring any recent blood reports or medical scans if applicable.</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                <a
                  href={`https://wa.me/${doctorProfile.clinic.whatsapp}?text=Namaste%20Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center%20Clinic%2C%20I%20have%20booked%20an%20appointment%20%28ID%3A%20${bookingId}%29%20for%20${formData.date}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebd5a] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Open WhatsApp Chat Now (if popup blocked)</span>
                </a>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto bg-ayurveda-brown text-ayurveda-ivory px-6 py-3 rounded-xl font-semibold text-sm shadow-md hover:bg-ayurveda-terracotta transition-all"
                >
                  Done & Return to Site
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">
                    Full Patient Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 w-4 h-4 text-ayurveda-muted" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rajesh Sharma"
                      className={`w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border ${
                        errors.name ? 'border-red-500 ring-2 ring-red-100' : 'border-ayurveda-border focus:border-ayurveda-terracotta'
                      } text-sm text-ayurveda-brown focus:outline-none transition-all shadow-sm`}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-red-600 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3"/>{errors.name}</p>}
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">
                    Mobile / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3 w-4 h-4 text-ayurveda-muted" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9427106247"
                      className={`w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border ${
                        errors.phone ? 'border-red-500 ring-2 ring-red-100' : 'border-ayurveda-border focus:border-ayurveda-terracotta'
                      } text-sm text-ayurveda-brown focus:outline-none transition-all shadow-sm`}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-600 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3"/>{errors.phone}</p>}
                </div>

                {/* Preferred Date */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">
                    Preferred Visit Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className={`w-full px-4 py-2.5 bg-white rounded-xl border ${
                        errors.date ? 'border-red-500 ring-2 ring-red-100' : 'border-ayurveda-border focus:border-ayurveda-terracotta'
                      } text-sm text-ayurveda-brown focus:outline-none transition-all shadow-sm`}
                    />
                  </div>
                  {errors.date && <p className="text-xs text-red-600 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3"/>{errors.date}</p>}
                </div>

              </div>

              {/* Time Slot Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-2">
                  Preferred Time Slot
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {timeSlots.map((slot, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setFormData({ ...formData, time: slot })}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                        formData.time === slot
                          ? 'bg-ayurveda-terracotta text-ayurveda-ivory border-ayurveda-terracotta shadow-sm'
                          : 'bg-white text-ayurveda-brown border-ayurveda-border hover:border-ayurveda-terracotta'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{slot}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Reason for Visit Dropdown */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">
                  Reason for Consultation / Therapy *
                </label>
                <select
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white rounded-xl border border-ayurveda-border text-sm text-ayurveda-brown focus:outline-none focus:border-ayurveda-terracotta shadow-sm"
                >
                  <option value="General Nadi Pariksha & Consultation">🌿 General Nadi Pariksha (Pulse Diagnosis) & Consultation</option>
                  {treatments.map((t) => (
                    <option key={t.id} value={t.title}>✨ {t.title} ({t.duration})</option>
                  ))}
                  <option value="Post-Dosha Quiz Lifestyle Review">💫 Dosha Quiz Result Assessment & Lifestyle Roadmap</option>
                  <option value="Other / Chronic Condition Inquiry">🩺 Other Chronic Condition or Senior Health Care</option>
                </select>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">
                  Additional Medical Notes or Symptoms (Optional)
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Tell us briefly about any chronic pain, sleep patterns, or previous treatments..."
                  className="w-full p-3.5 bg-white rounded-xl border border-ayurveda-border text-sm text-ayurveda-brown focus:outline-none focus:border-ayurveda-terracotta shadow-sm"
                ></textarea>
              </div>

              {/* Submit Button & Info Footer */}
              <div className="pt-2 border-t border-ayurveda-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-ayurveda-muted">
                  <MapPin className="w-4 h-4 text-ayurveda-terracotta shrink-0" />
                  <span>Sagrampura, Surat Clinic • 100% Confidential Care</span>
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-gradient-to-r from-[#25D366] to-[#1ebd5a] text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-warm hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 animate-pulse" />
                  <span>Confirm & Book via WhatsApp</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
