import React from 'react';
import { Sparkles, Droplets, Apple, Activity, Heart, Smile, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

const iconMap = {
  Sparkles: Sparkles,
  Droplets: Droplets,
  Apple: Apple,
  Activity: Activity,
  Heart: Heart,
  Smile: Smile,
};

export default function TreatmentCard({ treatment, onLearnMore, onBook }) {
  const IconComponent = iconMap[treatment.iconName] || Sparkles;

  return (
    <div className="bg-ayurveda-card rounded-3xl p-6 md:p-8 border border-ayurveda-border/60 shadow-card hover:shadow-warm transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
      
      {/* Top right botanical watermark */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-ayurveda-saffron/10 to-transparent rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

      <div>
        {/* Header: Icon & Duration */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-ayurveda-terracotta to-ayurveda-saffron flex items-center justify-center text-ayurveda-ivory shadow-md group-hover:scale-110 transition-transform duration-300 shrink-0">
            <IconComponent className="w-7 h-7" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ayurveda-green/10 text-ayurveda-green rounded-full text-xs font-semibold shrink-0">
            <Clock className="w-3.5 h-3.5" />
            {treatment.duration}
          </span>
        </div>

        {/* Title & Tagline */}
        <h3 className="font-serif text-xl md:text-2xl font-bold text-ayurveda-brown group-hover:text-ayurveda-terracotta transition-colors">
          {treatment.title}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-wider text-ayurveda-terracotta mt-1">
          {treatment.tagline}
        </p>

        {/* Description */}
        <p className="text-sm text-ayurveda-muted mt-3.5 leading-relaxed">
          {treatment.shortDesc}
        </p>

        {/* Benefits list */}
        <div className="mt-5 space-y-2 border-t border-ayurveda-border/40 pt-4">
          <span className="text-xs font-bold text-ayurveda-brown uppercase tracking-wider block mb-2">Key Therapeutic Benefits:</span>
          {treatment.benefits.slice(0, 3).map((benefit, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-ayurveda-brown/80">
              <CheckCircle2 className="w-4 h-4 text-ayurveda-green shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-8 pt-5 border-t border-ayurveda-border/60 flex items-center justify-between gap-3">
        <button
          onClick={() => onLearnMore(treatment.id)}
          className="text-xs font-bold text-ayurveda-terracotta hover:text-ayurveda-brown inline-flex items-center gap-1 group/btn transition-colors py-2"
        >
          <span>Explore Protocol</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
        </button>
        <button
          onClick={() => onBook(treatment)}
          className="bg-ayurveda-brown hover:bg-ayurveda-terracotta text-ayurveda-ivory px-4 py-2 rounded-xl text-xs font-semibold shadow-sm hover:shadow transition-all"
        >
          Book Session
        </button>
      </div>

    </div>
  );
}
