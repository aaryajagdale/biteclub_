import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const SignupPage: React.FC = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signup(firstName, lastName, email, password);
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
            Create your account.
          </h1>
          <p className="text-sm text-muted-brown">
            Join thousands of café lovers discovering their next favorite spot.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
                First Name
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Purv"
                className="w-full px-4 py-3 rounded-2xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso uppercase tracking-wider mb-1.5">
                Last Name
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Patel"
                className="w-full px-4 py-3 rounded-2xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm transition-colors"
              />
            </div>
          </div>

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
              className="w-full px-4 py-3 rounded-2xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm transition-colors"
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
              className="w-full px-4 py-3 rounded-2xl bg-sand/40 border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso text-sm transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-4 px-6 rounded-full bg-espresso text-cream font-semibold hover:bg-espresso-hover transition-colors shadow-lift flex items-center justify-center gap-2 text-sm group"
          >
            <span>Create Account</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-sm text-muted-brown mt-8">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-espresso hover:underline">
            Log In
          </Link>
        </p>

      </div>
    </div>
  );
};
