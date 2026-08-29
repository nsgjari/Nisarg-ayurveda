import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw, Calendar, HelpCircle, ShieldCheck, Heart, Leaf } from 'lucide-react';
import confetti from 'canvas-confetti';
import { doshaQuizQuestions, doshaProfiles, treatments } from '../data/mockData';

export default function DoshaQuiz({ onOpenBooking }) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState([]); // Array of 'Vata', 'Pitta', or 'Kapha'
  const [quizFinished, setQuizFinished] = useState(false);
  const [dominantDosha, setDominantDosha] = useState('Vata');

  const handleSelectOption = (dosha) => {
    const newAnswers = [...answers, dosha];
    setAnswers(newAnswers);

    if (currentQuestionIdx + 1 < doshaQuizQuestions.length) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      // Calculate winner
      const counts = { Vata: 0, Pitta: 0, Kapha: 0 };
      newAnswers.forEach(d => { if (counts[d] !== undefined) counts[d]++; });
      
      let winner = 'Vata';
      let maxCount = -1;
      Object.keys(counts).forEach(key => {
        if (counts[key] > maxCount) {
          maxCount = counts[key];
          winner = key;
        }
      });

      setDominantDosha(winner);
      setQuizFinished(true);

      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C1682A', '#D9A441', '#4A5D3A', '#FAF3E7']
        });
      } catch (err) {}
    }
  };

  const handleRestart = () => {
    setAnswers([]);
    setCurrentQuestionIdx(0);
    setQuizFinished(false);
  };

  const currentQ = doshaQuizQuestions[currentQuestionIdx];
  const profile = doshaProfiles[dominantDosha];

  // Find matching treatment objects for the recommended titles
  const matchingTreatments = treatments.filter(t => 
    profile && profile.idealTreatments.some(ideal => t.title.includes(ideal.split(' ')[0]))
  );

  return (
    <div className="space-y-16 md:space-y-24 pb-20 pt-28 md:pt-32">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-ayurveda-brown via-[#4E3929] to-ayurveda-terracotta text-ayurveda-ivory rounded-3xl p-8 md:p-14 shadow-xl text-center space-y-4 relative overflow-hidden">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-ayurveda-saffron/20 text-ayurveda-saffron text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Prakriti Diagnostic Assessment
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ayurveda-ivory leading-tight">
            Discover Your Ayurvedic Body Type
          </h1>
          <p className="text-base sm:text-lg text-ayurveda-ivory/80 max-w-2xl mx-auto font-sans">
            In Ayurveda, knowing your dominant Dosha (Vata, Pitta, or Kapha) is the golden key to unlocking flawless digestion, deep sleep, and emotional peace.
          </p>
        </div>
      </section>

      {/* Main Quiz / Results Card */}
      <section className="max-w-3xl mx-auto px-4 md:px-8">
        {!quizFinished ? (
          /* QUIZ QUESTIONS STATE */
          <div className="bg-ayurveda-card rounded-3xl p-6 sm:p-10 border border-ayurveda-border shadow-xl space-y-8 animate-fade-in relative">
            
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-ayurveda-brown">
                <span>Question {currentQuestionIdx + 1} of {doshaQuizQuestions.length}</span>
                <span className="text-ayurveda-terracotta">{Math.round(((currentQuestionIdx + 1) / doshaQuizQuestions.length) * 100)}% Completed</span>
              </div>
              <div className="w-full h-2.5 bg-ayurveda-border/60 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-ayurveda-terracotta to-ayurveda-saffron transition-all duration-300 rounded-full"
                  style={{ width: `${((currentQuestionIdx + 1) / doshaQuizQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question Title */}
            <div className="pt-2">
              <span className="text-xs font-bold text-ayurveda-muted uppercase tracking-widest block mb-1">Self-Observation</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ayurveda-brown leading-snug">
                {currentQ.question}
              </h2>
            </div>

            {/* Options List */}
            <div className="space-y-4 pt-2">
              {currentQ.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectOption(opt.dosha)}
                  className="w-full p-5 rounded-2xl bg-white hover:bg-ayurveda-cream/80 border-2 border-ayurveda-border/80 hover:border-ayurveda-terracotta text-left transition-all flex items-center justify-between group shadow-sm hover:shadow"
                >
                  <span className="text-sm sm:text-base font-medium text-ayurveda-brown leading-relaxed pr-4">
                    {opt.text}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#FAF3E7] group-hover:bg-ayurveda-terracotta group-hover:text-white flex items-center justify-center text-ayurveda-brown transition-colors shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>

            {/* Footer Advice */}
            <div className="pt-4 border-t border-ayurveda-border/40 text-center text-xs text-ayurveda-muted">
              Choose the option that describes how you have felt over the majority of your adult life.
            </div>

          </div>
        ) : (
          /* QUIZ RESULTS STATE */
          <div className="bg-ayurveda-card rounded-3xl p-6 sm:p-12 border-2 border-ayurveda-terracotta shadow-2xl space-y-8 animate-fade-in">
            
            <div className="text-center space-y-4 border-b border-ayurveda-border/60 pb-8">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-ayurveda-terracotta text-white text-xs font-extrabold uppercase tracking-widest shadow-sm">
                🎉 Assessment Complete
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-ayurveda-brown">
                You are {profile.title}!
              </h2>
              <p className="text-base font-semibold text-ayurveda-terracotta font-serif italic">
                "{profile.tagline}"
              </p>
              <p className="text-sm sm:text-base text-ayurveda-brown/80 max-w-xl mx-auto leading-relaxed pt-2">
                {profile.description}
              </p>
            </div>

            {/* Imbalance Signs Box */}
            <div className="bg-red-50 p-5 sm:p-6 rounded-2xl border border-red-200 space-y-2">
              <h4 className="font-serif font-bold text-base text-red-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-red-600" /> What happens when your {dominantDosha} is out of balance:
              </h4>
              <p className="text-xs sm:text-sm text-red-800 leading-relaxed">
                {profile.imbalanceSigns}
              </p>
            </div>

            {/* Personalized Recommendations */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-ayurveda-brown flex items-center gap-2">
                <Leaf className="w-5 h-5 text-ayurveda-green" /> Personalized Dietary & Lifestyle Rules
              </h3>
              <ul className="space-y-3">
                {profile.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-ayurveda-border/50 text-xs sm:text-sm font-medium text-ayurveda-brown shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-ayurveda-green shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended Clinic Treatments */}
            <div className="space-y-4 pt-4 border-t border-ayurveda-border/60">
              <h3 className="font-serif text-xl font-bold text-ayurveda-brown">
                Recommended Therapies at Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center
              </h3>
              <p className="text-xs text-ayurveda-muted">
                Based on your {dominantDosha} constitution, Dr. Khyati Jariwala recommends these specific clinical protocols:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchingTreatments.map((t) => (
                  <div key={t.id} className="p-4 rounded-2xl bg-[#FAF3E7] border border-ayurveda-border flex flex-col justify-between gap-3">
                    <div>
                      <h4 className="font-serif font-bold text-base text-ayurveda-brown">{t.title}</h4>
                      <p className="text-xs text-ayurveda-muted mt-1">{t.shortDesc}</p>
                    </div>
                    <button
                      onClick={() => onOpenBooking(t)}
                      className="bg-ayurveda-brown hover:bg-ayurveda-terracotta text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all self-start shadow-sm"
                    >
                      Book This Protocol
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-ayurveda-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={handleRestart}
                className="text-xs font-bold text-ayurveda-muted hover:text-ayurveda-brown flex items-center gap-1.5 transition-colors py-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Assessment</span>
              </button>

              <button
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto bg-gradient-to-r from-ayurveda-terracotta to-[#A8551E] text-ayurveda-ivory px-8 py-4 rounded-xl font-bold text-sm shadow-warm hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5 animate-pulse" />
                <span>Book Nadi Pariksha with Dr. Khyati</span>
              </button>
            </div>

          </div>
        )}
      </section>

    </div>
  );
}
