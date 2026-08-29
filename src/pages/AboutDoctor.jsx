import React from 'react';
import { Award, ShieldCheck, Heart, Leaf, CheckCircle2, Calendar, BookOpen, Sparkles, MapPin } from 'lucide-react';
import { doctorProfile } from '../data/mockData';

export default function AboutDoctor({ onOpenBooking }) {
  return (
    <div className="space-y-20 md:space-y-28 pb-20 pt-28 md:pt-32">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-ayurveda-brown via-[#4A3525] to-ayurveda-terracotta text-ayurveda-ivory rounded-3xl p-8 md:p-14 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full border border-ayurveda-saffron/10 pointer-events-none -mr-20 -mt-20"></div>
          
          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-ayurveda-saffron/20 text-ayurveda-saffron text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" /> BAMS Qualified Physician
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ayurveda-ivory leading-tight">
              About {doctorProfile.name}
            </h1>
            <p className="text-base sm:text-lg text-ayurveda-ivory/80 leading-relaxed font-serif italic">
              "{doctorProfile.tagline}" — {doctorProfile.title}
            </p>
          </div>
        </div>
      </section>

      {/* Main Bio & Qualifications Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Sticky Portrait & Stats Card (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-ayurveda-card relative">
              <img 
                src="/images/doctor.jpg" 
                alt={doctorProfile.name} 
                className="w-full h-96 sm:h-[450px] object-cover object-top"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ayurveda-brown via-ayurveda-brown/80 to-transparent p-6 text-ayurveda-ivory">
                <h3 className="font-serif text-2xl font-bold">{doctorProfile.name}</h3>
                <p className="text-xs font-semibold text-ayurveda-saffron mt-0.5">{doctorProfile.credentials}</p>
                <div className="flex items-center gap-2 text-xs text-ayurveda-ivory/80 mt-2">
                  <MapPin className="w-3.5 h-3.5 text-ayurveda-terracotta" />
                  <span className="break-words">Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center, Sagrampura, Surat</span>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {doctorProfile.stats.map((stat, i) => (
                <div key={i} className="bg-ayurveda-card p-4 rounded-2xl border border-ayurveda-border/60 text-center shadow-sm">
                  <div className="font-serif font-extrabold text-2xl text-ayurveda-terracotta">{stat.value}</div>
                  <div className="text-xs font-semibold text-ayurveda-brown mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onOpenBooking()}
              className="w-full bg-gradient-to-r from-ayurveda-terracotta to-[#A8551E] text-ayurveda-ivory py-4 rounded-2xl font-bold text-base shadow-warm hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment with Dr. Khyati</span>
            </button>
          </div>

          {/* Right Detailed Bio & Certifications (7 cols) */}
          <div className="lg:col-span-7 space-y-10">
            
            <div className="bg-ayurveda-card p-8 md:p-10 rounded-3xl border border-ayurveda-border/60 shadow-card space-y-6">
              <div className="flex items-center gap-3 border-b border-ayurveda-border/40 pb-4">
                <Leaf className="w-6 h-6 text-ayurveda-green" />
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-ayurveda-brown">Clinical Background & Education</h2>
              </div>
              
              <div className="space-y-4 text-sm sm:text-base text-ayurveda-brown/80 leading-relaxed font-sans">
                {doctorProfile.fullBio.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* My Approach to Ayurveda */}
            <div className="bg-gradient-to-br from-ayurveda-cream to-[#FAF3E7] p-8 md:p-10 rounded-3xl border border-ayurveda-border shadow-card space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-ayurveda-saffron/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              
              <div className="flex items-center gap-3 border-b border-ayurveda-border/60 pb-4">
                <Heart className="w-6 h-6 text-ayurveda-terracotta" />
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-ayurveda-brown">My Approach to Ayurveda</h2>
              </div>

              <p className="text-sm sm:text-base text-ayurveda-brown/90 leading-relaxed italic font-serif bg-white/60 p-6 rounded-2xl border border-ayurveda-border/40">
                "{doctorProfile.philosophy}"
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/80 border border-ayurveda-border/40">
                  <CheckCircle2 className="w-5 h-5 text-ayurveda-green shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif font-bold text-sm text-ayurveda-brown">Nadi Pariksha (Pulse Diagnosis)</h4>
                    <p className="text-xs text-ayurveda-muted mt-0.5">Detects subtle organ imbalances before physical symptoms erupt.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/80 border border-ayurveda-border/40">
                  <CheckCircle2 className="w-5 h-5 text-ayurveda-green shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif font-bold text-sm text-ayurveda-brown">No Harsh Chemicals</h4>
                    <p className="text-xs text-ayurveda-muted mt-0.5">100% natural herbal decoctions, therapeutic oils, and dietary resets.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications & Affiliations */}
            <div className="bg-ayurveda-card p-8 md:p-10 rounded-3xl border border-ayurveda-border/60 shadow-card space-y-6">
              <div className="flex items-center gap-3 border-b border-ayurveda-border/40 pb-4">
                <Award className="w-6 h-6 text-ayurveda-saffron" />
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-ayurveda-brown">Certifications & Affiliations</h2>
              </div>

              <ul className="space-y-3.5">
                {doctorProfile.certifications.map((cert, idx) => (
                  <li key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF3E7] border border-ayurveda-border/50 text-sm font-semibold text-ayurveda-brown">
                    <span className="w-2 h-2 rounded-full bg-ayurveda-terracotta shrink-0"></span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* Clinic Photo Gallery */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-ayurveda-green uppercase tracking-widest block mb-2">Serene Healing Space</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ayurveda-brown">
            A Glimpse Inside Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center
          </h2>
          <p className="text-sm text-ayurveda-muted mt-2">
            Immaculate hygiene, soothing Vedic chants, and authentic brass Panchakarma equipment in Sagrampura, Surat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-white group relative h-72">
            <img src="/images/doctor.jpg" alt="Consultation Room" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
              <span className="text-white font-serif font-bold text-lg">Nadi Pariksha Consultation Suite</span>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-white group relative h-72">
            <img src="/images/panchakarma.jpg" alt="Panchakarma Therapy Room" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
              <span className="text-white font-serif font-bold text-lg">Classical Shirodhara & Abhyanga Room</span>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-white group relative h-72">
            <img src="/images/herbs.jpg" alt="Herbal Dispensary" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
              <span className="text-white font-serif font-bold text-lg">100% Organic Ayurvedic Dispensary</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
