'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  DollarSign,
  Users,
  Layers,
  TrendingUp,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Eye,
  ExternalLink,
  ShieldCheck,
  Download,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import { formatCurrency, formatNumber } from '@/lib/utils';

export default function AdminOverviewPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock platform users
  const [users, setUsers] = useState([
    { id: 'u_1', name: 'Alex Rivers', email: 'alex.rivers@kitsnap.io', slug: 'alexrivers', plan: 'KitSnap Pro', price: '$9/mo', status: 'active', joined: 'Aug 24, 2026', totalDeals: '$18,400' },
    { id: 'u_2', name: 'Sarah Jenkins', email: 'sarah.fit@kitsnap.io', slug: 'sarahfit', plan: 'KitSnap Pro', price: '$9/mo', status: 'active', joined: 'Aug 23, 2026', totalDeals: '$24,200' },
    { id: 'u_3', name: 'Marcus Vance', email: 'marcus@vancecreative.com', slug: 'marcusvance', plan: 'KitSnap Pro', price: '$9/mo', status: 'active', joined: 'Aug 22, 2026', totalDeals: '$9,800' },
    { id: 'u_4', name: 'Elena Rostova', email: 'elena@beautyvibes.io', slug: 'elenarostova', plan: 'KitSnap Pro', price: '$9/mo', status: 'active', joined: 'Aug 21, 2026', totalDeals: '$14,500' },
    { id: 'u_5', name: 'Liam Chen', email: 'liam@chengaming.gg', slug: 'liamchen', plan: 'KitSnap Pro', price: '$9/mo', status: 'inactive', joined: 'Aug 19, 2026', totalDeals: '$4,100' },
  ]);

  // Recent Brand Deals Captured on Platform
  const recentDeals = [
    { id: 'inq_1', creator: 'Alex Rivers', brand: 'Notion Labs', amount: 850, date: '2 hours ago', status: 'accepted' },
    { id: 'inq_2', creator: 'Sarah Jenkins', brand: 'Gymshark', amount: 3400, date: '5 hours ago', status: 'new' },
    { id: 'inq_3', creator: 'Alex Rivers', brand: 'Raycast', amount: 1400, date: '1 day ago', status: 'reviewed' },
    { id: 'inq_4', creator: 'Marcus Vance', brand: 'Figma', amount: 1100, date: '2 days ago', status: 'accepted' },
  ];

  const toggleUserStatus = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u));
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900">Executive Admin Command Center</h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">Live v1.0</span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Total platform oversight: creator subscriptions, live media kits, PayPal transactions, and deal pipeline.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => alert('Exporting platform CSV analytics report...')}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors border border-slate-200"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Monthly Recurring (MRR)</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><DollarSign className="w-4 h-4" /></div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-2">$14,850.00</div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 mt-1">
            <TrendingUp className="w-3 h-3" />
            <span>+18.4% vs last month ($9/mo flat)</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Paid Creators</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Users className="w-4 h-4" /></div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-2">1,650</div>
          <div className="text-[11px] font-bold text-slate-500 mt-1">
            100% active paid memberships
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Live Media Kits</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center"><Layers className="w-4 h-4" /></div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-2">2,840</div>
          <div className="text-[11px] font-bold text-blue-600 mt-1">
            Hosted on global edge CDN
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Deal Flow Captured</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center"><Sparkles className="w-4 h-4" /></div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-2">$482,500.00</div>
          <div className="text-[11px] font-bold text-amber-600 mt-1">
            Zero transaction fees taken
          </div>
        </div>
      </div>

      {/* Creator Users Management Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">Active Creator Accounts</h3>
            <p className="text-xs text-slate-500">Manage subscriptions, impersonate logins, and inspect media kits.</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by name or slug..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100">
                <th className="pb-3">Creator</th>
                <th className="pb-3">Public Slug</th>
                <th className="pb-3">Subscription</th>
                <th className="pb-3">Joined</th>
                <th className="pb-3">Total Deals</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.slug.toLowerCase().includes(searchTerm.toLowerCase())).map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 font-bold text-slate-900">
                    <div>{user.name}</div>
                    <div className="text-[11px] font-normal text-slate-500">{user.email}</div>
                  </td>
                  <td className="py-3.5 font-mono text-indigo-600 font-bold">
                    <a href={`/u/${user.slug}`} target="_blank" className="hover:underline flex items-center gap-1">
                      <span>/u/{user.slug}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleUserStatus(user.id)}
                      className={`px-2 py-0.5 rounded-full font-bold text-[10px] uppercase cursor-pointer ${
                        user.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {user.status} ($9/mo)
                    </button>
                  </td>
                  <td className="py-3.5 text-slate-500">{user.joined}</td>
                  <td className="py-3.5 font-bold font-mono text-slate-900">{user.totalDeals}</td>
                  <td className="py-3.5 text-right space-x-2">
                    <Link
                      href="/dashboard"
                      target="_blank"
                      className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 font-bold rounded-lg transition-colors"
                    >
                      Impersonate
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Sponsorship Inquiries Stream */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">Recent Sponsorship Inquiries (Global CRM)</h3>
          <Link href="/admin/inquiries" className="text-xs font-bold text-indigo-600 hover:underline">View All Inquiries →</Link>
        </div>
        <div className="divide-y divide-slate-100">
          {recentDeals.map((deal) => (
            <div key={deal.id} className="py-3 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-slate-900">{deal.brand}</span>
                <span className="text-slate-400 mx-1.5">booked</span>
                <span className="font-bold text-indigo-600">{deal.creator}</span>
                <span className="text-slate-400 ml-2">• {deal.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono font-extrabold text-slate-900">{formatCurrency(deal.amount)}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  deal.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : deal.status === 'reviewed' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                }`}
                >
                  {deal.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}