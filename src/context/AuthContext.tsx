import React, { createContext, useContext, useState } from 'react';

export interface UserProfile {
  name: string;
  handle: string;
  city: string;
  avatar: string;
  initials: string;
  bio: string;
  stats: {
    visited: number;
    favorites: number;
    avgRating: number;
  };
  topCafes: string[];
  recentReviewsCount: number;
}

export const purvPatelUser: UserProfile = {
  name: 'Purv Patel',
  handle: '@purvpatel',
  city: 'Mumbai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
  initials: 'PP',
  bio: 'Specialty coffee lover & café hopper exploring Bandra, Fort, and beyond.',
  stats: {
    visited: 27,
    favorites: 8,
    avgRating: 4.3
  },
  topCafes: ['Subko Coffee', 'The Garden Room', 'Maison Pastry Room'],
  recentReviewsCount: 14
};

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserProfile | null;
  login: (email?: string, password?: string) => void;
  signup: (firstName?: string, lastName?: string, email?: string, password?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>(null);

  const login = () => {
    setIsAuthenticated(true);
    setUser(purvPatelUser);
  };

  const signup = (firstName?: string, lastName?: string) => {
    const fullName = firstName && lastName ? `${firstName} ${lastName}` : 'Purv Patel';
    const handle = firstName ? `@${firstName.toLowerCase()}` : '@purvpatel';
    
    setIsAuthenticated(true);
    setUser({
      ...purvPatelUser,
      name: fullName,
      handle: handle
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
