'use client';

import React, { useState } from 'react';
import { Settings, ShieldCheck, DollarSign, Server, Key, Check } from 'lucide-react';

export default function AdminSettingsPage() {
  const [planPrice, setPlanPrice] = useState('9.00');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg('Platform settings saved successfully.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle">
        <h1 className="text-xl font-bold text-slate-900">Platform System Settings</h1>
        <p className="text-xs text-slate-500">Configure global platform parameters, subscription pricing, and API keys.</p>
      </div>

      {savedMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
          <span>{savedMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Pricing Configuration */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <DollarSign className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-sm text-slate-900">Subscription & Pricing Settings</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Pro Monthly Subscription ($ USD)
              </label>
              <input
                type="number"
                step="0.01"
                value={planPrice}
                onChange={(e) => setPlanPrice(e.target.value)}
                className="w-full p-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
              <p className="text-[10px] text-slate-400 mt-1">Standard flat fee for all creators ($9.00 default).</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Free Trials Policy
              </label>
              <input
                type="text"
                disabled
                value="Zero Free Trials (Enforced)"
                className="w-full p-2.5 text-sm bg-slate-100 text-slate-600 border border-slate-200 rounded-lg font-bold"
              />
            </div>
          </div>
        </div>

        {/* Integration Status */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Server className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-sm text-slate-900">Connected Integrations</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-900">PayPal Smart Gateway</div>
                <div className="text-[11px] text-slate-500 font-mono">NEXT_PUBLIC_PAYPAL_CLIENT_ID</div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full text-[10px]">Ready</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-900">Supabase PostgreSQL Database</div>
                <div className="text-[11px] text-slate-500 font-mono">DATABASE_URL / SUPABASE_KEY</div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full text-[10px]">Ready</span>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md shadow-indigo-600/30 transition-all active:scale-[0.99]"
        >
          Save System Settings
        </button>
      </form>
    </div>
  );
}