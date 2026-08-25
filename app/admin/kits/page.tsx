'use client';

import React, { useState } from 'react';
import { sampleMediaKits } from '@/lib/sample-data';
import { ExternalLink, CheckCircle2, Eye, Star, Search, ShieldCheck } from 'lucide-react';
import { formatNumber } from '@/lib/utils';

export default function AdminKitsPage() {
  const [kits, setKits] = useState(sampleMediaKits);

  const togglePublished = (id: string) => {
    setKits(kits.map(k => k.id === id ? { ...k, isPublished: !k.isPublished } : k));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">All Media Kits Catalog</h1>
          <p className="text-xs text-slate-500">Global directory of all creator media kits and rate cards.</p>
        </div>
        <div className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200">
          {kits.length} Live Public Kits
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {kits.map((kit) => (
          <div key={kit.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-4">
            <div className="flex items-start gap-3.5">
              <img src={kit.avatarUrl} alt={kit.displayName} className="w-12 h-12 rounded-full object-cover border-2 border-indigo-600 shadow-sm" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-sm text-slate-900 truncate">{kit.displayName}</h3>
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />
                </div>
                <p className="text-xs text-slate-500 truncate">{kit.tagline}</p>
                <a href={`/u/${kit.slug}`} target="_blank" className="inline-flex items-center gap-1 text-xs font-mono font-bold text-indigo-600 hover:underline mt-0.5">
                  <span>kitsnap.io/u/{kit.slug}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs py-2 bg-slate-50 rounded-xl border border-slate-100">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold">Reach</div>
                <div className="font-bold font-mono text-slate-900">{formatNumber(kit.statsSummary.totalReach)}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold">Engagement</div>
                <div className="font-bold font-mono text-indigo-600">{kit.statsSummary.avgEngagement}%</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold">Packages</div>
                <div className="font-bold font-mono text-slate-900">{kit.rateCardPackages.length} items</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <button
                type="button"
                onClick={() => togglePublished(kit.id)}
                className={`px-3 py-1 rounded-lg font-bold text-[11px] ${
                  kit.isPublished ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {kit.isPublished ? 'Published & Live' : 'Unpublished'}
              </button>
              <a
                href={`/u/${kit.slug}`}
                target="_blank"
                className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg flex items-center gap-1 text-[11px] transition-colors"
              >
                <span>Open Public Page</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}