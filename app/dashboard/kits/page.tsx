'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MediaKit } from '@/lib/types';
import { sampleMediaKits } from '@/lib/sample-data';
import { formatNumber, generateSlug } from '@/lib/utils';
import { Plus, Layers, ExternalLink, Copy, Check, Trash2, Edit3, Sparkles } from 'lucide-react';

export default function UnlimitedKitsPage() {
  const [kits, setKits] = useState<MediaKit[]>(sampleMediaKits);
  const [isCreating, setIsCreating] = useState(false);
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newCategory, setNewCategory] = useState('Gaming & Tech');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    async function loadKits() {
      try {
        const res = await fetch('/api/kits');
        if (res.ok) {
          const data = await res.json();
          if (data.kits) setKits(data.kits);
        }
      } catch (err) {}
    }
    loadKits();
  }, []);

  const handleCreateKit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDisplayName) return;
    const slug = generateSlug(newDisplayName);
    try {
      const res = await fetch('/api/kits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          displayName: newDisplayName,
          primaryCategory: newCategory,
          slug,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setKits(prev => [...prev, data.kit]);
      }
      setIsCreating(false);
      setNewDisplayName('');
    } catch (err) {}
  };

  const copyLink = (slug: string, id: string) => {
    const url = typeof window !== 'undefined' ? `${window.location.origin}/u/${slug}` : `https://kitsnap.io/u/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-subtle">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">Unlimited Media Kits Manager</h1>
            <span className="text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full">Pro Tier</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Create bespoke public kits with custom slugs for different sponsorships and creator niches.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreating(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Media Kit</span>
        </button>
      </div>

      {/* Create Modal */}
      {isCreating && (
        <div className="bg-white p-6 rounded-2xl border-2 border-indigo-200 shadow-card space-y-4 animate-slide-up max-w-xl">
          <h3 className="text-base font-bold text-slate-900">Create New Media Kit</h3>
          <form onSubmit={handleCreateKit} className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Kit Display Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Alex Rivers (Gaming & Hardware)"
                value={newDisplayName}
                onChange={(e) => setNewDisplayName(e.target.value)}
                className="w-full p-2.5 text-xs border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Primary Niche</label>
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full p-2.5 text-xs border border-slate-200 rounded-lg"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-lg">Create Kit</button>
              <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold text-xs rounded-lg">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Grid of kits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kits.map((kit) => (
          <div key={kit.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-200">
                  {kit.primaryCategory}
                </span>
                <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Live
                </span>
              </div>

              <div className="flex items-center gap-3">
                <img src={kit.avatarUrl} alt={kit.displayName} className="w-12 h-12 rounded-full border object-cover" />
                <div>
                  <h3 className="text-base font-bold text-slate-900">{kit.displayName}</h3>
                  <span className="text-xs font-mono text-indigo-600">/u/{kit.slug}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 mt-3 line-clamp-2">{kit.bio}</p>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                <div><div className="text-[10px] text-slate-400">Reach</div><div className="font-bold font-mono">{formatNumber(kit.statsSummary.totalReach)}</div></div>
                <div><div className="text-[10px] text-slate-400">Eng.</div><div className="font-bold font-mono text-indigo-600">{kit.statsSummary.avgEngagement}%</div></div>
                <div><div className="text-[10px] text-slate-400">Packages</div><div className="font-bold font-mono">{kit.rateCardPackages.length}</div></div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => copyLink(kit.slug, kit.id)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
              >
                {copiedId === kit.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
                <span>{copiedId === kit.id ? 'Copied' : 'Copy Link'}</span>
              </button>

              <a
                href={`/u/${kit.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-indigo-600 hover:bg-indigo-50 border border-indigo-200 rounded-lg transition-colors"
                title="View Public Kit"
              >
                <ExternalLink className="w-4 h-4" />
              </a>

              <Link
                href="/dashboard"
                className="p-2 text-slate-600 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
                title="Edit Kit in Studio"
              >
                <Edit3 className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}