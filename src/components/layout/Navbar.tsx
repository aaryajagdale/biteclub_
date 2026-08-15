import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User as UserIcon, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  onOpenClaim?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenClaim }) => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled || location.pathname !== '/'
          ? 'bg-cream/95 backdrop-blur-md shadow-soft py-3 border-b border-border-cream/60'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to={isAuthenticated ? '/app' : '/'} className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-espresso text-cream flex items-center justify-center font-serif font-bold text-xl shadow-soft group-hover:scale-105 transition-transform">
              B
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-espresso">
              BiteClub
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-espresso/80">
            {isAuthenticated ? (
              <>
                <Link to="/app" className="nav-link-hover">
                  Discover
                </Link>
                <a href="#community" className="nav-link-hover">
                  Community
                </a>
                <a 
                  href="#for-cafes" 
                  onClick={() => onOpenClaim && onOpenClaim()} 
                  className="nav-link-hover"
                >
                  For Cafés
                </a>
              </>
            ) : (
              <>
                <a href="#discover" className="nav-link-hover">
                  Discover
                </a>
                <a href="#community" className="nav-link-hover">
                  Community
                </a>
                <a 
                  href="#for-cafes" 
                  onClick={() => onOpenClaim && onOpenClaim()} 
                  className="nav-link-hover"
                >
                  For Cafés
                </a>
                <a href="#about" className="nav-link-hover">
                  About
                </a>
              </>
            )}
          </nav>

          {/* Desktop Right Side Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full border border-border-cream bg-cream-card hover:bg-sand/60 transition-colors shadow-soft"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-semibold text-espresso">My Profile</span>
                  <ChevronDown className="w-4 h-4 text-muted-brown" />
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-cream-card rounded-2xl shadow-floating border border-border-cream py-2 z-50 animate-fadeIn">
                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-espresso hover:bg-sand/60 transition-colors"
                    >
                      <UserIcon className="w-4 h-4 text-sage" />
                      <span>View Profile</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-espresso hover:text-espresso/70 px-3 py-2 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="text-sm font-semibold text-cream bg-espresso hover:bg-espresso-hover px-5 py-2.5 rounded-full shadow-soft hover:shadow-lift transition-all active:scale-[0.98]"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-espresso hover:bg-sand/60 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cream-card border-b border-border-cream px-6 py-6 space-y-4 animate-fadeIn shadow-lift">
          <nav className="flex flex-col space-y-3 text-base font-medium text-espresso">
            {isAuthenticated ? (
              <>
                <Link
                  to="/app"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-border-cream/40"
                >
                  Discover
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-border-cream/40 font-bold text-sage"
                >
                  My Profile (@purvpatel)
                </Link>
              </>
            ) : (
              <>
                <a
                  href="#discover"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-border-cream/40"
                >
                  Discover
                </a>
                <a
                  href="#community"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-border-cream/40"
                >
                  Community
                </a>
                <a
                  href="#for-cafes"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-border-cream/40"
                >
                  For Cafés
                </a>
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2"
                >
                  About
                </a>
              </>
            )}
          </nav>
          <div className="pt-2 flex flex-col gap-2.5">
            {isAuthenticated ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full py-2.5 text-center text-sm font-semibold text-red-600 border border-red-200 rounded-full hover:bg-red-50"
              >
                Log Out
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 text-center text-sm font-semibold text-espresso border border-border-cream rounded-full hover:bg-sand"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 text-center text-sm font-semibold text-cream bg-espresso rounded-full hover:bg-espresso-hover"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
