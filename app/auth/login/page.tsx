'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import { SocialAuthButtons } from '@/components/social-auth-buttons';
import { useAuth } from '@/lib/auth-context';
import { ArrowRight, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('alex.rivers@kitsnap.io');
  const [password, setPassword] = useState('••••••••••••');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await login(email);
    router.push('/dashboard');
  };

  const handleGoogleLogin = async (profile: { name: string; email: string }) => {
    setIsSubmitting(true);
    await login(profile.email);
    router.push('/dashboard');
  };

  const handleAppleLogin = async (profile: { name: string; email: string }) => {
    setIsSubmitting(true);
    await login(profile.email);
    router.push('/dashboard');
  };

  const quickLogin = async (quickEmail: string) => {
    setIsSubmitting(true);
    await login(quickEmail);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="mb-6 flex justify-center"><Logo size="lg" /></div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Sign in to Creator Studio</h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">Manage your live media kits, rate cards, and brand deal inquiries.</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-card border border-slate-200 rounded-2xl sm:px-10 space-y-6">
          <div className="space-y-3">
            <SocialAuthButtons
              onGoogleSelect={handleGoogleLogin}
              onAppleSelect={handleAppleLogin}
              isLoading={isSubmitting}
            />
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-3 text-slate-400 text-xs uppercase font-bold tracking-wider">or sign in with email</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1.5">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">One-Click Demo Profiles:</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => quickLogin('alex.rivers@kitsnap.io')}
                className="p-2 bg-white hover:bg-indigo-50 hover:border-indigo-200 border border-slate-200 rounded-lg text-left transition-colors"
              >
                <div className="text-xs font-bold text-slate-900">Alex Rivers</div>
                <div className="text-[10px] text-slate-500">Tech & Lifestyle</div>
              </button>
              <button
                type="button"
                onClick={() => quickLogin('sarah.fit@kitsnap.io')}
                className="p-2 bg-white hover:bg-indigo-50 hover:border-indigo-200 border border-slate-200 rounded-lg text-left transition-colors"
              >
                <div className="text-xs font-bold text-slate-900">Sarah Jenkins</div>
                <div className="text-[10px] text-slate-500">Fitness Coach</div>
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md shadow-indigo-600/30 transition-all active:scale-[0.99] disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
            <span>New creator? </span>
            <Link href="/auth/register" className="font-bold text-indigo-600 hover:text-indigo-700">
              Create Your Kit ($9/mo)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}