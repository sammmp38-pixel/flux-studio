import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserProfile, UserRole } from '../types';
import { DEMO_SEEKERS } from '../data/demoData';

interface AuthContextType {
  user: UserProfile | null;
  activeRoleMode: UserRole;
  isAuthenticated: boolean;
  login: (email: string, role?: UserRole) => void;
  logout: () => void;
  switchRoleMode: (role: UserRole) => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
  showOnboarding: boolean;
  setShowOnboarding: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('workbridge_user');
    return saved ? JSON.parse(saved) : DEMO_SEEKERS[0]; // Default logged in as Rahul Sharma
  });

  const [activeRoleMode, setActiveRoleMode] = useState<UserRole>(() => {
    return user?.role || 'seeker';
  });

  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('workbridge_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('workbridge_user');
    }
  }, [user]);

  const login = (email: string, role: UserRole = 'seeker') => {
    const found = DEMO_SEEKERS.find(s => s.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setUser(found);
      setActiveRoleMode(found.role);
    } else {
      // Create new account snapshot
      const newUser: UserProfile = {
        id: `user_${Date.now()}`,
        email,
        fullName: email.split('@')[0].replace('.', ' '),
        role,
        country: 'India',
        state: 'Maharashtra',
        city: 'Mumbai',
        languages: ['English', 'Hindi'],
        skills: ['General Work'],
        experienceYears: 1,
        bio: 'New WorkBridge AI member ready to connect and earn.',
        availability: 'Available now',
        preferredWorkType: ['Daily', 'Local'],
        remoteLocalPreference: 'Local',
        verified: false,
        profileStrength: 60,
        rating: 5.0,
        reviewCount: 0,
        createdAt: new Date().toISOString()
      };
      setUser(newUser);
      setActiveRoleMode(role);
      setShowOnboarding(true);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const switchRoleMode = (role: UserRole) => {
    setActiveRoleMode(role);
    if (user) {
      const updated = { ...user, role };
      setUser(updated);
    }
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    if (user) {
      const newUser = { ...user, ...updated };

      // Calculate profile strength
      let strength = 40;
      if (newUser.fullName) strength += 10;
      if (newUser.phone) strength += 10;
      if (newUser.bio && newUser.bio.length > 20) strength += 10;
      if (newUser.skills && newUser.skills.length >= 3) strength += 15;
      if (newUser.verified) strength += 15;

      newUser.profileStrength = Math.min(strength, 100);
      setUser(newUser);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      activeRoleMode,
      isAuthenticated: !!user,
      login,
      logout,
      switchRoleMode,
      updateProfile,
      showOnboarding,
      setShowOnboarding
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
