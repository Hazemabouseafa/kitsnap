'use client';



import React, { useState } from 'react';
import { MediaKit } from '@/lib/types';
import { formatNumber } from '@/lib/utils';
import { CheckCircle2, Smartphone, Monitor, ExternalLink } from 'lucide-react';
import { LiveRateCalculator } from './live-rate-calculator';
import { BookingModal } from './booking-modal';

export function LivePreviewPane({ kit }: { kit?: MediaKit }) {
  
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingItems, setBookingItems] = useState<{ packageId: string; title: string; price: number; quantity: number }[]>([]);
  const [bookingTotal, setBookingTotal] = useState(0);

  const handleOpenBooking = (items: any[], total: number) => {
    setBookingItems(items);
    setBookingTotal(total);
    setIsBookingOpen(true);
  };

  return (
    <div className="bg-slate-100 rounded-2xl border border-slate-200/90 p-3 sm:p-4 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-1 bg-white border border-slate-200 p-0.5 rounded-lg shadow-sm">
          <button
            type="button"
            onClick={() => setDeviceMode('desktop')}
            className={`p-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              deviceMode === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'}
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode('mobile')}
            className={`p-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              deviceMode === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'}
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>

        <a
          href={`/u/${kit.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200 shadow-sm"
        >
          <span>Open Public Kit</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="flex-1 overflow-y-auto flex justify-center items-start">
        <div
          className={`transition-all duration-300 bg-white border border-slate-200 rounded-2xl shadow-elevated overflow-hidden ${
            deviceMode === 'mobile' ? 'max-w-[390px] w-full min-h-[640px]' : 'w-full max-w-3xl'
          }`}
        >
          <div className="p-5 sm:p-7 space-y-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
              <img
                src={kit.avatarUrl}
                alt={kit.displayName}
                className="w-20 h-20 rounded-full border-2 border-indigo-600 object-cover shadow-sm"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-xl font-extrabold text-slate-900">{kit.displayName}</h1>
                  {kit.verifiedBadge && <CheckCircle2 className="w-4 h-4 text-indigo-600 fill-indigo-50" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-full">
                    {kit.primaryCategory}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-700 mt-1">{kit.tagline}</p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{kit.bio}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Total Reach</div>
                <div className="text-base font-extrabold text-slate-900 font-mono mt-0.5">
                  {formatNumber(kit.statsSummary.totalReach)}
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Avg Engagement</div>
                <div className="text-base font-extrabold text-indigo-600 font-mono mt-0.5">
                  {kit.statsSummary.avgEngagement}%
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Monthly Views</div>
                <div className="text-base font-extrabold text-slate-900 font-mono mt-0.5">
                  {formatNumber(kit.statsSummary.monthlyImpressions)}
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Avg Views/Post</div>
                <div className="text-base font-extrabold text-slate-900 font-mono mt-0.5">
                  {formatNumber(kit.statsSummary.avgViews)}
                </div>
              </div>
            </div>

            {kit.brandLogos && kit.brandLogos.length > 0 && (
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Trusted By Top Brands
                </h3>
                <div className="flex flex-wrap gap-2">
                  {kit.brandLogos.map(b => (
                    <span
                      key={b.id}
                      className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-800 rounded-lg border border-slate-200"
                    >
                      {b.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <LiveRateCalculator
              packages={kit.rateCardPackages}
              creatorName={kit.displayName}
              onOpenBooking={handleOpenBooking}
            />
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        mediakitId={kit.id}
        creatorName={kit.displayName}
        selectedItems={bookingItems}
        totalAmount={bookingTotal}
      />
    </div>
  );
}