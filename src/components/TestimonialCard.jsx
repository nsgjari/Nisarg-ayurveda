import React from 'react';
import { Star, Quote, MapPin, CheckCircle } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-ayurveda-card rounded-3xl p-6 md:p-8 border border-ayurveda-border/60 shadow-card hover:shadow-warm transition-all duration-300 flex flex-col justify-between relative h-full">
      
      {/* Decorative Quote Icon */}
      <div className="absolute top-6 right-6 text-ayurveda-saffron/20">
        <Quote className="w-12 h-12 transform rotate-180" />
      </div>

      <div>
        {/* Treatment Tag & Stars */}
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-ayurveda-terracotta/10 text-ayurveda-terracotta rounded-full text-xs font-bold">
            <CheckCircle className="w-3.5 h-3.5" />
            {testimonial.treatment}
          </span>
          <div className="flex items-center gap-0.5">
            {[...Array(testimonial.rating || 5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-ayurveda-saffron text-ayurveda-saffron" />
            ))}
          </div>
        </div>

        {/* Quote Text */}
        <p className="text-sm md:text-base text-ayurveda-brown/90 leading-relaxed italic relative z-10 font-serif">
          "{testimonial.quote}"
        </p>
      </div>

      {/* Patient Info Footer */}
      <div className="mt-6 pt-4 border-t border-ayurveda-border/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-ayurveda-green to-ayurveda-green-light flex items-center justify-center text-ayurveda-ivory font-serif font-bold text-sm shadow-sm">
            {testimonial.name.charAt(0)}
          </div>
          <div>
            <h4 className="font-serif font-bold text-base text-ayurveda-brown leading-tight">
              {testimonial.name}
            </h4>
            <div className="flex items-center gap-1 text-xs text-ayurveda-muted mt-0.5">
              <MapPin className="w-3 h-3 text-ayurveda-terracotta" />
              <span>{testimonial.location}</span>
            </div>
          </div>
        </div>
        <span className="text-xs text-ayurveda-muted font-sans shrink-0">
          {testimonial.date}
        </span>
      </div>

    </div>
  );
}
