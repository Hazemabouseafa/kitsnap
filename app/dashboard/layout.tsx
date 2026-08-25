'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap, LayoutDashboard, Layers, Inbox, CreditCard, ExternalLink, Sparkles, User, CheckCircle2, ChevronDown, Plus } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [activeSlug, setActiveSlug] = useState('alexrivers');

  const navItems = [
    { href: '/dashboard', label: 'Kit Editor & Preview', icon: LayoutDashboard },
    { href: '/dashboard/kits', label: 'Unlimited Kits Manager', icon: Layers },
    { href: '/dashboard/inquiries', label: 'Brand Inquiries CRM', icon: Inbox },
    { href: '/dashboard/billing', label: 'Subscription & Billing ($9/mo)', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm">
                <Zap className="w-4 h-4 fill-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">Kit<span className="text-indigo-600">Snap</span></span>
            </Link>

            {/* Active Kit Switcher Pill */}
            <div className="hidden md:flex items-center gap-2 bg-slate-100 border border-slate-200/80 px-3 py-1.5 rounded-lg text-xs">
              <span className="text-slate-500 font-medium">Active Kit:</span>
              <span className="font-bold text-slate-900 font-mono">/u/{activeSlug}</span>
              <a
                href={`/u/${activeSlug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-700 p-0.5 ml-1"
                title="View live public kit"
              >
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-2.5 py-1 rounded-full text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Pro ($9/mo)</span>
            </div>
            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="Alex Rivers"
                className="w-8 h-8 rounded-full border border-slate-200 object-cover"
              />
              <span className="hidden sm:inline text-xs font-bold text-slate-800">Alex Rivers</span>
            </div>
          </div>
        </div>

        {/* Horizontal Navigation Sub-Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1 text-xs font-bold">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 py-3 px-4 border-b-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-indigo-600 text-indigo-600 bg-indigo-50/30'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'}
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  );
}