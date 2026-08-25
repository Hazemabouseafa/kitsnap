'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Check, Send, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { BookingModal } from './booking-modal';

export function InteractiveHeroDemo() {
  const [selectedPackages, setSelectedPackages] = useState<string[]>(['p1', 'p2']);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const demoPackages = [
    {
      id: 'p1',
      title: '60s Short Video (TikTok & Reel)',
      type: '1x Short-Form Video',
      price: 850,
      turnaround: '4 days',
      popular: true,
    },
    {
      id: 'p2',
      title: 'Dedicated YouTube Mid-Roll (90s)',
      type: '1x 90s Integration',
      price: 1400,
      turnaround: '7 days',
      popular: false,
    },
    {
      id: 'p3',
      title: 'IG In-Depth Carousel + 3x Stories',
      type: '1x Carousel + Stories',
      price: 600,
      turnaround: '3 days',
      popular: false,
    },
  ];

  const togglePkg = (id: string) => {
    setSelectedPackages(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const total = demoPackages
    .filter(p => selectedPackages.includes(p.id))
    .reduce((sum, p) => sum + p.price, 0);

  const selectedObjects = demoPackages
    .filter(p => selectedPackages.includes(p.id))
    .map(p => ({
      packageId: p.id,
      title: p.title,
      price: p.price,
      quantity: 1,
    }));

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 bg-white rounded-2xl border border-slate-200/90 shadow-elevated overflow-hidden text-left animate-slide-up">
      <div className="bg-slate-100/90 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400/80"></span>
            <span className="w-3 h-3 rounded-full bg-amber-400/80"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-400/80"></span>
          </div>
          <span className="text-xs font-mono text-slate-500 ml-2 hidden sm:inline">
            kitsnap.io/u/alexrivers
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Live Creator Kit
          </span>
          <Link
            href="/u/alexrivers"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            Full View <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
            alt="Alex Rivers"
            className="w-14 h-14 rounded-full border-2 border-indigo-400 object-cover shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white">Alex Rivers</h3>
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              <span className="text-[10px] uppercase font-bold tracking-wider bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 px-2 py-0.5 rounded-full">
                Tech & Lifestyle
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              185K+ Audience • 1.2M Monthly Impressions • San Francisco, CA
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="bg-white/10 backdrop-blur rounded-lg px-3 py-1.5 text-center">
            <div className="text-[10px] text-slate-300">Avg Engagement</div>
            <div className="text-sm font-bold text-white font-mono">5.4%</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg px-3 py-1.5 text-center">
            <div className="text-[10px] text-slate-300">Avg Views</div>
            <div className="text-sm font-bold text-white font-mono">48K</div>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6 bg-white space-y-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Interactive Rate Card (Click deliverables to test calculator):
          </span>
          <span className="text-xs text-indigo-600 font-semibold">
            {selectedPackages.length} selected
          </span>
        </div>
        {demoPackages.map(pkg => {
          const isSelected = selectedPackages.includes(pkg.id);
          return (
            <div
              key={pkg.id}
              onClick={() => togglePkg(pkg.id)}
              className={`flex items-center justify-between p-3.5 rounded-xl border-2 transition-all cursor-pointer ${isSelected ? 'border-indigo-600 bg-indigo-50/40 shadow-sm' : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 bg-white text-transparent'}`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{pkg.title}</span>
                    {pkg.popular && (
                      <span className="text-[9px] font-bold uppercase bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                        Popular
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">{pkg.type} • {pkg.turnaround}</span>
                </div>
              </div>
              <span className="text-base font-extrabold font-mono text-slate-900">
                {formatCurrency(pkg.price)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-xs font-semibold text-slate-600 uppercase">Estimated Total:</span>
          <span className="text-2xl font-extrabold font-mono text-indigo-600">
            {formatCurrency(total)}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-sm hover:shadow transition-all"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Test "Book This Creator" Modal</span>
        </button>
      </div>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mediakitId="kit_alexrivers"
        creatorName="Alex Rivers"
        selectedItems={selectedObjects}
        totalAmount={total}
      />
    </div>
  );
}