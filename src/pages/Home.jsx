import React, { useState } from 'react';
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Award, Heart, Leaf, HelpCircle, ChevronDown, CheckCircle2, Star, PhoneCall } from 'lucide-react';
import { doctorProfile, treatments, testimonials, blogPosts, faqs } from '../data/mockData';
import TreatmentCard from '../components/TreatmentCard';
import TestimonialCard from '../components/TestimonialCard';
import BlogCard from '../components/BlogCard';

export default function Home({ setCurrentPage, onOpenBooking, onSelectTreatment, onReadArticle }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="space-y-20 md:space-y-28 pb-16 pt-24 md:pt-28">
      
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Content (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center justify-center flex-wrap max-w-full text-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-ayurveda-terracotta/10 text-ayurveda-terracotta border border-ayurveda-terracotta/20 text-xs md:text-sm font-bold tracking-wide animate-fade-in">
              <Sparkles className="w-4 h-4 text-ayurveda-saffron animate-pulse" />
              <span>Surat's Premier Holistic Panchakarma Clinic</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ayurveda-brown tracking-tight leading-[1.15]">
              Ancient Wisdom, <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ayurveda-terracotta via-[#A8551E] to-ayurveda-saffron">
                Modern Wellness.
              </span>
            </h1>

            <p className="text-base md:text-lg text-ayurveda-brown/80 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans">
              Welcome to Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center by <strong className="text-ayurveda-brown">{doctorProfile.name}</strong> ({doctorProfile.credentials}). We combine 16+ years of clinical Nadi Pariksha expertise with classical herbal remedies to heal the root cause of chronic illness.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto bg-gradient-to-r from-ayurveda-terracotta to-[#A8551E] text-ayurveda-ivory px-8 py-4 rounded-2xl font-bold text-base shadow-warm hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5 animate-pulse" />
                <span>Book a Consultation</span>
              </button>
              <button
                onClick={() => { setCurrentPage('dosha-quiz'); window.scrollTo(0,0); }}
                className="w-full sm:w-auto bg-ayurveda-saffron/20 hover:bg-ayurveda-saffron text-ayurveda-brown px-7 py-4 rounded-2xl font-bold text-base border border-ayurveda-saffron/40 hover:shadow-md transition-all flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-5 h-5 text-ayurveda-terracotta" />
                <span>Take Free Dosha Quiz</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Doctor Trust Badges */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-3 border-t border-ayurveda-border/60 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="font-serif font-bold text-lg sm:text-xl text-ayurveda-terracotta">250+</div>
                <div className="text-xs text-ayurveda-muted font-medium">Patients Healed</div>
              </div>
              <div className="text-center lg:text-left border-t sm:border-t-0 sm:border-l border-ayurveda-border/60 pt-3 sm:pt-0 sm:pl-6">
                <div className="font-serif font-bold text-lg sm:text-xl text-ayurveda-green">100% Pure</div>
                <div className="text-xs text-ayurveda-muted font-medium">Herbal Medicines</div>
              </div>
              <div className="text-center lg:text-left border-t sm:border-t-0 sm:border-l border-ayurveda-border/60 pt-3 sm:pt-0 sm:pl-6">
                <div className="font-serif font-bold text-lg sm:text-xl text-ayurveda-saffron">Garbh Sanskar Specialist</div>
                <div className="text-[11px] sm:text-xs text-ayurveda-muted font-medium">BAMS Ayurveda</div>
              </div>
            </div>

          </div>

          {/* Right Hero Image (5 cols) */}
          <div className="lg:col-span-5 relative">
            
            {/* Background glowing aura */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-ayurveda-saffron/30 to-ayurveda-terracotta/20 rounded-[40px] blur-2xl -z-10 transform -rotate-3"></div>
            
            <div className="relative rounded-[32px] overflow-hidden border-4 border-white shadow-2xl bg-ayurveda-cream group">
              <img 
                src="/images/doctor.jpg" 
                alt="Dr. Khyati Jariwala in her clinic" 
                className="w-full h-[460px] sm:h-[520px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-lg border border-ayurveda-border/60 flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-base sm:text-lg text-ayurveda-brown">{doctorProfile.name}</h3>
                  <p className="text-xs text-ayurveda-terracotta font-semibold mt-0.5">{doctorProfile.credentials}</p>
                  <p className="text-[11px] text-ayurveda-muted mt-1 flex items-center gap-1">
                    <Leaf className="w-3 h-3 text-ayurveda-green" /> Senior Panchakarma Specialist
                  </p>
                </div>
                <button
                  onClick={() => { setCurrentPage('about'); window.scrollTo(0,0); }}
                  className="bg-ayurveda-brown text-ayurveda-ivory p-3 rounded-xl hover:bg-ayurveda-terracotta transition-colors shrink-0 shadow-sm"
                  title="Read Doctor Bio"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Floating Review pill */}
            <div className="absolute -bottom-6 -left-4 sm:left-4 bg-ayurveda-card px-4 py-2.5 rounded-2xl shadow-xl border border-ayurveda-border flex items-center gap-2.5 animate-float">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-ayurveda-saffron text-ayurveda-saffron" />
                ))}
              </div>
              <span className="text-xs font-bold text-ayurveda-brown">4.9/5 Rating • 250+ Reviews</span>
            </div>

          </div>

        </div>
      </section>

      {/* 2. PHILOSOPHY OF CARE BRIEF */}
      <section className="bg-ayurveda-cream/60 border-y border-ayurveda-border/60 py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-bold text-ayurveda-terracotta uppercase tracking-widest block">The Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center Philosophy</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ayurveda-brown">
              "Healing begins when we honor the intelligence of the body."
            </h2>
            <p className="text-base text-ayurveda-brown/80 leading-relaxed pt-2">
              In classical Ayurveda, symptoms are not enemies to be silenced with chemicals—they are messengers pointing to an underlying imbalance in your <strong>Vata, Pitta, or Kapha</strong> doshas. At our clinic in Sagrampura, Surat, we take the time to listen to your pulse, examine your digestive Agni, and formulate personalized plant-based protocols that restore harmony from within.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => { setCurrentPage('about'); window.scrollTo(0,0); }}
                className="text-sm font-bold text-ayurveda-terracotta hover:text-ayurveda-brown inline-flex items-center gap-1.5 underline decoration-2 underline-offset-4"
              >
                <span>Read Dr. Khyati's Complete Philosophy</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TREATMENT SPECIALTIES GRID */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold text-ayurveda-green uppercase tracking-widest block mb-2">Holistic Clinical Specialties</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ayurveda-brown">
              Tailored Ayurvedic Treatments
            </h2>
          </div>
          <button
            onClick={() => { setCurrentPage('treatments'); window.scrollTo(0,0); }}
            className="self-start md:self-auto bg-ayurveda-brown text-ayurveda-ivory px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-ayurveda-terracotta transition-colors flex items-center gap-2 shadow-sm shrink-0"
          >
            <span>View All Therapies</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((t) => (
            <TreatmentCard
              key={t.id}
              treatment={t}
              onLearnMore={(id) => {
                onSelectTreatment(t);
                setCurrentPage('treatments');
                window.scrollTo(0,0);
              }}
              onBook={(treat) => onOpenBooking(treat)}
            />
          ))}
        </div>
      </section>

      {/* 4. DOSHA QUIZ INTERACTIVE TEASER BANNER */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-ayurveda-brown via-[#4E3929] to-ayurveda-terracotta rounded-3xl p-8 md:p-12 text-ayurveda-ivory shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border-8 border-ayurveda-saffron/10 pointer-events-none"></div>
          
          <div className="space-y-4 max-w-2xl text-center lg:text-left relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-ayurveda-saffron/20 text-ayurveda-saffron rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Free 3-Minute Assessment
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ayurveda-ivory leading-tight">
              What is your unique Ayurvedic Body Type?
            </h2>
            <p className="text-sm sm:text-base text-ayurveda-ivory/80 leading-relaxed">
              Are you airy Vata, fiery Pitta, or earthy Kapha? Take our scientifically designed Dosha assessment to discover the exact dietary rules, herbs, and morning rituals your constitution needs.
            </p>
          </div>

          <div className="shrink-0 relative z-10 w-full sm:w-auto">
            <button
              onClick={() => { setCurrentPage('dosha-quiz'); window.scrollTo(0,0); }}
              className="w-full sm:w-auto bg-ayurveda-saffron hover:bg-white text-ayurveda-brown px-8 py-4 rounded-2xl font-extrabold text-base shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Start Free Dosha Quiz</span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold text-ayurveda-terracotta uppercase tracking-widest block mb-2">Real Healing Stories</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ayurveda-brown">
              What Our Patients Say
            </h2>
          </div>
          <button
            onClick={() => { setCurrentPage('testimonials'); window.scrollTo(0,0); }}
            className="self-start md:self-auto text-sm font-bold text-ayurveda-brown hover:text-ayurveda-terracotta flex items-center gap-1.5 transition-colors"
          >
            <span>Read All 250+ Verified Reviews</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </div>
      </section>

      {/* 6. LATEST FROM THE BLOG */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold text-ayurveda-green uppercase tracking-widest block mb-2">Ritucharya & Wellness Journal</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ayurveda-brown">
              Latest Ayurvedic Wisdom
            </h2>
          </div>
          <button
            onClick={() => { setCurrentPage('blog'); window.scrollTo(0,0); }}
            className="self-start md:self-auto bg-white border border-ayurveda-border text-ayurveda-brown px-5 py-2.5 rounded-xl font-semibold text-sm hover:border-ayurveda-terracotta transition-colors flex items-center gap-2 shadow-sm shrink-0"
          >
            <span>Explore All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.slice(0, 3).map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              onReadArticle={(p) => {
                if (onReadArticle) onReadArticle(p);
                setCurrentPage('blog');
                window.scrollTo(0,0);
              }}
            />
          ))}
        </div>
      </section>

      {/* 7. INTERACTIVE FAQ ACCORDION */}
      <section className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-ayurveda-terracotta uppercase tracking-widest block mb-2">Clear Answers</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ayurveda-brown">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-ayurveda-muted mt-2">
            Everything you need to know about Nadi Pariksha, herbal safety, and our Panchakarma detox protocols.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx} 
                className={`bg-ayurveda-card rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-ayurveda-terracotta shadow-md' : 'border-ayurveda-border/60 hover:border-ayurveda-terracotta/40'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full p-5 md:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-serif font-bold text-base md:text-lg text-ayurveda-brown flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-ayurveda-terracotta shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-ayurveda-brown transition-transform duration-300 shrink-0 ${isOpen ? 'transform rotate-180 text-ayurveda-terracotta' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 md:px-6 pb-6 pt-1 text-sm md:text-base text-ayurveda-brown/80 leading-relaxed border-t border-ayurveda-border/40 animate-fade-in font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Elderly / Quick Call Assistance Callout */}
        <div className="mt-8 p-6 rounded-2xl bg-ayurveda-green/10 border border-ayurveda-green/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-ayurveda-green text-white flex items-center justify-center shrink-0 shadow-sm">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-ayurveda-brown">Have a complex chronic condition or need senior care?</h4>
              <p className="text-xs text-ayurveda-brown/80 mt-0.5">Speak directly with Dr. Khyati's clinical receptionist for personal guidance.</p>
            </div>
          </div>
          <a
            href={`tel:${doctorProfile.clinic.phone}`}
            className="bg-ayurveda-green hover:bg-ayurveda-green-dark text-white px-6 py-2.5 rounded-xl font-bold text-sm shrink-0 shadow-sm transition-colors"
          >
            Call {doctorProfile.clinic.phone}
          </a>
        </div>
      </section>

      {/* 8. BOTTOM BOOKING CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-ayurveda-terracotta via-[#A8551E] to-ayurveda-saffron rounded-3xl p-8 md:p-14 text-center text-ayurveda-ivory shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full border-8 border-white/10 pointer-events-none"></div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border-8 border-white/10 pointer-events-none"></div>

          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto shadow-sm">
            <Leaf className="w-8 h-8 text-ayurveda-saffron transform -rotate-12" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-ayurveda-ivory max-w-2xl mx-auto leading-tight">
            Begin Your Journey to Natural Balance & Immunity
          </h2>
          <p className="text-base sm:text-lg text-ayurveda-ivory/90 max-w-xl mx-auto font-sans">
            Take the first step toward lifelong wellness without side effects. Book your 45-minute Nadi Pariksha consultation with Dr. Khyati Jariwala today.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto bg-ayurveda-brown hover:bg-black text-ayurveda-ivory px-8 py-4 rounded-2xl font-bold text-base shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5 animate-pulse" />
              <span>Book Appointment Now</span>
            </button>
            <a
              href={`https://wa.me/${doctorProfile.clinic.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebd5a] text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="text-xs text-ayurveda-ivory/70 pt-2 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-ayurveda-saffron" />
            <span>Clinic located at Saitej Apartment, Sagrampura, Surat • Monday to Saturday</span>
          </div>

        </div>
      </section>

    </div>
  );
}
