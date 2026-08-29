import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, ExternalLink, Calendar } from 'lucide-react';
import { doctorProfile } from '../data/mockData';

export default function Contact({ onOpenBooking }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }
  };

  return (
    <div className="space-y-16 md:space-y-24 pb-20 pt-28 md:pt-32">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-ayurveda-brown via-[#4E3929] to-ayurveda-terracotta text-ayurveda-ivory rounded-3xl p-8 md:p-14 shadow-xl text-center space-y-4 relative overflow-hidden">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-ayurveda-saffron/20 text-ayurveda-saffron text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" /> Visit Our Sagrampura, Surat Clinic
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ayurveda-ivory leading-tight">
            Contact & Directions
          </h1>
          <p className="text-base sm:text-lg text-ayurveda-ivory/80 max-w-2xl mx-auto font-sans">
            Have questions about a treatment or want to check doctor availability? Our reception team is here to assist you.
          </p>
        </div>
      </section>

      {/* Main Grid: Contact Info & Form */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Clinic Details & Timings (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-ayurveda-card p-6 md:p-8 rounded-3xl border border-ayurveda-border/60 shadow-card space-y-6">
              <h3 className="font-serif text-2xl font-bold text-ayurveda-brown border-b border-ayurveda-border/40 pb-4">
                Clinic Contact Info
              </h3>

              <div className="space-y-5 text-sm">
                
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-ayurveda-terracotta/10 text-ayurveda-terracotta flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-ayurveda-brown">Clinic Location</h4>
                    <p className="text-ayurveda-muted mt-1 leading-relaxed">
                      {doctorProfile.clinic.address}
                    </p>
                    <a
                      href="https://maps.google.com/?q=Saitej+Apartment+Sagrampura+Surat+Gujarat"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-ayurveda-terracotta hover:underline inline-flex items-center gap-1 mt-1.5"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-ayurveda-green/10 text-ayurveda-green flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-ayurveda-brown">Reception & Booking</h4>
                    <p className="text-ayurveda-brown font-semibold mt-1">
                      {doctorProfile.clinic.phone}
                    </p>
                    <p className="text-xs text-ayurveda-muted mt-0.5">Available for voice calls and WhatsApp chat</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-ayurveda-saffron/20 text-ayurveda-saffron flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-ayurveda-brown" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-ayurveda-brown">Email Inquiries</h4>
                    <p className="text-ayurveda-brown font-semibold mt-1">
                      {doctorProfile.clinic.email}
                    </p>
                    <p className="text-xs text-ayurveda-muted mt-0.5">We reply within 24 business hours</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Timings Box */}
            <div className="bg-gradient-to-br from-ayurveda-brown to-[#4E3929] text-ayurveda-ivory p-6 md:p-8 rounded-3xl shadow-lg space-y-4">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <Clock className="w-6 h-6 text-ayurveda-saffron" />
                <h3 className="font-serif text-xl font-bold">Visiting Timings</h3>
              </div>
              <div className="space-y-3 text-xs md:text-sm">
                {doctorProfile.clinic.hours.map((h, i) => (
                  <div key={i} className="flex justify-between items-start border-b border-white/5 pb-2 last:border-0 last:pb-0">
                    <span className="font-semibold text-ayurveda-saffron">{h.days}:</span>
                    <span className="text-right text-ayurveda-ivory/90">{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking()}
                  className="w-full bg-ayurveda-saffron hover:bg-white text-ayurveda-brown font-bold py-3 rounded-xl text-xs sm:text-sm transition-all text-center flex items-center justify-center gap-2 shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Nadi Pariksha Now</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form & Map Visual (7 cols) */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Contact Form */}
            <div className="bg-ayurveda-card p-6 sm:p-10 rounded-3xl border border-ayurveda-border shadow-card space-y-6">
              <div className="border-b border-ayurveda-border/60 pb-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ayurveda-brown">Send Us a Message</h2>
                <p className="text-xs sm:text-sm text-ayurveda-muted mt-1">
                  Have a question about diet plans or herb compatibility? Fill out the form below.
                </p>
              </div>

              {submitted ? (
                <div className="bg-ayurveda-green/10 border border-ayurveda-green/30 p-6 rounded-2xl text-center space-y-3 animate-slide-up">
                  <CheckCircle2 className="w-12 h-12 text-ayurveda-green mx-auto" />
                  <h3 className="font-serif font-bold text-xl text-ayurveda-brown">Message Sent Successfully!</h3>
                  <p className="text-xs sm:text-sm text-ayurveda-brown/80 max-w-md mx-auto">
                    Dhanyavad! Our receptionist has received your message and will get back to you via email or phone within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Rajesh Mehta"
                        className="w-full px-4 py-2.5 bg-white rounded-xl border border-ayurveda-border text-sm text-ayurveda-brown focus:outline-none focus:border-ayurveda-terracotta shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="rajesh@example.com"
                        className="w-full px-4 py-2.5 bg-white rounded-xl border border-ayurveda-border text-sm text-ayurveda-brown focus:outline-none focus:border-ayurveda-terracotta shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="9427106247"
                        className="w-full px-4 py-2.5 bg-white rounded-xl border border-ayurveda-border text-sm text-ayurveda-brown focus:outline-none focus:border-ayurveda-terracotta shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">Inquiry Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white rounded-xl border border-ayurveda-border text-sm text-ayurveda-brown focus:outline-none focus:border-ayurveda-terracotta shadow-sm"
                      >
                        <option value="General Inquiry">🌿 General Inquiry</option>
                        <option value="Panchakarma Detox">✨ Panchakarma Detox & Pricing</option>
                        <option value="Online Video Consultation">💻 Online Video Consultation for Outstation Patient</option>
                        <option value="Doctor Availability / Schedule">📅 Doctor Availability / Schedule</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ayurveda-brown mb-1.5">Your Message or Symptoms *</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe how we can assist you..."
                      className="w-full p-4 bg-white rounded-xl border border-ayurveda-border text-sm text-ayurveda-brown focus:outline-none focus:border-ayurveda-terracotta shadow-sm"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-ayurveda-terracotta hover:bg-ayurveda-terracotta-dark text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-warm transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Reception</span>
                  </button>
                </form>
              )}
            </div>

            {/* Embedded Map Visual Placeholder */}
            <div className="bg-ayurveda-card p-6 sm:p-8 rounded-3xl border border-ayurveda-border shadow-card space-y-4">
              <h3 className="font-serif text-xl font-bold text-ayurveda-brown flex items-center gap-2">
                <MapPin className="w-5 h-5 text-ayurveda-terracotta" /> Clinic Landmark & Map Notice
              </h3>
              
              <div className="relative rounded-2xl overflow-hidden h-64 border-2 border-white shadow-inner bg-stone-200 group">
                {/* Visual Map Mockup using our clean styling */}
                <div className="absolute inset-0 bg-[radial-gradient(#C1682A_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#FAF3E7]/90 backdrop-blur-[2px]">
                  <div className="w-12 h-12 rounded-full bg-ayurveda-terracotta text-white flex items-center justify-center shadow-lg animate-bounce mb-2">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-ayurveda-brown">Saitej Apartment, Sagrampura, Surat</h4>
                  <p className="text-xs text-ayurveda-muted max-w-sm mt-1">
                    Located conveniently near Mahalaxmi Mata Temple. Ample parking available for Panchakarma patients.
                  </p>
                  <a
                    href="https://maps.google.com/?q=Saitej+Apartment+Sagrampura+Surat+Gujarat"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 bg-ayurveda-brown text-white px-5 py-2 rounded-xl text-xs font-bold shadow-md hover:bg-ayurveda-terracotta transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
