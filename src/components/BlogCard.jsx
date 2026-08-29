import React from 'react';
import { Calendar, Clock, ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export default function BlogCard({ post, onReadArticle }) {
  // Use our generated herbs image as default thumbnail or botanical banner
  const imageSrc = post.image || "/images/herbs.jpg";

  return (
    <article className="bg-ayurveda-card rounded-3xl overflow-hidden border border-ayurveda-border/60 shadow-card hover:shadow-warm transition-all duration-300 flex flex-col justify-between group">
      
      {/* Top Image Banner */}
      <div className="relative h-48 md:h-52 overflow-hidden bg-ayurveda-cream">
        <img 
          src={imageSrc} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Category Pill */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-ayurveda-terracotta text-white rounded-full text-xs font-bold shadow-sm">
            <Sparkles className="w-3 h-3 text-ayurveda-saffron" />
            {post.category}
          </span>
        </div>

        {/* Read Time Pill */}
        <div className="absolute bottom-3 right-4 text-white text-xs font-medium bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-md flex items-center gap-1">
          <Clock className="w-3 h-3 text-ayurveda-saffron" />
          <span>{post.readTime}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
        <div>
          {/* Date & Author */}
          <div className="flex items-center gap-4 text-xs text-ayurveda-muted mb-2.5">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-ayurveda-terracotta" />
              {post.date}
            </span>
            <span>•</span>
            <span className="font-medium text-ayurveda-brown">By {post.author}</span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-lg md:text-xl font-bold text-ayurveda-brown group-hover:text-ayurveda-terracotta transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-sm text-ayurveda-muted mt-3 line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Action button */}
        <div className="mt-6 pt-4 border-t border-ayurveda-border/40 flex items-center justify-between">
          <button
            onClick={() => onReadArticle(post)}
            className="text-xs font-bold text-ayurveda-terracotta hover:text-ayurveda-brown inline-flex items-center gap-1.5 group/btn transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Read Complete Article</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

    </article>
  );
}
