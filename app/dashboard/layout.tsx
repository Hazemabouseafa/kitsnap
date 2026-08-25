'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/logo';
import { useAuth } from '@/lib/auth-context';
import { sampleMediaKits } from '@/lib/sample-data';
import {
  LayoutDashboard,
  Layers,
  Inbox,
  CreditCard,
  ExternalLink,
  CheckCircle2,
  ChevronDown,
  Plus,
  LogOut
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, currentKit, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const activeKit = currentKit || sampleMediaKits[0];
  const activeSlug = activeKit?.slug || 'my-kit';
  const displayName = user?.name || activeKit?.displayName || 'Creator';
  const avatarUrl = user?.avatarUrl || activeKit?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80';

  const navItems = [
    { label: 'Kit Editor', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Unlimited Kits', href: '/dashboard/kits', icon: Layers, badge: 'Active' },
    { label: 'Brand Inquiries', href: '/dashboard/inquiries', icon: Inbox },
    { label: 'Billing ($9/mo)', href: '/dashboard/billing', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo size="sm" href="/dashboard" />
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl border border-slate-200/80 transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>/u/{activeSlug}</span>
                <ChevronDown className="w-3 h-3 text-slate-500" />
              </button>
              {isDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-card p-1.5 z-50 text-xs">
                  <div className="px-2.5 py-1.5 text-[10px] font-extrabold uppercase text-slate-400">Active Media Kit</div>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-indigo-50 text-indigo-700 font-bold"
                  >
                    <span>/u/{activeSlug}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                  </Link>
                  <Link
                    href="/dashboard/kits"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors mt-1 font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5 text-slate-400" />
                    <span>Create New Kit Slug</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`/u/${activeSlug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl border border-indigo-200 transition-colors"
            >
              <span>Live Public Kit</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <img
                src={avatarUrl}
                alt={displayName}
                className="w-8 h-8 rounded-full object-cover border border-slate-200 shadow-sm"
              />
              <div className="hidden md:block text-left text-xs">
                <div className="font-bold text-slate-900 leading-tight">{displayName}</div>
                <div className="text-[10px] text-emerald-600 font-bold uppercase">Pro Active ($9/mo)</div>
              </div>
              <button
                type="button"
                onClick={logout}
                title="Sign Out"
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full flex flex-col md:flex-row gap-6">
        <aside className="w-full md:w-56 flex-shrink-0">
          <nav className="bg-white rounded-2xl border border-slate-200 p-2 shadow-subtle space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                      isActive ? 'bg-indigo-700 text-indigo-100' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}