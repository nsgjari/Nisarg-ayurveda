import React from 'react';
import { Sparkles, Droplets, Apple, Activity, Heart, Smile, Clock, CheckCircle2, ArrowRight, ShieldCheck, Calendar, HelpCircle } from 'lucide-react';
import { treatments } from '../data/mockData';

const iconMap = {
  Sparkles: Sparkles,
  Droplets: Droplets,
  Apple: Apple,
  Activity: Activity,
  Heart: Heart,
  Smile: Smile,
};

export default function Treatments({ onOpenBooking, selectedTreatmentId }) {
  
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-20 md:space-y-28 pb-20 pt-28 md:pt-32">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-ayurveda-terracotta via-[#A8551E] to-ayurveda-saffron text-ayurveda-ivory rounded-3xl p-8 md:p-14 shadow-xl text-center space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full border-8 border-white/10 pointer-events-none -mr-20 -mt-20"></div>
          
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Classical Ayurvedic Medicine
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ayurveda-ivory leading-tight max-w-3xl mx-auto">
            Our Holistic Treatment Protocols
          </h1>
          <p className="text-base sm:text-lg text-ayurveda-ivory/90 max-w-2xl mx-auto font-sans">
            Every therapy at Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center is customized to your unique Dosha constitution and medical history following rigorous Nadi Pariksha diagnosis.
          </p>

          {/* Jump Navigation Pills */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
            {treatments.map((t) => (
              <button
                key={t.id}
                onClick={() => scrollToSection(t.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm ${
                  selectedTreatmentId === t.id
                    ? 'bg-ayurveda-brown text-white ring-2 ring-white scale-105'
                    : 'bg-white/90 hover:bg-white text-ayurveda-brown'
                }`}
              >
                {t.title.split(' ')[0]} {t.title.split(' ')[1] || ''}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Treatments List */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-16 md:space-y-24">
        {treatments.map((t, idx) => {
          const IconComponent = iconMap[t.iconName] || Sparkles;
          const isEven = idx % 2 === 0;

          return (
            <div 
              key={t.id} 
              id={t.id}
              className={`scroll-mt-36 bg-ayurveda-card rounded-[32px] p-6 md:p-12 border border-ayurveda-border/60 shadow-card hover:shadow-warm transition-all duration-300 relative overflow-hidden ${
                selectedTreatmentId === t.id ? 'ring-4 ring-ayurveda-terracotta/40' : ''
              }`}
            >
              {/* Decorative top badge */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-ayurveda-border/60 pb-8 mb-8">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-ayurveda-terracotta to-ayurveda-saffron flex items-center justify-center text-ayurveda-ivory shadow-lg shrink-0">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-widest text-ayurveda-terracotta">
                      Protocol #{idx + 1} • {t.category.toUpperCase()}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ayurveda-brown mt-0.5">
                      {t.title}
                    </h2>
                    <p className="text-sm font-semibold text-ayurveda-muted mt-1 italic font-serif">
                      "{t.tagline}"
                    </p>
                  </div>
                </div>

                <div className="flex sm:items-center gap-4 flex-wrap">
                  <div className="px-4 py-2 bg-[#FAF3E7] rounded-xl border border-ayurveda-border/60 text-xs font-bold text-ayurveda-brown flex items-center gap-1.5 shadow-sm">
                    <Clock className="w-4 h-4 text-ayurveda-terracotta" />
                    <span>Duration: {t.duration}</span>
                  </div>
                  <button
                    onClick={() => onOpenBooking(t)}
                    className="bg-ayurveda-brown hover:bg-ayurveda-terracotta text-ayurveda-ivory px-6 py-3 rounded-xl font-bold text-sm shadow-md hover:scale-105 transition-all flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book This Protocol</span>
                  </button>
                </div>
              </div>

              {/* Grid content: Description & Conditions Treated */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
                
                {/* Left Deep Dive (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-ayurveda-brown mb-2">Detailed Treatment Overview</h3>
                    <p className="text-sm sm:text-base text-ayurveda-brown/80 leading-relaxed font-sans">
                      {t.fullDesc}
                    </p>
                  </div>

                  {/* What to expect box */}
                  <div className="p-5 md:p-6 rounded-2xl bg-[#FAF3E7] border border-ayurveda-border space-y-2">
                    <h4 className="font-serif font-bold text-base text-ayurveda-brown flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-ayurveda-saffron" /> What to expect during your session:
                    </h4>
                    <p className="text-xs sm:text-sm text-ayurveda-brown/80 leading-relaxed">
                      {t.whatToExpect}
                    </p>
                  </div>

                  <div className="pt-2">
                    <span className="text-xs font-bold text-ayurveda-muted uppercase tracking-wider block mb-1">Fee Structure:</span>
                    <span className="font-serif font-bold text-lg text-ayurveda-terracotta">{t.priceRange}</span>
                    <span className="text-xs text-ayurveda-muted ml-2">(Includes pulse evaluation & dietary chart)</span>
                  </div>
                </div>

                {/* Right Conditions & Benefits (5 cols) */}
                <div className="lg:col-span-5 space-y-6 bg-[#FAF3E7] p-6 md:p-8 rounded-3xl border border-ayurveda-border/60">
                  
                  {/* Conditions Treated */}
                  <div>
                    <h4 className="font-serif font-bold text-base text-ayurveda-brown border-b border-ayurveda-border/60 pb-2 mb-3 flex items-center justify-between">
                      <span>Conditions Treated</span>
                      <span className="text-[10px] uppercase font-sans bg-ayurveda-terracotta/10 text-ayurveda-terracotta px-2 py-0.5 rounded">Root-Cause Cure</span>
                    </h4>
                    <ul className="space-y-2">
                      {t.conditionsTreated.map((cond, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-ayurveda-brown/90">
                          <CheckCircle2 className="w-4 h-4 text-ayurveda-terracotta shrink-0" />
                          <span>{cond}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Benefits */}
                  <div className="pt-2">
                    <h4 className="font-serif font-bold text-base text-ayurveda-brown border-b border-ayurveda-border/60 pb-2 mb-3 flex items-center justify-between">
                      <span>Therapeutic Benefits</span>
                      <span className="text-[10px] uppercase font-sans bg-ayurveda-green/10 text-ayurveda-green px-2 py-0.5 rounded">Guaranteed</span>
                    </h4>
                    <ul className="space-y-2.5">
                      {t.benefits.map((ben, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-ayurveda-brown/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-ayurveda-green shrink-0 mt-1.5"></span>
                          <span>{ben}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>

            </div>
          );
        })}
      </section>

      {/* Bottom Consultation Assistance Banner */}
      <section className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="bg-ayurveda-brown text-ayurveda-ivory rounded-3xl p-8 md:p-12 text-center space-y-5 shadow-xl relative overflow-hidden">
          <HelpCircle className="w-12 h-12 text-ayurveda-saffron mx-auto animate-bounce" />
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ayurveda-ivory">
            Unsure which Ayurvedic protocol is best for you?
          </h2>
          <p className="text-sm sm:text-base text-ayurveda-ivory/80 max-w-xl mx-auto">
            You do not need to choose beforehand! Schedule a <strong>General Consultation & Nadi Pariksha</strong> with Dr. Khyati Jariwala, and she will recommend the exact therapies your body requires.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              onClick={() => onOpenBooking()}
              className="bg-ayurveda-saffron hover:bg-white text-ayurveda-brown px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg hover:scale-105 transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book General Nadi Consultation</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
