import React from 'react';
import { ArrowRight } from 'lucide-react';

interface FinalCTAProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenAuth }) => {
  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-[36px] bg-espresso text-cream p-8 sm:p-12 md:p-16 overflow-hidden shadow-floating text-center">
          
          {/* Subtle Background Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-sage/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sand/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            
            {/* Social Proof Stack */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-cream/10 backdrop-blur-md border border-cream/15 text-xs font-medium text-cream/90">
              <div className="flex -space-x-1.5 overflow-hidden">
                <div className="w-6 h-6 rounded-full bg-cream text-espresso text-[10px] font-bold flex items-center justify-center">
                  PP
                </div>
                <div className="w-6 h-6 rounded-full bg-sage text-cream text-[10px] font-bold flex items-center justify-center">
                  MK
                </div>
                <div className="w-6 h-6 rounded-full bg-muted-brown text-cream text-[10px] font-bold flex items-center justify-center">
                  AR
                </div>
              </div>
              <span>Followed by people you follow</span>
            </div>

            {/* Main Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-cream">
              Your next favorite café is waiting.
            </h2>

            {/* Subtext */}
            <p className="text-base sm:text-xl text-cream/80 font-serif italic">
              Discover it. Review it. Share it.
            </p>

            {/* Button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-cream text-espresso font-semibold text-base hover:bg-sand transition-all shadow-lift hover:scale-105 active:scale-95"
              >
                <span>Start Exploring</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
