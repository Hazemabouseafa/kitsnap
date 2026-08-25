'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Zap, ArrowRight, ShieldCheck, Check, Lock } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('Alex Rivers');
  const [email, setEmail] = useState('alex.rivers@kitsnap.io');
  const [slug, setSlug] = useState('alexrivers');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      router.push('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2 group mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 fill-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">Kit<span className="text-indigo-600">Snap</span></span>
        </Link>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Create Your KitSnap Pro Account</h2>
        <p className="text-xs text-slate-600 mt-1">Flat $9/month • Unlimited Media Kits • Zero Free Trials</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg">
        <div className="bg-white py-8 px-6 shadow-card border border-slate-200 rounded-2xl sm:px-10 space-y-6">
          
          {/* Plan badge */}
          <div className="bg-indigo-50 border border-indigo-200/80 rounded-xl p-4 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-indigo-900 uppercase tracking-wider">KitSnap Pro Membership</div>
              <div className="text-xs text-indigo-700 mt-0.5">Unlimited kits, dynamic rate calculator, instant inquiries</div>
            </div>
            <div className="text-right">
              <div className="text-xl font-extrabold font-mono text-indigo-600">$9/mo</div>
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Creator Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Work Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Desired Public Slug</label>
              <div className="flex items-center">
                <span className="px-3 py-2 text-xs bg-slate-100 border border-r-0 border-slate-200 rounded-l-lg text-slate-500 font-mono">
                  kitsnap.io/u/
                </span>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full p-2 text-xs font-mono border border-slate-200 rounded-r-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md shadow-indigo-600/30 transition-all active:scale-[0.99] disabled:opacity-50 mt-2"
            >
              <Lock className="w-4 h-4" />
              <span>{isSubmitting ? 'Activating Pro Membership...' : 'Start Pro Membership ($9/mo)'}</span>
            </button>
          </form>

          <div className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>No free trials • Cancel anytime • Zero sponsorship fees</span>
          </div>
        </div>
      </div>
    </div>
  );
}