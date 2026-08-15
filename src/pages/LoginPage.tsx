import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
    navigate('/app');
  };

  return (
    <div className="min-h-screen pt-28 pb-16 flex items-center justify-center p-4 bg-cream">
      <div className="w-full max-w-md bg-cream-card rounded-3xl p-8 sm:p-10 shadow-floating border border-border-cream">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 mb-8 justify-center">
          <div className="w-10 h-10 rounded-full bg-espresso text-cream flex items-center justify-center font-serif font-bold text-xl shadow-soft">
            B
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-espresso">
            BiteClub
          </span>
        </Link>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl font-bold text-espresso mb-2">
            Welcome back.
          </h1>
          <p className="text-sm text-muted-brown">
            Log in to continue your BiteClub journey.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="purv@example.com"
              className="w-full px-4 py-3.5 rounded-2xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3.5 rounded-2xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-4 px-6 rounded-full bg-espresso text-cream font-semibold hover:bg-espresso-hover transition-colors shadow-lift flex items-center justify-center gap-2 text-sm group"
          >
            <span>Log In</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>

        {/* Social Auth Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border-cream" />
          </div>
          <span className="relative bg-cream-card px-3 text-xs text-muted-brown font-medium uppercase tracking-wider">
            Or
          </span>
        </div>

        {/* Continue with Google */}
        <button
          type="button"
          onClick={() => {
            login();
            navigate('/app');
          }}
          className="w-full py-3.5 px-6 rounded-full bg-sand/60 hover:bg-sand border border-border-cream text-espresso font-semibold text-sm transition-colors flex items-center justify-center gap-3"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Footer Link */}
        <p className="text-center text-sm text-muted-brown mt-8">
          Don't have an account?{' '}
          <Link to="/signup" className="font-bold text-espresso hover:underline">
            Get Started
          </Link>
        </p>

      </div>
    </div>
  );
};
