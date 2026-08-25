'use client';

import React, { useState } from 'react';
import { sampleInquiries } from '@/lib/sample-data';
import { formatCurrency } from '@/lib/utils';
import { Inbox, Mail, CheckCircle2, Clock, Sparkles } from 'lucide-react';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState(sampleInquiries);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Platform Deal Flow CRM</h1>
          <p className="text-xs text-slate-500">Global log of incoming brand sponsorships and booking proposals.</p>
        </div>
        <div className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200">
          {inquiries.length} Active Deals
        </div>
      </div>

      <div className="space-y-3">
        {inquiries.map((inq) => (
          <div key={inq.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <span className="font-extrabold text-sm text-slate-900">{inq.brandName}</span>
                <span className="text-slate-400 mx-2">→</span>
                <span className="text-xs font-bold text-indigo-600">{inq.creatorName}</span>
                <span className="text-xs text-slate-400 ml-2">({inq.brandEmail})</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono font-black text-slate-900 text-sm">{formatCurrency(inq.calculatedTotal)}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  inq.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
                >
                  {inq.status}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
              {inq.projectBrief}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {inq.selectedDeliverables.map((d, i) => (
                <span key={i} className="text-[11px] font-semibold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-lg border border-indigo-200/80">
                  {d.quantity}x {d.title} ({formatCurrency(d.price)})
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}