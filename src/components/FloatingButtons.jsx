import React, { useState } from 'react';
import { Phone, MessageCircle, X, Sparkles, Calendar } from 'lucide-react';
import { doctorProfile } from '../data/mockData';

export default function FloatingButtons({ onOpenBooking }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [showWelcomeMessage, setShowWelcomeMessage] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Welcome popup message for elderly / anxious patients */}
      {showWelcomeMessage && (
        <div className="bg-white text-ayurveda-brown p-3.5 rounded-2xl shadow-xl border border-ayurveda-border max-w-xs animate-slide-up relative mr-1 mb-1">
          <button 
            onClick={() => setShowWelcomeMessage(false)}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-100 text-gray-500 hover:bg-red-100 hover:text-red-600 flex items-center justify-center text-xs font-bold transition-colors shadow-sm"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-ayurveda-green/10 flex items-center justify-center text-ayurveda-green shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-ayurveda-terracotta uppercase tracking-wider">Namaste! 🙏</div>
              <p className="text-xs text-ayurveda-brown/90 mt-1 leading-snug">
                Have questions about Panchakarma or Doshas? Chat with Dr. Khyati's clinic assistant directly on WhatsApp!
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        {/* Quick Booking Floating Action Button */}
        <button
          onClick={() => {
            if (onOpenBooking) onOpenBooking();
          }}
          className="bg-ayurveda-terracotta hover:bg-ayurveda-terracotta-dark text-white p-3.5 rounded-full shadow-warm hover:scale-110 active:scale-95 transition-all flex items-center justify-center group relative"
          title="Book Appointment"
        >
          <Calendar className="w-6 h-6 animate-pulse" />
          <span className="absolute right-full mr-3 bg-ayurveda-brown text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none">
            Book Consultation
          </span>
        </button>

        {/* Click to Call Button */}
        <a
          href={`tel:${doctorProfile.clinic.phone}`}
          className="bg-ayurveda-green hover:bg-ayurveda-green-dark text-white p-3.5 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all flex items-center justify-center group relative"
          title="Call Clinic Reception"
        >
          <Phone className="w-6 h-6 animate-bounce" />
          <span className="absolute right-full mr-3 bg-ayurveda-brown text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none">
            Call Reception: {doctorProfile.clinic.phone}
          </span>
        </a>

        {/* WhatsApp Chat Button */}
        <a
          href={`https://wa.me/${doctorProfile.clinic.whatsapp}?text=Namaste%20Dr.%20Khyati%20Sharma%20Clinic%2C%20I%20would%20like%20to%20inquire%20about%20an%20Ayurvedic%20consultation.`}
          target="_blank"
          rel="noreferrer"
          className="bg-[#25D366] hover:bg-[#1ebd5a] text-white p-4 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group relative ring-4 ring-[#25D366]/30 animate-pulse-gentle"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute right-full mr-3 bg-[#25D366] text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none">
            Chat on WhatsApp
          </span>
        </a>
      </div>

    </div>
  );
}
