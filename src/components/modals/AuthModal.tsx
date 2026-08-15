import React, { useState } from 'react';
import { X, Coffee, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'signup'
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-md bg-cream-card rounded-3xl p-6 sm:p-8 shadow-floating border border-border-cream overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-muted-brown hover:text-espresso p-1.5 rounded-full hover:bg-sand transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-full bg-espresso flex items-center justify-center text-cream font-serif font-bold text-lg">
            B
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-espresso">BiteClub</span>
        </div>

        {submitted ? (
          <div className="py-8 text-center animate-scaleIn">
            <div className="w-14 h-14 bg-sage/10 text-sage rounded-full flex items-center justify-center mx-auto mb-4">
              <Coffee className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-espresso mb-2">
              {mode === 'signup' ? 'Welcome to BiteClub!' : 'Welcome Back!'}
            </h3>
            <p className="text-sm text-muted-brown">
              Redirecting you to your café circle...
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h3 className="font-serif text-2xl font-bold text-espresso mb-1">
                {mode === 'signup' ? 'Join the community' : 'Log in to your account'}
              </h3>
              <p className="text-sm text-muted-brown">
                {mode === 'signup' 
                  ? 'Discover cafés, rate your favorite spots, and build your café circle.' 
                  : 'Welcome back! Enter your details to view your saved spots.'}
              </p>
            </div>

            <div className="flex bg-sand/60 p-1 rounded-2xl mb-6">
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all ${
                  mode === 'signup' 
                    ? 'bg-cream-card text-espresso shadow-soft' 
                    : 'text-muted-brown hover:text-espresso'
                }`}
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all ${
                  mode === 'login' 
                    ? 'bg-cream-card text-espresso shadow-soft' 
                    : 'text-muted-brown hover:text-espresso'
                }`}
              >
                Log In
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso transition-colors text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso transition-colors text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 px-6 rounded-full bg-espresso text-cream font-semibold hover:bg-espresso-hover transition-colors shadow-lift flex items-center justify-center gap-2 group text-sm"
              >
                <span>{mode === 'signup' ? 'Get Started' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>

            <p className="text-xs text-center text-muted-brown mt-6">
              By continuing, you agree to BiteClub's Terms of Service and Privacy Policy.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
