import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-cream border-t border-border-cream/80 py-16 text-espresso">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border-cream">
          
          {/* Left Brand Summary */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-espresso text-cream flex items-center justify-center font-serif font-bold text-lg">
                B
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-espresso">
                BiteClub
              </span>
            </div>

            <p className="text-sm text-muted-brown max-w-sm font-serif italic">
              "Discover cafés. Share your taste. Find your people."
            </p>
          </div>

          {/* Right Navigation Columns */}
          <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div>
              <h4 className="text-xs font-semibold text-espresso uppercase tracking-wider mb-3">
                Explore
              </h4>
              <ul className="space-y-2 text-sm text-muted-brown">
                <li><a href="#discover" className="hover:text-espresso transition-colors">Discover</a></li>
                <li><a href="#community" className="hover:text-espresso transition-colors">Community</a></li>
                <li><a href="#discover" className="hover:text-espresso transition-colors">Popular Cafés</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-espresso uppercase tracking-wider mb-3">
                Product
              </h4>
              <ul className="space-y-2 text-sm text-muted-brown">
                <li><a href="#for-cafes" className="hover:text-espresso transition-colors">For Cafés</a></li>
                <li><a href="#about" className="hover:text-espresso transition-colors">About Us</a></li>
                <li><a href="#journal" className="hover:text-espresso transition-colors">Café Journal</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-espresso uppercase tracking-wider mb-3">
                Legal
              </h4>
              <ul className="space-y-2 text-sm text-muted-brown">
                <li><a href="#" className="hover:text-espresso transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-espresso transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-espresso transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-brown gap-4">
          <p>© 2026 BiteClub. Made for people who love cafés.</p>
          <p>Inspired by community-driven discovery.</p>
        </div>

      </div>
    </footer>
  );
};
