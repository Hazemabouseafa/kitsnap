'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, SubscriptionInfo } from '@/lib/types';
import { sampleUser, sampleSubscription } from '@/lib/sample-data';

interface AuthContextType {
  user: UserProfile | null;
  subscription: SubscriptionInfo;
  isLoading: boolean;
  login: (email: string) => Promise<boolean>;
  signup: (name: string, email: string, slug: string) => Promise<{ success: boolean; user: UserProfile }>;
  logout: () => void;
  updateSubscriptionStatus: (status: 'active' | 'inactive', paypalDetails?: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(sampleUser);
  const [subscription, setSubscription] = useState<SubscriptionInfo>(sampleSubscription);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('kitsnap_user');
      const savedSub = localStorage.getItem('kitsnap_sub');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      if (savedSub) {
        setSubscription(JSON.parse(savedSub));
      }
    } catch (e) {}
  }, []);

  const login = async (email: string) => {
    setIsLoading(true);
    const loggedInUser: UserProfile = {
      ...sampleUser,
      email,
      name: email.split('@')[0].replace('.', ' ').replace(/^./, c => c.toUpperCase()),
    };
    setUser(loggedInUser);
    try {
      localStorage.setItem('kitsnap_user', JSON.stringify(loggedInUser));
    } catch (e) {}
    setIsLoading(false);
    return true;
  };

  const signup = async (name: string, email: string, slug: string) => {
    setIsLoading(true);
    const newUser: UserProfile = {
      id: 'user_' + Math.random().toString(36).substring(2, 9),
      email,
      name,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      subscriptionStatus: 'active',
      plan: 'pro_monthly',
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    const newSub: SubscriptionInfo = {
      status: 'active',
      plan: 'KitSnap Pro ($9/mo)',
      price: 9.00,
      interval: 'month',
      noFreeTrials: true,
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      cardLast4: 'PayPal',
      brand: 'PayPal',
    };
    setSubscription(newSub);
    try {
      localStorage.setItem('kitsnap_user', JSON.stringify(newUser));
      localStorage.setItem('kitsnap_sub', JSON.stringify(newSub));
    } catch (e) {}
    setIsLoading(false);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('kitsnap_user');
    } catch (e) {}
  };

  const updateSubscriptionStatus = (status: 'active' | 'inactive', paypalDetails?: any) => {
    const updatedSub: SubscriptionInfo = {
      ...subscription,
      status,
      brand: paypalDetails?.payerEmail ? `PayPal (${paypalDetails.payerEmail})` : 'PayPal',
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    };
    setSubscription(updatedSub);
    if (user) {
      const updatedUser = { ...user, subscriptionStatus: status };
      setUser(updatedUser);
      try {
        localStorage.setItem('kitsnap_user', JSON.stringify(updatedUser));
      } catch (e) {}
    }
    try {
      localStorage.setItem('kitsnap_sub', JSON.stringify(updatedSub));
    } catch (e) {}
  };

  return (
    <AuthContext.Provider value={{ user, subscription, isLoading, login, signup, logout, updateSubscriptionStatus }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}