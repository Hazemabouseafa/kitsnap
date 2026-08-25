'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/logo';
import {
  LayoutDashboard,
  Users,
  Layers,
  CreditCard,
  Inbox,
  Settings,
  ShieldCheck,
  ExternalLink,
  Bell,
  Search,
  Sparkles,
  LogOut
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { label: 'Executive Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Creators & Users', href: '/admin/users', icon: Users, badge: 'Active' },
    { label: 'All Media Kits', href: '/admin/kits', icon: Layers },
    { label: 'PayPal Transactions', href: '/admin/transactions', icon: CreditCard },
    { label: 'Platform Deal Flow', href: '/admin/inquiries', icon: Inbox },
    { label: 'System Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Admin Bar */}
      <header className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="sm" href="/admin" />
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-indigo-600 text-white px-2 py-0.5 rounded-full shadow-sm">
              Super Admin
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/dashboard"
              target="_blank"
              className="hidden sm:flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
            >
              <span>Creator Studio</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <Link
              href="/"
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1.5 rounded-lg transition-colors shadow-sm"
            >
              <span>Live Storefront</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full flex flex-col md:flex-row gap-6">
        {/* Admin Sidebar Navigation */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle p-3 space-y-1">
            <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Platform Management
            </div>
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
                    }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* System Health Card */}
          <div className="mt-4 bg-white rounded-2xl border border-slate-200 shadow-subtle p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between text-slate-700 font-bold">
              <span>System Health</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <div className="space-y-2 text-[11px] text-slate-600">
              <div className="flex justify-between">
                <span>PayPal Gateway</span>
                <span className="font-bold text-emerald-600">Connected</span>
              </div>
              <div className="flex justify-between">
                <span>Database Engine</span>
                <span className="font-bold text-emerald-600">PostgreSQL / Active</span>
              </div>
              <div className="flex justify-between">
                <span>Pro Plan Pricing</span>
                <span className="font-mono font-bold text-indigo-600">$9.00/mo</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Admin Content */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}