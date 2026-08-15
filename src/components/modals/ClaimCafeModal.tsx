import React, { useState } from 'react';
import { X, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ClaimCafeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ClaimCafeModal: React.FC<ClaimCafeModalProps> = ({
  isOpen,
  onClose
}) => {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-lg bg-cream-card rounded-3xl p-6 sm:p-8 shadow-floating border border-border-cream overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-muted-brown hover:text-espresso p-1.5 rounded-full hover:bg-sand transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center animate-scaleIn">
            <div className="w-16 h-16 bg-sage/10 text-sage rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-espresso mb-2">
              Verification Request Received!
            </h3>
            <p className="text-sm text-muted-brown max-w-sm mx-auto">
              Our partner team will verify your business details within 24 hours to activate your official café profile.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-sage/10 text-sage flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-sage uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>BiteClub for Business</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-espresso">
                  Claim Your Café Profile
                </h3>
              </div>
            </div>

            <p className="text-sm text-muted-brown mb-6">
              Showcase your space, update your digital menu, respond to community reviews, and turn visitors into regular patrons.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
                  Café Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Third Wave Roastery"
                  className="w-full px-4 py-3 rounded-xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
                    City & Area
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Indiranagar, Bengaluru"
                    className="w-full px-4 py-3 rounded-xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
                    Role at Café
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Owner / Manager"
                    className="w-full px-4 py-3 rounded-xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
                  Business Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="hello@thirdwaveroastery.com"
                  className="w-full px-4 py-3 rounded-xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-3 py-3.5 px-6 rounded-full bg-espresso text-cream font-semibold hover:bg-espresso-hover transition-colors shadow-lift text-sm"
              >
                Submit Verification Claim
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
