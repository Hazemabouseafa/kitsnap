'use client';

import React from 'react';
import Link from 'next/link';
import { Logo } from './logo';
import { Sparkles, ArrowRight, User } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Logo size="md" />
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="#storyboard" className="hover:text-indigo-600 transition-colors">How It Works</Link>
          <Link href="#features" className="hover:text-indigo-600 transition-colors">Features</Link>
          <Link href="/u/alexrivers" className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Live Creator Demo</span>
          </Link>
          <Link href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link>
        </nav>
        <div className="flex items-center gap-3">
          {/* Sign In Button for Existing Paying Customers */}
          <Link
            href="/auth/login"
            className="text-sm font-bold text-slate-700 hover:text-indigo-600 px-3.5 py-2 rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-1.5"
          >
            <User className="w-4 h-4" />
            <span>Sign In</span>
          </Link>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl shadow-sm shadow-indigo-600/30 hover:shadow-md transition-all active:scale-[0.98]"
          >
            <span>Create Your Kit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}