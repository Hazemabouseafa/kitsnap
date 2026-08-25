'use client';

import React, { useState } from 'react';
import { RateCardPackage } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Check, Plus, Minus, Clock, Send, ShieldCheck, Zap } from 'lucide-react';

interface LiveRateCalculatorProps {
  packages: RateCardPackage[];
  creatorName: string;
  onOpenBooking: (selectedItems: { packageId: string; title: string; price: number; quantity: number }[], total: number) => void;
  isCompact?: boolean;
}

export function LiveRateCalculator({
  packages,
  creatorName,
  onOpenBooking,
  isCompact = false
}: LiveRateCalculatorProps) {
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    const popular = packages.find(p => p.isPopular) || packages[0];
    if (popular) {
      initial[popular.id] = 1;
    }
    return initial;
  });

  const togglePackage = (pkgId: string) => {
    setSelectedMap(prev => {
      const next = { ...prev };
      if (next[pkgId]) {
        delete next[pkgId];
      } else {
        next[pkgId] = 1;
      }
      return next;
    });
  };

  const updateQuantity = (pkgId: string, delta: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedMap(prev => {
      const current = prev[pkgId] || 0;
      const updated = current + delta;
      const next = { ...prev };
      if (updated <= 0) {
        delete next[pkgId];
      } else {
        next[pkgId] = updated;
      }
      return next;
    });
  };

  const selectedList = Object.entries(selectedMap).map(([id, qty]) => {
    const pkg = packages.find(p => p.id === id);
    return {
      packageId: id,
      title: pkg ? pkg.title : 'Package',
      price: pkg ? pkg.price : 0,
      quantity: qty,
      turnaroundDays: pkg ? pkg.turnaroundDays : 3,
    };
  }).filter(item => item.quantity > 0);

  const subtotal = selectedList.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const hasBundleDiscount = selectedList.length >= 2;
  const discountAmount = hasBundleDiscount ? Math.round(subtotal * 0.05) : 0;
  const finalTotal = subtotal - discountAmount;
  const maxTurnaround = selectedList.reduce((max, item) => Math.max(max, item.turnaroundDays), 0);

  const handleBookClick = () => {
    onOpenBooking(
      selectedList.map(item => ({
        packageId: item.packageId,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
      })),
      finalTotal
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-50/90 via-slate-50 to-blue-50/80 p-5 sm:p-6 border-b border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">Live Rate Calculator</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Select Deliverables & Build Custom Package
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Click deliverables below to build your campaign scope. Real-time estimate with zero back-and-forth.
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-slate-600 bg-white/80 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-200/80 w-fit">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Guaranteed deliverables</span>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-3.5">
        {packages.map((pkg) => {
          const isSelected = !!selectedMap[pkg.id];
          const qty = selectedMap[pkg.id] || 0;
          return (
            <div
              key={pkg.id}
              onClick={() => togglePackage(pkg.id)}
              className={`relative cursor-pointer rounded-xl p-4 sm:p-5 transition-all duration-200 border-2 ${isSelected ? 'border-indigo-600 bg-indigo-50/30 shadow-subtle' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50/50 bg-white'}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 flex-1">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center mt-0.5 transition-colors border ${isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 bg-white text-transparent'}`}
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-bold text-slate-900">{pkg.title}</h4>
                      {pkg.isPopular && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200">
                          Popular
                        </span>
                      )}
                      <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {pkg.deliverableType}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{pkg.description}</p>
                    {pkg.inclusions && pkg.inclusions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                        {pkg.inclusions.map((inc, i) => (
                          <span key={i} className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                            <Check className="w-3.5 h-3.5 text-indigo-600 stroke-[3]" />
                            {inc}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 text-right">
                  <div className="text-lg sm:text-xl font-extrabold text-slate-900 font-mono">
                    {formatCurrency(pkg.price)}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{pkg.turnaroundDays}d turnaround</span>
                  </div>
                  {isSelected && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="mt-1 flex items-center border border-indigo-200 rounded-lg bg-white shadow-sm overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={(e) => updateQuantity(pkg.id, -1, e)}
                        className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                        title="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-slate-900 font-mono">{qty}x</span>
                      <button
                        type="button"
                        onClick={(e) => updateQuantity(pkg.id, 1, e)}
                        className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                        title="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 text-white p-5 sm:p-6 border-t border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
              <span>{selectedList.length} item{selectedList.length === 1 ? '' : 's'} selected</span>
              {maxTurnaround > 0 && (
                <>
                  <span>•</span>
                  <span className="text-slate-300">Est. turnaround: ~{maxTurnaround} days</span>
                </>
              )}
            </div>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white tracking-tight">
                {formatCurrency(finalTotal)}
              </span>
              {hasBundleDiscount && (
                <span className="text-xs sm:text-sm font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2 py-0.5 rounded">
                  5% Multi-Deliverable Discount (-{formatCurrency(discountAmount)})
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={selectedList.length === 0}
              onClick={handleBookClick}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all active:scale-[0.98] ${selectedList.length > 0 ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/40 hover:shadow-lg' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
            >
              <Send className="w-4 h-4" />
              <span>Book This Creator ({formatCurrency(finalTotal)})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}