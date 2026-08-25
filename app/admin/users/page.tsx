'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, UserCheck, UserX, Shield, Trash2, ExternalLink, Mail, Check } from 'lucide-react';

export default function AdminUsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([
    { id: 'u_1', name: 'Alex Rivers', email: 'alex.rivers@kitsnap.io', slug: 'alexrivers', status: 'active', role: 'creator', kitsCount: 2, totalRevenue: '$18,400', date: 'Aug 24, 2026' },
    { id: 'u_2', name: 'Sarah Jenkins', email: 'sarah.fit@kitsnap.io', slug: 'sarahfit', status: 'active', role: 'creator', kitsCount: 1, totalRevenue: '$24,200', date: 'Aug 23, 2026' },
    { id: 'u_3', name: 'Marcus Vance', email: 'marcus@vancecreative.com', slug: 'marcusvance', status: 'active', role: 'creator', kitsCount: 3, totalRevenue: '$9,800', date: 'Aug 22, 2026' },
    { id: 'u_4', name: 'Elena Rostova', email: 'elena@beautyvibes.io', slug: 'elenarostova', status: 'active', role: 'creator', kitsCount: 1, totalRevenue: '$14,500', date: 'Aug 21, 2026' },
    { id: 'u_5', name: 'Liam Chen', email: 'liam@chengaming.gg', slug: 'liamchen', status: 'inactive', role: 'creator', kitsCount: 1, totalRevenue: '$4,100', date: 'Aug 19, 2026' },
  ]);

  const toggleStatus = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u));
  };

  const deleteUser = (id: string) => {
    if (confirm('Are you sure you want to remove this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Creators & Users Management</h1>
          <p className="text-xs text-slate-500">View, activate, or impersonate all creators on KitSnap.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Filter creators..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100">
                <th className="pb-3">Creator</th>
                <th className="pb-3">Public Slug</th>
                <th className="pb-3">Subscription Status</th>
                <th className="pb-3">Kits</th>
                <th className="pb-3">Deals Volume</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase())).map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 font-bold text-slate-900">
                    <div>{u.name}</div>
                    <div className="text-[11px] font-normal text-slate-500">{u.email}</div>
                  </td>
                  <td className="py-3.5 font-mono text-indigo-600 font-bold">
                    <a href={`/u/${u.slug}`} target="_blank" className="flex items-center gap-1 hover:underline">
                      <span>/u/{u.slug}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleStatus(u.id)}
                      className={`px-2 py-0.5 rounded-full font-bold text-[10px] uppercase cursor-pointer ${
                        u.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {u.status} ($9/mo)
                    </button>
                  </td>
                  <td className="py-3.5 font-bold">{u.kitsCount}</td>
                  <td className="py-3.5 font-mono font-bold text-slate-900">{u.totalRevenue}</td>
                  <td className="py-3.5 text-right space-x-2">
                    <Link
                      href="/dashboard"
                      target="_blank"
                      className="px-2.5 py-1 bg-indigo-50 text-indigo-600 font-bold rounded-lg hover:bg-indigo-100 transition-colors text-[11px]"
                    >
                      Impersonate
                    </Link>
                    <button
                      type="button"
                      onClick={() => deleteUser(u.id)}
                      className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors"
                      title="Delete User"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}