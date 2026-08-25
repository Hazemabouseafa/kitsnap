'use client';

import React, { useState } from 'react';
import { BrandInquiry } from '@/lib/types';
import { formatCurrency, timeAgo } from '@/lib/utils';
import { Mail, User, CheckCircle2, Clock, XCircle, ArrowUpRight } from 'lucide-react';

export function BrandInquiriesList({ initialInquiries }: { initialInquiries: BrandInquiry[] }) {
  const [inquiries, setInquiries] = useState<BrandInquiry[]>(initialInquiries);
  const [filter, setFilter] = useState<'all' | 'new' | 'accepted' | 'reviewed'>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<BrandInquiry | null>(initialInquiries[0] || null);

  const filtered = inquiries.filter(inq => filter === 'all' ? true : inq.status === filter);

  const updateStatus = async (id: string, newStatus: 'new' | 'reviewed' | 'accepted' | 'declined') => {
    try {
      await fetch('/api/inquiries', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status: newStatus }) });
      setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: newStatus } : inq));
      if (selectedInquiry && selectedInquiry.id === id) setSelectedInquiry(prev => prev ? { ...prev, status: newStatus } : null);
    } catch (err) {
      setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: newStatus } : inq));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
      <div className="lg:col-span-5 border-r border-slate-200 flex flex-col bg-slate-50/50">
        <div className="p-4 border-b border-slate-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2"><span className="text-xs font-bold uppercase tracking-wider text-slate-700">Brand Inquiries</span><span className="text-xs bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-full border border-indigo-200">{filtered.length}</span></div>
          <div className="flex gap-1 text-xs">{['all', 'new', 'accepted'].map(f => (<button key={f} type="button" onClick={() => setFilter(f as any)} className={`px-2.5 py-1 rounded-md capitalize font-semibold transition-colors ${filter === f ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{f}</button>))}</div>
        </div>
        <div className="divide-y divide-slate-200 overflow-y-auto flex-1">
          {filtered.length === 0 ? (<div className="p-8 text-center text-slate-500 text-sm">No inquiries in this tab.</div>) : (filtered.map(inq => { const isSelected = selectedInquiry?.id === inq.id; return (<div key={inq.id} onClick={() => setSelectedInquiry(inq)} className={`p-4 cursor-pointer transition-all ${isSelected ? 'bg-indigo-50/80 border-l-4 border-indigo-600' : 'hover:bg-slate-100/70 bg-white'}`}><div className="flex items-start justify-between gap-2"><div><h4 className="text-sm font-bold text-slate-900">{inq.brandName}</h4><p className="text-xs text-slate-600 font-medium">{inq.contactPerson}</p></div><span className="text-xs font-mono font-bold text-slate-900">{formatCurrency(inq.calculatedTotal)}</span></div><p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">{inq.projectBrief}</p><div className="mt-3 flex items-center justify-between text-[11px] text-slate-400"><span>{timeAgo(inq.createdAt)}</span><span className={`capitalize font-bold px-2 py-0.5 rounded text-[10px] ${inq.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : inq.status === 'new' ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-700'}`}>{inq.status}</span></div></div>); }))}
        </div>
      </div>
      <div className="lg:col-span-7 p-6 overflow-y-auto flex flex-col justify-between bg-white">
        {selectedInquiry ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div><div className="flex items-center gap-2"><h3 className="text-xl font-bold text-slate-900">{selectedInquiry.brandName}</h3><span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">Kit: /u/{selectedInquiry.mediakitSlug}</span></div><div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 mt-1.5"><span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {selectedInquiry.contactPerson}</span><span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {selectedInquiry.brandEmail}</span></div></div>
              <div className="text-right"><div className="text-xs text-slate-500">Calculated Value</div><div className="text-2xl font-extrabold font-mono text-indigo-600">{formatCurrency(selectedInquiry.calculatedTotal)}</div></div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Requested Deliverables</h4>{selectedInquiry.selectedDeliverables.map((item, idx) => (<div key={idx} className="flex items-center justify-between text-xs text-slate-800"><span className="font-medium">• {item.quantity}x {item.title}</span><span className="font-mono font-semibold text-slate-600">{formatCurrency(item.price * item.quantity)}</span></div>))}</div>
            <div><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Project Brief & Notes</h4><div className="p-4 bg-slate-50/70 border border-slate-200 rounded-xl text-sm text-slate-800 leading-relaxed">{selectedInquiry.projectBrief}</div></div>
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-2"><button type="button" onClick={() => updateStatus(selectedInquiry.id, 'accepted')} className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"><CheckCircle2 className="w-4 h-4" /> Accept Deal</button><button type="button" onClick={() => updateStatus(selectedInquiry.id, 'reviewed')} className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors">Mark Reviewed</button></div><a href={`mailto:${selectedInquiry.brandEmail}?subject=KitSnap Collab: ${encodeURIComponent(selectedInquiry.brandName)} x ${encodeURIComponent(selectedInquiry.creatorName)}`} className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"><Mail className="w-4 h-4" /> Reply via Email</a></div>
          </div>
        ) : (<div className="h-full flex items-center justify-center text-slate-400 text-sm">Select an inquiry to view brief and deliverables.</div>)}
      </div>
    </div>
  );
}