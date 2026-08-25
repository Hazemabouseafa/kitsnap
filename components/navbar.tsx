"use client";

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
            <Zap className="w-5 h-5 fill-white text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold tracking-tight text-slate-900">Kit<span className="text-indigo-600">Snap</span></span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-200/60">Pro</span>
            </div>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="#storyboard" className="hover:text-indigo-600 transition-colors">How It Works</Link>
          <Link href="#features" className="hover:text-indigo-600 transition-colors">Features</Link>
          <Link href="/u/alexrivers" className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Live Creator Demo</span>
          </Link>
          <Link href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <Link 
            href="/dashboard" 
            className="hidden sm:inline-flex text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg shadow-sm shadow-indigo-600/30 hover:shadow-md transition-all active:scale-[0.98]"
          >
            <span>Create Your Kit</span>
            <span className="hidden xs:inline text-xs text-indigo-200 font-normal">($9/mo)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </header>
  );
}