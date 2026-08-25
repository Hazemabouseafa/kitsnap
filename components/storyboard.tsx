'use client';

import React from 'react';
import { AlertCircle, Clock, Zap, CheckCircle2, TrendingUp, DollarSign, FileX, Sparkles, Send } from 'lucide-react';

export function Storyboard() {
  return (
    <section id="storyboard" className="py-20 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      
      {/* Section Header */}
      <div className="max-w-4xl mx-auto text-center px-4 mb-16">
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          The Creator Evolution
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          How Smart Creators Stop Losing Brand Deals
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
          Static PDF attachments get buried, outdated, and ignored. Here is how KitSnap transforms your pitching workflow from chaotic to closed deals.
        </p>
      </div>

      {/* 3 Cartoon Panels Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* PANEL 1: THE STRUGGLE (Cartoon PDF Nightmare) */}
        <div className="bg-white rounded-2xl border-2 border-red-100 p-6 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between relative group">
          <div className="absolute -top-3.5 left-6 bg-red-500 text-white text-[11px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
            Panel 1 • The PDF Struggle
          </div>

          {/* Cartoon Illustration Graphic */}
          <div className="mt-4 mb-6 bg-red-50/60 rounded-xl p-5 border border-red-100 flex flex-col items-center justify-center min-h-[190px] relative overflow-hidden">
            {/* SVG Cartoon Graphic */}
            <div className="relative">
              {/* Creator with head in hands / frustrated bubble */}
              <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Desk */}
                <rect x="15" y="88" width="90" height="6" rx="3" fill="#cbd5e1" />
                {/* Heavy PDF Stack with Warning */}
                <rect x="25" y="45" width="40" height="42" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 3" />
                <text x="45" y="65" fill="#dc2626" fontSize="9" fontWeight="bold" textAnchor="middle">PDF</text>
                <text x="45" y="76" fill="#ef4444" fontSize="7" textAnchor="middle">48.2 MB</text>
                {/* Frustrated Face */}
                <circle cx="85" cy="55" r="18" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
                {/* Squinting stressed eyes */}
                <path d="M78 52L83 55M78 55L83 52" stroke="#854d0e" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M87 52L92 55M87 55L92 52" stroke="#854d0e" strokeWidth="1.5" strokeLinecap="round" />
                {/* Frown */}
                <path d="M80 64C83 60 87 60 90 64" stroke="#854d0e" strokeWidth="2" strokeLinecap="round" />
                {/* Sweat Drop */}
                <path d="M96 44C96 46 94 48 94 48C94 48 92 46 92 44C92 42.89 92.89 42 94 42C95.11 42 96 42.89 96 44Z" fill="#38bdf8" />
                {/* Red Error Bubble */}
                <circle cx="30" cy="30" r="10" fill="#ef4444" />
                <path d="M30 26V31M30 34H30.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            
            {/* Cartoon Dialogue Badges */}
            <div className="absolute top-2 right-2 bg-white text-red-600 text-[10px] font-bold px-2 py-1 rounded shadow border border-red-200 transform rotate-3">
              "File too large to attach!"
            </div>
            <div className="absolute bottom-2 left-2 bg-white text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded shadow border border-slate-200">
              Follower stats: 8 months old ❌
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <FileX className="w-5 h-5 text-red-500" />
              The PDF Nightmare
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Design Canva slides for 4 hours, export a giant 45MB PDF, watch emails bounce, and realize your follower count and rate card were already outdated yesterday.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 text-xs font-semibold text-red-600 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4" />
            Result: 85% of brand emails get ghosted
          </div>
        </div>

        {/* PANEL 2: THE SETUP (60-Second KitSnap Sync) */}
        <div className="bg-white rounded-2xl border-2 border-indigo-200 p-6 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between relative group">
          <div className="absolute -top-3.5 left-6 bg-indigo-600 text-white text-[11px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
            Panel 2 • The 60s Setup
          </div>

          {/* Cartoon Illustration Graphic */}
          <div className="mt-4 mb-6 bg-indigo-50/70 rounded-xl p-5 border border-indigo-100 flex flex-col items-center justify-center min-h-[190px] relative overflow-hidden">
            <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Browser / Card Screen */}
              <rect x="15" y="20" width="90" height="75" rx="6" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
              <rect x="15" y="20" width="90" height="14" rx="6" fill="#e0e7ff" />
              <circle cx="23" cy="27" r="2.5" fill="#ef4444" />
              <circle cx="30" cy="27" r="2.5" fill="#f59e0b" />
              <circle cx="37" cy="27" r="2.5" fill="#10b981" />
              {/* URL bar */}
              <rect x="44" y="24" width="54" height="6" rx="3" fill="#ffffff" />
              <text x="47" y="29" fill="#4338ca" fontSize="4.5" fontWeight="bold">kitsnap.io/u/alex</text>
              {/* Interactive Sliders / Inputs */}
              <rect x="22" y="42" width="40" height="8" rx="2" fill="#f1f5f9" />
              <rect x="22" y="42" width="24" height="8" rx="2" fill="#4f46e5" />
              <text x="68" y="48" fill="#1e1b4b" fontSize="6" fontWeight="bold">$850</text>
              
              <rect x="22" y="55" width="40" height="8" rx="2" fill="#f1f5f9" />
              <rect x="22" y="55" width="32" height="8" rx="2" fill="#3b82f6" />
              <text x="68" y="61" fill="#1e1b4b" fontSize="6" fontWeight="bold">$1,400</text>
              
              {/* Lightning Bolt Instant Sync */}
              <circle cx="95" cy="65" r="14" fill="#4f46e5" />
              <path d="M96 57L90 66H96L94 73L101 63H95L96 57Z" fill="#ffffff" />
            </svg>

            {/* Floating feature pills */}
            <div className="absolute top-2 left-2 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
              ⚡ Live link generated!
            </div>
            <div className="absolute bottom-2 right-2 bg-white text-indigo-700 text-[10px] font-semibold px-2 py-0.5 rounded shadow border border-indigo-200">
              Interactive rate sliders ✓
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-600" />
              Paste Links & Rate Cards
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Paste your social handles, define itemized deliverable pricing (Reel, TikTok, Dedicated Video), and get a branded public link (<span className="text-indigo-600 font-semibold font-mono">kitsnap.io/u/yourname</span>).
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            Time to launch: Less than 60 seconds
          </div>
        </div>

        {/* PANEL 3: THE SUCCESS (Direct Brand Deal Closed) */}
        <div className="bg-white rounded-2xl border-2 border-emerald-100 p-6 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between relative group">
          <div className="absolute -top-3.5 left-6 bg-emerald-600 text-white text-[11px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
            Panel 3 • The Deal Won
          </div>

          {/* Cartoon Illustration Graphic */}
          <div className="mt-4 mb-6 bg-emerald-50/70 rounded-xl p-5 border border-emerald-100 flex flex-col items-center justify-center min-h-[190px] relative overflow-hidden">
            <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Creator Celebrating */}
              <circle cx="60" cy="50" r="18" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
              {/* Happy Eyes */}
              <path d="M53 47C53 45 56 45 56 47" stroke="#854d0e" strokeWidth="2" strokeLinecap="round" />
              <path d="M64 47C64 45 67 45 67 47" stroke="#854d0e" strokeWidth="2" strokeLinecap="round" />
              {/* Big Smile */}
              <path d="M54 54C57 59 63 59 66 54" stroke="#854d0e" strokeWidth="2.5" strokeLinecap="round" />
              {/* Party Hat */}
              <polygon points="60,22 52,36 68,36" fill="#4f46e5" />
              <circle cx="60" cy="22" r="2.5" fill="#f59e0b" />
              
              {/* Brand Deal Notification Card */}
              <rect x="18" y="76" width="84" height="26" rx="5" fill="#ffffff" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="28" cy="89" r="6" fill="#10b981" />
              <path d="M26 89L27.5 90.5L30.5 87.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <text x="38" y="86" fill="#0f172a" fontSize="6.5" fontWeight="bold">New Brand Booking!</text>
              <text x="38" y="94" fill="#059669" fontSize="6" fontWeight="bold">+$2,450.00 • Notion Sponsor</text>
            </svg>

            {/* Floating Toast Badges */}
            <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow flex items-center gap-1">
              <DollarSign className="w-3 h-3" />
              Contract Ready
            </div>
            <div className="absolute bottom-1 left-2 bg-white text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded shadow border border-emerald-200">
              Zero back-and-forth emails
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              Brands Calculate & Book
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Marketing leads select the deliverables they want on your live calculator, review total transparent costs, and submit their campaign brief directly into your dashboard.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 text-xs font-semibold text-emerald-600 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Result: 3.4x faster brand contract sign-offs
          </div>
        </div>

      </div>

    </section>
  );
}