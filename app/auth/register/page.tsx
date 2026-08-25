'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import { SocialAuthButtons } from '@/components/social-auth-buttons';
import { BuiltInPayPalCheckout } from '@/components/built-in-paypal-checkout';
import { useAuth } from '@/lib/auth-context';
import { generateSlug } from '@/lib/utils';
import { User, Mail, Lock, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [step, setStep] = useState<'register' | 'payment' | 'success'>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [slug, setSlug] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleManualRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setErrorMsg('Please fill in all fields.');
      return;
    }
    const finalSlug = slug.trim() || generateSlug(name);
    setSlug(finalSlug);
    setErrorMsg('');
    setStep('payment');
  };

  const handleGoogleAuth = (profile: { name: string; email: string }) => {
    setName(profile.name);
    setEmail(profile.email);
    setSlug(generateSlug(profile.name));
    setStep('payment');
  };

  const handleAppleAuth = (profile: { name: string; email: string }) => {
    setName(profile.name);
    setEmail(profile.email);
    setSlug(generateSlug(profile.name));
    setStep('payment');
  };

  const handlePaymentApproved = async (paymentData: any) => {
    await signup(name, email, slug || generateSlug(name));
    setStep('success');
    setTimeout(() => {
      router.push('/dashboard');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="mb-4 flex justify-center"><Logo size="lg" /></div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {step === 'register' ? 'Create Your Creator Kit' : step === 'payment' ? 'Complete Pro Subscription' : 'Welcome to KitSnap Pro!'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Flat $9/month • Unlimited Media Kits • Zero Free Trials
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg">
        {step === 'register' && (
          <div className="bg-white py-8 px-6 shadow-card border border-slate-200 rounded-2xl sm:px-10 space-y-6">
            <div className="space-y-3">
              <SocialAuthButtons
                onGoogleSelect={handleGoogleAuth}
                onAppleSelect={handleAppleAuth}
              />
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink mx-3 text-slate-400 text-xs uppercase font-bold tracking-wider">or enter details</span>
                <div className="flex-grow border-t border-slate-200"></div>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleManualRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Creator / Brand Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Rivers"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!slug || slug === generateSlug(name)) {
                        setSlug(generateSlug(e.target.value));
                      }
                    }}
                    className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    placeholder="Create a secure password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Claim Your Public Slug *</label>
                <div className="flex items-center">
                  <span className="px-3 py-2.5 text-xs bg-slate-100 border border-r-0 border-slate-200 rounded-l-lg text-slate-500 font-mono">
                    kitsnap.io/u/
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="username"
                    value={slug}
                    onChange={(e) => setSlug(generateSlug(e.target.value))}
                    className="w-full p-2.5 text-xs font-mono border border-slate-200 rounded-r-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md shadow-indigo-600/30 transition-all active:scale-[0.99] mt-2"
              >
                <span>Continue to Card Payment ($9/mo)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
              <span>Already have an account? </span>
              <Link href="/auth/login" className="font-bold text-indigo-600 hover:text-indigo-700">
                Sign In
              </Link>
            </div>
          </div>
        )}

        {step === 'payment' && (
          <div className="space-y-4">
            <BuiltInPayPalCheckout
              creatorName={name}
              creatorEmail={email}
              creatorSlug={slug || generateSlug(name)}
              amount="9.00"
              onSuccess={handlePaymentApproved}
            />
            <div className="text-center">
              <button
                type="button"
                onClick={() => setStep('register')}
                className="text-xs text-slate-500 hover:text-slate-800 underline"
              >
                ← Back to Edit Account Details
              </button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="bg-white p-8 shadow-card border border-slate-200 rounded-2xl text-center space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Welcome, {name}!</h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
              Your Pro subscription is active ($9/mo) and your custom media kit <strong className="text-indigo-600 font-mono">/u/{slug}</strong> is live!
            </p>
            <p className="text-xs text-slate-400">Entering your creator studio...</p>
            <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        )}
      </div>
    </div>
  );
}