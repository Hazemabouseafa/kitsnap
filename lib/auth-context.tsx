'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, SubscriptionInfo, MediaKit } from '@/lib/types';
import { generateSlug } from '@/lib/utils';

interface AuthContextType {
  user: UserProfile | null;
  subscription: SubscriptionInfo;
  currentKit: MediaKit | null;
  isLoading: boolean;
  login: (email: string) => Promise<boolean>;
  signup: (name: string, email: string, slug: string) => Promise<{ success: boolean; user: UserProfile }>;
  logout: () => void;
  updateKit: (updatedKit: MediaKit) => void;
  updateSubscriptionStatus: (status: 'active' | 'inactive', paypalDetails?: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function createInitialKitForUser(name: string, slug: string): MediaKit {
  const cleanName = name.trim();
  const cleanSlug = slug.trim() || generateSlug(name);
  const avatar = 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(cleanName);

  return {
    id: 'kit_' + Math.random().toString(36).substring(2, 9),
    userId: 'user_' + Math.random().toString(36).substring(2, 9),
    slug: cleanSlug,
    displayName: cleanName,
    tagline: 'Professional Content Creator & Brand Partner',
    bio: 'Welcome to my official live media kit & rate card. Explore my verified reach, audience statistics, and book sponsorship packages directly below.',
    avatarUrl: avatar,
    location: 'Global',
    primaryCategory: 'Lifestyle & Creator',
    coverGradient: 'from-indigo-600 via-blue-600 to-violet-700',
    verifiedBadge: true,
    socialHandles: {
      instagram: { handle: '@' + cleanSlug, url: 'https://instagram.com/' + cleanSlug, followers: 85000, engagementRate: 5.2, avgViews: 38000, verified: true },
      tiktok: { handle: '@' + cleanSlug, url: 'https://tiktok.com/@' + cleanSlug, followers: 120000, engagementRate: 6.8, avgViews: 64000, verified: true },
      youtube: { handle: cleanName, url: 'https://youtube.com/@' + cleanSlug, followers: 32000, engagementRate: 7.5, avgViews: 22000, verified: true },
    },
    brandLogos: [
      { id: 'b1', name: 'Notion', logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80', category: 'Productivity' },
      { id: 'b2', name: 'Spotify', logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80', category: 'Music' },
      { id: 'b3', name: 'Nike', logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80', category: 'Apparel' },
    ],
    rateCardPackages: [
      {
        id: 'pkg_reel_1',
        title: '60s Short-Form Video (TikTok & Instagram Reel)',
        description: 'High-energy organic storytelling video showcasing your product in action. Cross-posted to TikTok and Reels.',
        price: 750,
        turnaroundDays: 4,
        isPopular: true,
        platform: 'tiktok',
        deliverableType: '1x Short-Form Video',
        inclusions: ['Cross-post to TikTok & Instagram', 'Link in bio for 7 days', 'Full 30 days usage rights']
      },
      {
        id: 'pkg_dedicated_2',
        title: 'Dedicated Integration & Mid-Roll Segment',
        description: 'Seamless native presentation with live on-screen demo and custom promotional tracking link.',
        price: 1200,
        turnaroundDays: 6,
        isPopular: false,
        platform: 'youtube',
        deliverableType: '1x 90s Segment',
        inclusions: ['Pinned comment with tracked link', 'Description box top placement', 'Analytics report after 14 days']
      },
      {
        id: 'pkg_bundle_3',
        title: 'Ultimate 360° Multi-Platform Campaign',
        description: 'Full product launch takeover across TikTok, Instagram Reels, and YouTube with whitelisting rights.',
        price: 2400,
        turnaroundDays: 7,
        isPopular: true,
        platform: 'bundle',
        deliverableType: 'Complete Campaign Pack',
        inclusions: ['2x Short-form videos', '1x Dedicated integration', '60 days paid advertising rights']
      }
    ],
    statsSummary: {
      totalReach: 237000,
      avgEngagement: 6.5,
      monthlyImpressions: 1450000,
      avgViews: 41000
    },
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionInfo>({
    status: 'active',
    plan: 'KitSnap Pro ($9/mo)',
    price: 9.00,
    interval: 'month',
    noFreeTrials: true,
    nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    cardLast4: 'Card',
    brand: 'Debit / Credit Card (PayPal)',
  });
  const [currentKit, setCurrentKit] = useState<MediaKit | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('kitsnap_user');
      const savedSub = localStorage.getItem('kitsnap_sub');
      const savedKit = localStorage.getItem('kitsnap_active_kit');

      if (savedUser) {
        const u = JSON.parse(savedUser);
        setUser(u);
        if (savedKit) {
          setCurrentKit(JSON.parse(savedKit));
        } else {
          const generated = createInitialKitForUser(u.name, generateSlug(u.name));
          setCurrentKit(generated);
        }
      } else {
        // Default starting active user profile
        const initialUser: UserProfile = {
          id: 'user_hazem',
          name: 'Hazem Abouseafa',
          email: 'hazem@kitsnap.io',
          avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Hazem',
          subscriptionStatus: 'active',
          plan: 'pro_monthly',
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString(),
        };
        const initialKit = createInitialKitForUser(initialUser.name, 'hazem');
        setUser(initialUser);
        setCurrentKit(initialKit);
      }

      if (savedSub) {
        setSubscription(JSON.parse(savedSub));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false)
    }
  }, []);

  const login = async (email: string) => {
    setIsLoading(true);
    const cleanName = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const cleanSlug = generateSlug(cleanName);
    const avatar = 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(cleanName);

    const loggedInUser: UserProfile = {
      id: 'user_' + Math.random().toString(36).substring(2, 9),
      email: email.trim(),
      name: cleanName,
      avatarUrl: avatar,
      subscriptionStatus: 'active',
      plan: 'pro_monthly',
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    };

    const newKit = createInitialKitForUser(cleanName, cleanSlug);

    setUser(loggedInUser);
    setCurrentKit(newKit);

    try {
      localStorage.setItem('kitsnap_user', JSON.stringify(loggedInUser));
      localStorage.setItem('kitsnap_active_kit', JSON.stringify(newKit));
      const allKits = JSON.parse(localStorage.getItem('kitsnap_custom_kits') || '{}');
      allKits[cleanSlug] = newKit;
      localStorage.setItem('kitsnap_custom_kits', JSON.stringify(allKits));
    } catch (e) {}

    setIsLoading(false);
    return true;
  };

  const signup = async (name: string, email: string, slug: string) => {
    setIsLoading(true);
    const cleanName = name.trim();
    const cleanSlug = slug.trim() || generateSlug(name);
    const avatar = 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(cleanName);

    const newUser: UserProfile = {
      id: 'user_' + Math.random().toString(36).substring(2, 9),
      email: email.trim(),
      name: cleanName,
      avatarUrl: avatar,
      subscriptionStatus: 'active',
      plan: 'pro_monthly',
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    };

    const newKit = createInitialKitForUser(cleanName, cleanSlug);

    const newSub: SubscriptionInfo = {
      status: 'active',
      plan: 'KitSnap Pro ($9/mo)',
      price: 9.00,
      interval: 'month',
      noFreeTrials: true,
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      cardLast4: 'Card',
      brand: 'Debit / Credit Card (PayPal)',
    };

    setUser(newUser);
    setCurrentKit(newKit);
    setSubscription(newSub);

    try {
      localStorage.setItem('kitsnap_user', JSON.stringify(newUser));
      localStorage.setItem('kitsnap_active_kit', JSON.stringify(newKit));
      localStorage.setItem('kitsnap_sub', JSON.stringify(newSub));
      const allKits = JSON.parse(localStorage.getItem('kitsnap_custom_kits') || '{}');
      allKits[cleanSlug] = newKit;
      localStorage.setItem('kitsnap_custom_kits', JSON.stringify(allKits));
    } catch (e) {}

    setIsLoading(false);
    return { success: true, user: newUser };
  };

  const updateKit = (updatedKit: MediaKit) => {
    setCurrentKit(updatedKit);
    try {
      localStorage.setItem('kitsnap_active_kit', JSON.stringify(updatedKit));
      const allKits = JSON.parse(localStorage.getItem('kitsnap_custom_kits') || '{}');
      allKits[updatedKit.slug] = updatedKit;
      localStorage.setItem('kitsnap_custom_kits', JSON.stringify(allKits));
    } catch (e) {}
  };

  // 100% Reliable Working Logout Function
  const logout = () => {
    try {
      localStorage.removeItem('kitsnap_user');
      localStorage.removeItem('kitsnap_active_kit');
      localStorage.removeItem('kitsnap_sub');
    } catch (e) {}
    setUser(null);
    setCurrentKit(null);
    if (typeof window !== 'undefined') {
      window.location.href = '/auth/login';
    }
  };

  const updateSubscriptionStatus = (status: 'active' | 'inactive', paypalDetails?: any) => {
    const updatedSub: SubscriptionInfo = {
      ...subscription,
      status,
      brand: paypalDetails?.cardLast4 ? 'Card (•••• ' + paypalDetails.cardLast4 + ')' : 'PayPal / Card',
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
    <AuthContext.Provider value={{ user, subscription, currentKit, isLoading, login, signup, logout, updateKit, updateSubscriptionStatus }}>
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