'use client';

import React, { useState, useEffect } from 'react';
import { MediaKit } from '@/lib/types';
import { sampleMediaKits } from '@/lib/sample-data';
import { KitEditor } from '@/components/kit-editor';
import { LivePreviewPane } from '@/components/live-preview-pane';
import { Sparkles, Layers, ArrowUpRight } from 'lucide-react';

export default function DashboardMainPage() {
  const [kits, setKits] = useState<MediaKit[]>(sampleMediaKits);
  const [activeKitId, setActiveKitId] = useState<string>(sampleMediaKits[0].id);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/kits');
        if (res.ok) {
          const data = await res.json();
          if (data.kits && data.kits.length > 0) {
            setKits(data.kits);
            setActiveKitId(data.kits[0].id);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const activeKit = kits.find(k => k.id === activeKitId) || kits[0];

  const handleSaveKit = (updated: MediaKit) => {
    setKits(prev => prev.map(k => k.id === updated.id ? updated : k));
  };

  if (loading || !activeKit) {
    return (
      <div className="h-96 flex items-center justify-center text-indigo-600 font-semibold">
        <span>Loading Creator Studio...</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Top Kit Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Select Kit to Edit:</span>
          <div className="flex gap-1.5 overflow-x-auto">
            {kits.map(k => (
              <button
                key={k.id}
                type="button"
                onClick={() => setActiveKitId(k.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  k.id === activeKit.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}
                }`}
              >
                {k.displayName} (/u/{k.slug})
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Changes sync in real time to the live preview pane</span>
        </div>
      </div>

      {/* Split Studio: Editor on Left, Live Preview on Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 min-h-[750px]">
        <div className="xl:col-span-6 h-full">
          <KitEditor key={activeKit.id} initialKit={activeKit} onSaveKit={handleSaveKit} />
        </div>
        <div className="xl:col-span-6 h-full">
          <LivePreviewPane kit={activeKit} />
        </div>
      </div>
    </div>
  );
}