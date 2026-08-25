'use client';

import React, { useState, useEffect } from 'react';
import { sampleMediaKits } from '@/lib/sample-data';
import { MediaKit } from '@/lib/types';
import { formatNumber } from '@/lib/utils';
import { CheckCircle2, Share2, Check } from 'lucide-react';
import { LiveRateCalculator } from '@/components/live-rate-calculator';
import { BookingModal } from '@/components/booking-modal';
import Link from 'next/link';

export default function PublicCreatorKitPage({ params }: { params: { username: string } }) {
  const username = params.username.toLowerCase();
  const [kit, setKit] = useState<MediaKit | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<{ packageId: string; title: string; price: number; quantity: number }[]>([]);
  const [calculatedTotal, setCalculatedTotal] = useState(0);

  useEffect(() => {
    try {
      const allCustomKits = JSON.parse(localStorage.getItem('kitsnap_custom_kits') || '{}');
      if (allCustomKits[username]) {
        setKit(allCustomKits[username]);
        return;
      }
      const activeKit = localStorage.getItem('kitsnap_active_kit');
      if (activeKit) {
        const parsed = JSON.parse(activeKit);
        if (parsed.slug && parsed.slug.toLowerCase() === username) {
          setKit(parsed);
          return;
        }
      }
    } catch (e) {}

    const matched = sampleMediaKits.find(k => k.slug.toLowerCase() === username);
    if (matched) {
      setKit(matched);
    } else {
      const cleanName = username.replace(/[._-]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      const dynamicKit: MediaKit = {
        ...sampleMediaKits[0],
        id: 'kit_' + username,
        displayName: cleanName,
        slug: username,
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
        tagline: 'Professional Content Creator & Brand Partner',
        bio: 'Official live media kit & rate card for ' + cleanName + '. Explore verified social reach, audience metrics, and book sponsorship packages directly below.',
      };
      setKit(dynamicKit);
    }
  }, [username]);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleOpenBooking = (items: any[], total: number) => {
    setSelectedItems(items);
    setCalculatedTotal(total);
    setIsBookingOpen(true);
  };

  if (!kit) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-indigo-500 selection:text-white pb-16">
      <div className="bg-white border-b border-slate-200/80 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-xs shadow-sm">
              KS
            </div>
            <span className="text-xs font-bold text-slate-900">Kit<span className="text-indigo-600">Snap</span> Verified</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{isCopied ? 'Copied Link!' : 'Share Kit'}</span>
            </button>
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-1 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg shadow-sm transition-all"
            >
              <span>Build Your Kit ($9/mo)</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full mt-6 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <img
              src={kit.avatarUrl}
              alt={kit.displayName}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-indigo-600 shadow-md flex-shrink-0"
            />
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {kit.displayName}
                </h1>
                {kit.verifiedBadge && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Verified Creator</span>
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-slate-700">{kit.tagline}</p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                {kit.bio}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center pt-4 border-t border-slate-100">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="text-[11px] font-bold text-slate-400 uppercase">Total Reach</div>
              <div className="text-lg font-black text-slate-900 font-mono mt-0.5">
                {formatNumber(kit.statsSummary.totalReach)}
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="text-[11px] font-bold text-slate-400 uppercase">Avg Engagement</div>
              <div className="text-lg font-black text-indigo-600 font-mono mt-0.5">
                {kit.statsSummary.avgEngagement}%
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="text-[11px] font-bold text-slate-400 uppercase">Monthly Views</div>
              <div className="text-lg font-black text-slate-900 font-mono mt-0.5">
                {formatNumber(kit.statsSummary.monthlyImpressions)}
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="text-[11px] font-bold text-slate-400 uppercase">Avg Views / Post</div>
              <div className="text-lg font-black text-slate-900 font-mono mt-0.5">
                {formatNumber(kit.statsSummary.avgViews)}
              </div>
            </div>
          </div>
        </div>

        {kit.brandLogos && kit.brandLogos.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Previous Brand Collaborations</h3>
            <div className="flex flex-wrap gap-2.5">
              {kit.brandLogos.map((brand) => (
                <span key={brand.id} className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-xs rounded-xl shadow-2xs">
                  {brand.name}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-4">
          <LiveRateCalculator
            packages={kit.rateCardPackages}
            creatorName={kit.displayName}
            onOpenBooking={handleOpenBooking}
          />
        </div>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        mediakitId={kit.id}
        creatorName={kit.displayName}
        selectedItems={selectedItems}
        totalAmount={calculatedTotal}
      />
    </div>
  );
}