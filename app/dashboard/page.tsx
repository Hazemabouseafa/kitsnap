'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { KitEditor } from '@/components/kit-editor';
import { LivePreviewPane } from '@/components/live-preview-pane';
import { sampleMediaKits } from '@/lib/sample-data';
import { MediaKit } from '@/lib/types';
import { Check } from 'lucide-react';

export default function DashboardStudioPage() {
  const { currentKit, updateKit } = useAuth();
  const [saveSuccess, setSaveSuccess] = useState(false);
  const kitToRender = currentKit || sampleMediaKits[0];

  const handleKitUpdate = (updated: MediaKit) => {
    updateKit(updated);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">Creator Studio</h1>
            <span className="text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full">
              /u/{kitToRender.slug}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Edit your live profile, social reach metrics, and dynamic rate cards in real-time.
          </p>
        </div>
        {saveSuccess && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-xl text-xs font-bold animate-fade-in">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>Saved & Published Live!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <KitEditor kit={kitToRender} onUpdate={handleKitUpdate} />
        </div>
        <div className="lg:col-span-5 sticky top-20 min-h-[700px]">
          <LivePreviewPane kit={kitToRender} />
        </div>
      </div>
    </div>
  );
}