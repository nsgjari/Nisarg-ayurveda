import React, { useState } from 'react';
import { Leaf, MapPin, Phone, Mail, Clock, Send, Heart, ShieldCheck, Award, Calendar } from 'lucide-react';
import { doctorProfile } from '../data/mockData';

export default function Footer({ setCurrentPage, onOpenBooking }) {

  return (
    <footer className="bg-ayurveda-brown text-ayurveda-ivory pt-16 pb-12 relative overflow-hidden">
      {/* Decorative background mandala */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-ayurveda-saffron/10 pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full border border-ayurveda-terracotta/10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Top Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-ayurveda-border/20">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="p-3 rounded-lg bg-ayurveda-terracotta/20 text-ayurveda-saffron">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-ayurveda-ivory">BAMS Qualified Doctor</h4>
              <p className="text-xs text-ayurveda-ivory/70 mt-1">16+ Years of classical Nadi Pariksha and Panchakarma expertise from Gujarat Ayurveda University.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="p-3 rounded-lg bg-ayurveda-green/20 text-ayurveda-green-light">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-ayurveda-ivory">100% Organic Herbs</h4>
              <p className="text-xs text-ayurveda-ivory/70 mt-1">Authentic herbal oils, ghees, and decoctions free from heavy metals or harmful synthetic chemicals.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="p-3 rounded-lg bg-ayurveda-saffron/20 text-ayurveda-saffron">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-ayurveda-ivory">Root-Cause Healing</h4>
              <p className="text-xs text-ayurveda-ivory/70 mt-1">We do not just treat symptoms—we restore your Agni (digestion) and Dosha balance for lifelong vitality.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          
          {/* Col 1: Clinic Intro (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-ayurveda-terracotta flex items-center justify-center text-ayurveda-ivory shadow-md">
                <Leaf className="w-5 h-5 transform -rotate-12" />
              </div>
              <span className="font-serif text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-ayurveda-ivory break-words">
                Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center <span className="text-ayurveda-saffron text-base font-normal">Ayurveda</span>
              </span>
            </div>
            <p className="text-sm text-ayurveda-ivory/80 leading-relaxed pr-4">
              {doctorProfile.shortBio}
            </p>
            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-ayurveda-saffron block mb-2">Connect With Clinic</span>
              <div className="flex items-center gap-3">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-ayurveda-terracotta transition-colors text-ayurveda-ivory">
                  <span className="text-xs font-bold">IG</span>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-ayurveda-terracotta transition-colors text-ayurveda-ivory">
                  <span className="text-xs font-bold">FB</span>
                </a>
                <a href={`https://wa.me/${doctorProfile.clinic.whatsapp}`} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors">
                  <span className="text-xs font-bold">WA</span>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors text-ayurveda-ivory">
                  <span className="text-xs font-bold">YT</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-base font-semibold text-ayurveda-saffron border-b border-ayurveda-saffron/30 pb-2">Explore</h4>
            <ul className="space-y-2.5 text-sm text-ayurveda-ivory/80">
              <li>
                <button onClick={() => { setCurrentPage('home'); window.scrollTo(0,0); }} className="hover:text-ayurveda-saffron transition-colors flex items-center gap-1.5">
                  <span className="text-ayurveda-terracotta">›</span> Home
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('about'); window.scrollTo(0,0); }} className="hover:text-ayurveda-saffron transition-colors flex items-center gap-1.5">
                  <span className="text-ayurveda-terracotta">›</span> About Dr. Khyati
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('treatments'); window.scrollTo(0,0); }} className="hover:text-ayurveda-saffron transition-colors flex items-center gap-1.5">
                  <span className="text-ayurveda-terracotta">›</span> Panchakarma & Therapies
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('testimonials'); window.scrollTo(0,0); }} className="hover:text-ayurveda-saffron transition-colors flex items-center gap-1.5">
                  <span className="text-ayurveda-terracotta">›</span> Patient Stories
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('blog'); window.scrollTo(0,0); }} className="hover:text-ayurveda-saffron transition-colors flex items-center gap-1.5">
                  <span className="text-ayurveda-terracotta">›</span> Ayurvedic Journal
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('dosha-quiz'); window.scrollTo(0,0); }} className="hover:text-ayurveda-saffron transition-colors font-semibold text-ayurveda-saffron flex items-center gap-1.5">
                  <span>✨</span> Free Dosha Quiz
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Clinic Timings & Location (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-semibold text-ayurveda-saffron border-b border-ayurveda-saffron/30 pb-2">Clinic Hours & Visit</h4>
            <div className="space-y-3 text-xs md:text-sm text-ayurveda-ivory/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-ayurveda-terracotta shrink-0 mt-1" />
                <span>{doctorProfile.clinic.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-ayurveda-terracotta shrink-0 mt-0.5" />
                <span>{doctorProfile.clinic.phone} (Reception & Booking)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-ayurveda-saffron shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {doctorProfile.clinic.hours.map((h, i) => (
                    <div key={i}>
                      <span className="font-semibold text-ayurveda-ivory">{h.days}:</span> {h.time}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Priority Booking & Help (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-base font-semibold text-ayurveda-saffron border-b border-ayurveda-saffron/30 pb-2">Instant Booking</h4>
            <p className="text-xs text-ayurveda-ivory/80 leading-relaxed">
              Experience authentic Vedic healing in Surat. Book your Nadi Pariksha or Garbh Sanskar session directly via WhatsApp.
            </p>
            <div className="pt-2 space-y-3">
              <button
                onClick={() => { if (onOpenBooking) onOpenBooking(); else setCurrentPage('contact'); }}
                className="w-full py-3 px-4 bg-gradient-to-r from-[#25D366] to-[#1ebd5a] text-white font-bold rounded-xl text-sm shadow-md hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book via WhatsApp Now</span>
              </button>
              <button
                onClick={() => { setCurrentPage('dosha-quiz'); window.scrollTo(0,0); }}
                className="w-full py-2.5 px-4 bg-white/10 hover:bg-white/20 text-ayurveda-ivory font-semibold rounded-xl text-xs transition-all text-center border border-white/10 flex items-center justify-center gap-1.5"
              >
                <span>✨</span> Take Free Dosha Quiz
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 border-t border-ayurveda-border/20 flex flex-col md:flex-row items-center justify-between text-xs text-ayurveda-ivory/60 gap-4">
          <p className="text-center md:text-left max-w-2xl">
            <strong className="text-ayurveda-ivory/80">Medical Disclaimer:</strong> The information provided on this website is for educational and Ayurvedic lifestyle guidance. It is not intended as a substitute for professional medical advice, diagnosis, or emergency treatment. Always consult Dr. Khyati Jariwala or your healthcare provider before starting any Panchakarma cleanse.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <span>© 2026 Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center. All rights reserved.</span>
            <span className="flex items-center gap-1">Crafted with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> for Ayurveda</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
