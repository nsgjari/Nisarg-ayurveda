import React, { useState } from 'react';
import { BookOpen, Search, Calendar, Clock, User, ArrowLeft, Share2, Sparkles, Calendar as CalendarIcon } from 'lucide-react';
import { blogPosts, doctorProfile } from '../data/mockData';
import BlogCard from '../components/BlogCard';

export default function Blog({ activePost, setActivePost, onOpenBooking }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    'all',
    'Doshas Explained',
    'Seasonal Tips',
    'Home Remedies',
    'Diet & Nutrition'
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // If an article is currently open for reading
  if (activePost) {
    const imageSrc = activePost.image || "/images/herbs.jpg";
    const relatedPosts = blogPosts.filter(p => p.id !== activePost.id).slice(0, 2);

    return (
      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-24 pt-28 md:pt-32 animate-fade-in">
        
        {/* Back Button */}
        <button
          onClick={() => { setActivePost(null); window.scrollTo(0, 0); }}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ayurveda-terracotta hover:text-ayurveda-brown mb-6 bg-ayurveda-card px-4 py-2 rounded-full border border-ayurveda-border shadow-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Ayurvedic Journal</span>
        </button>

        {/* Article Header */}
        <article className="bg-ayurveda-card rounded-3xl p-6 md:p-12 border border-ayurveda-border shadow-xl space-y-8">
          
          <div className="space-y-4 text-center sm:text-left border-b border-ayurveda-border/60 pb-8">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-ayurveda-terracotta text-white rounded-full text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-ayurveda-saffron" />
              {activePost.category}
            </span>
            
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-ayurveda-brown leading-tight">
              {activePost.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-medium text-ayurveda-muted pt-2">
              <span className="flex items-center gap-1.5 font-bold text-ayurveda-brown">
                <User className="w-4 h-4 text-ayurveda-terracotta" /> By {activePost.author}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-ayurveda-terracotta" /> {activePost.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-ayurveda-terracotta" /> {activePost.readTime}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="rounded-2xl overflow-hidden h-64 sm:h-96 w-full shadow-md border-2 border-white">
            <img src={imageSrc} alt={activePost.title} className="w-full h-full object-cover" />
          </div>

          {/* Article Markdown Content */}
          <div className="prose prose-stone max-w-none text-base sm:text-lg text-ayurveda-brown/90 leading-relaxed space-y-6 font-sans">
            {activePost.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={idx} className="font-serif text-2xl font-bold text-ayurveda-brown pt-4 border-t border-ayurveda-border/40">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('* ')) {
                const listItems = paragraph.split('\n* ').map(item => item.replace('* ', ''));
                return (
                  <ul key={idx} className="list-disc list-inside space-y-2 pl-4 bg-[#FAF3E7] p-6 rounded-2xl border border-ayurveda-border/60 text-sm sm:text-base">
                    {listItems.map((li, i) => (
                      <li key={i} className="text-ayurveda-brown/90 font-medium">{li}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={idx}>{paragraph}</p>;
            })}
          </div>

          {/* Author Callout Footer */}
          <div className="mt-12 pt-8 border-t border-ayurveda-border bg-[#FAF3E7] p-6 rounded-2xl flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <img src="/images/doctor.jpg" alt="Dr. Khyati Jariwala" className="w-16 h-16 rounded-full object-cover border-2 border-ayurveda-terracotta shadow-md shrink-0" />
            <div className="space-y-1">
              <h4 className="font-serif font-bold text-base text-ayurveda-brown">About the Author: {doctorProfile.name}</h4>
              <p className="text-xs text-ayurveda-muted leading-relaxed">
                {doctorProfile.credentials} — Senior Ayurvedic Physician with 16+ years of clinical practice in Nadi Pariksha and Panchakarma therapies in Sagrampura, Surat.
              </p>
            </div>
            <button
              onClick={() => onOpenBooking()}
              className="sm:ml-auto bg-ayurveda-brown text-ayurveda-ivory px-5 py-2.5 rounded-xl text-xs font-bold shrink-0 hover:bg-ayurveda-terracotta transition-colors shadow-sm"
            >
              Consult Dr. Khyati
            </button>
          </div>

        </article>

        {/* Related Articles Section */}
        <div className="mt-16 space-y-6">
          <h3 className="font-serif text-2xl font-bold text-ayurveda-brown">Continue Reading</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map(rp => (
              <BlogCard
                key={rp.id}
                post={rp}
                onReadArticle={(p) => { setActivePost(p); window.scrollTo(0, 0); }}
              />
            ))}
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-16 md:space-y-24 pb-20 pt-28 md:pt-32">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-ayurveda-brown via-[#4E3929] to-ayurveda-terracotta text-ayurveda-ivory rounded-3xl p-8 md:p-14 shadow-xl text-center space-y-4 relative overflow-hidden">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-ayurveda-saffron/20 text-ayurveda-saffron text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" /> Ritucharya & Wellness Wisdom
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ayurveda-ivory leading-tight">
            The Ayurvedic Journal
          </h1>
          <p className="text-base sm:text-lg text-ayurveda-ivory/80 max-w-2xl mx-auto font-sans">
            Practical home remedies, seasonal eating routines, and classical explanations of Vata, Pitta, and Kapha by Dr. Khyati Jariwala.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto pt-4 relative">
            <Search className="absolute left-4 top-7 w-4 h-4 text-ayurveda-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search remedies, doshas, turmeric, seasonal eating..."
              className="w-full pl-11 pr-4 py-3 bg-white text-ayurveda-brown placeholder-ayurveda-muted rounded-2xl shadow-lg text-sm focus:outline-none focus:ring-4 focus:ring-ayurveda-saffron/30 transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-4 top-7 text-xs font-bold text-ayurveda-terracotta">Clear</button>
            )}
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all capitalize ${
                selectedCategory === cat
                  ? 'bg-ayurveda-terracotta text-ayurveda-ivory shadow-md scale-105'
                  : 'bg-ayurveda-card hover:bg-white text-ayurveda-brown border border-ayurveda-border'
              }`}
            >
              {cat === 'all' ? '🌱 All Articles' : `✨ ${cat}`}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-ayurveda-card rounded-3xl border border-ayurveda-border">
            <BookOpen className="w-12 h-12 text-ayurveda-muted mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-ayurveda-brown">No articles found matching "{searchQuery}"</h3>
            <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }} className="mt-3 text-xs font-bold text-ayurveda-terracotta underline">Reset Search & Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                onReadArticle={(p) => { setActivePost(p); window.scrollTo(0, 0); }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Bottom Consultation Banner */}
      <section className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="bg-ayurveda-card rounded-3xl p-8 md:p-12 border border-ayurveda-border text-center space-y-4 shadow-sm">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ayurveda-brown">
            Ready to Begin Your Healing Journey?
          </h2>
          <p className="text-sm text-ayurveda-muted max-w-lg mx-auto">
            Join over 250+ patients in Surat who have restored balance and healed chronic conditions through Dr. Khyati's authentic Panchakarma and Garbh Sanskar therapies.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              onClick={() => onOpenBooking()}
              className="bg-gradient-to-r from-[#25D366] to-[#1ebd5a] hover:bg-[#1ebd5a] text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2"
            >
              <CalendarIcon className="w-4 h-4" />
              <span>Book via WhatsApp Now</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
