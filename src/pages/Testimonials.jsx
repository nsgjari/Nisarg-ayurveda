import React, { useState } from 'react';
import { Star, MessageSquare, CheckCircle, Sparkles, Calendar } from 'lucide-react';
import { testimonials } from '../data/mockData';
import TestimonialCard from '../components/TestimonialCard';

export default function Testimonials({ onOpenBooking }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: '🌟 All Patient Stories' },
    { id: 'detox', label: '🌿 Panchakarma Detox' },
    { id: 'stress', label: '💫 Stress & Shirodhara' },
    { id: 'womens', label: '🌸 Women\'s Hormonal' },
    { id: 'pain', label: '🦴 Joint & Arthritis Pain' },
    { id: 'gut', label: '🍏 Digestive & Gut Healing' },
    { id: 'beauty', label: '✨ Skin & Hair Rasayana' }
  ];

  const filteredTestimonials = selectedCategory === 'all'
    ? testimonials
    : testimonials.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-16 md:space-y-24 pb-20 pt-28 md:pt-32">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-ayurveda-brown via-[#4A3525] to-ayurveda-terracotta text-ayurveda-ivory rounded-3xl p-8 md:p-14 shadow-xl text-center space-y-4 relative overflow-hidden">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-ayurveda-saffron/20 text-ayurveda-saffron text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-ayurveda-saffron" /> Verified Patient Experiences
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ayurveda-ivory leading-tight">
            Healing Transformations
          </h1>
          <p className="text-base sm:text-lg text-ayurveda-ivory/80 max-w-2xl mx-auto font-sans">
            Read how patients from across Surat, Gujarat overcame chronic pain, hormonal imbalances, and burnout through authentic Ayurveda at Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-ayurveda-terracotta text-ayurveda-ivory shadow-md scale-105'
                  : 'bg-ayurveda-card hover:bg-white text-ayurveda-brown border border-ayurveda-border'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results Counter */}
        <div className="text-center mt-6 text-xs text-ayurveda-muted font-semibold">
          Showing <span className="text-ayurveda-terracotta">{filteredTestimonials.length}</span> patient reviews for your selection
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        {filteredTestimonials.length === 0 ? (
          <div className="text-center py-16 bg-ayurveda-card rounded-3xl border border-ayurveda-border">
            <MessageSquare className="w-12 h-12 text-ayurveda-muted mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-ayurveda-brown">No reviews found in this category yet.</h3>
            <button onClick={() => setSelectedCategory('all')} className="mt-3 text-xs font-bold text-ayurveda-terracotta underline">View All Reviews</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((item) => (
              <TestimonialCard key={item.id} testimonial={item} />
            ))}
          </div>
        )}
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-ayurveda-terracotta to-ayurveda-saffron rounded-3xl p-8 md:p-12 text-center text-ayurveda-ivory shadow-xl space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ayurveda-ivory">
            Ready to write your own healing story?
          </h2>
          <p className="text-sm sm:text-base text-ayurveda-ivory/90 max-w-xl mx-auto">
            Our holistic treatments are gentle, sustainable, and tailored strictly to your individual Dosha balance.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenBooking()}
              className="bg-ayurveda-brown hover:bg-black text-ayurveda-ivory px-8 py-3.5 rounded-xl font-bold text-sm shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 mx-auto"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Your First Consultation</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
