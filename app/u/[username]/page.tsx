'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { MediaKit } from '@/lib/types';
import { formatNumber, formatCurrency } from '@/lib/utils';
import { LiveRateCalculator } from '@/components/live-rate-calculator';
import { BookingModal } from '@/components/booking-modal';
import { CheckCircle2, Instagram, Video, Youtube, Twitter, MapPin, Zap, ShieldCheck, ArrowRight, ExternalLink, Sparkles, Send } from 'lucide-react';

export default function PublicMediaKitPage() {
  const params = useParams();
  const username = params?.username as string || 'alexrivers';
  const [kit, setKit] = useState<MediaKit | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<{ packageId: string; title: string; price: number; quantity: number }[]>([]);
  const [calculatedTotal, setCalculatedTotal] = useState(0);

  useEffect(() => {
    async function loadKit() {
      try {
        const res = await fetch(`/api/kits/${username}`);
        if (res.ok) {
          const data = await res.json();
          setKit(data.kit);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false)
      }
    }
    loadKit();
  }, [username]);

  const handleOpenBooking = (items: any[], total: number) => {
    setSelectedItems(items);
    setCalculatedTotal(total);
    setIsBookingOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex items-center gap-2 text-indigo-600 font-semibold">
          <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <span>Loading Media Kit...</span>
        </div>
      </div>
    );
  }

  if (!kit) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Media Kit Not Found</h2>
        <p className="text-slate-600 mt-2">The creator media kit "{username}" does not exist or is currently private.</p>
        <Link href="/" className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold text-sm">
          Return to KitSnap Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Verified Header Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Verified Media Kit</span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-mono text-slate-500 font-medium">kitsnap.io/u/{kit.slug}</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 bg-indigo-50 border border-indigo-200/80 px-2.5 py-1 rounded-md"
            >
              <span>Powered by KitSnap Pro</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Public Container */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-1 w-full space-y-8">
        
        {/* Creator Hero Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
            <img
              src={kit.avatarUrl}
              alt={kit.displayName}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white shadow-md object-cover ring-2 ring-indigo-500/30"
            />

            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{kit.displayName}</h1>
                {kit.verifiedBadge && <CheckCircle2 className="w-5 h-5 text-blue-600 fill-blue-50" />}
                <span className="text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 rounded-full">
                  {kit.primaryCategory}
                </span>
              </div>

              <p className="text-sm font-semibold text-slate-700">{kit.tagline}</p>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{kit.bio}</p>

              {kit.location && (
                <div className="flex items-center justify-center sm:justify-start gap-1 text-xs text-slate-500 pt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{kit.location}</span>
                </div>
              )}
            </div>
          </div>

          {/* Verified Stats Row */}
          <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Reach</div>
              <div className="text-xl font-extrabold text-slate-900 font-mono mt-1">
                {formatNumber(kit.statsSummary.totalReach)}
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Avg Engagement</div>
              <div className="text-xl font-extrabold text-indigo-600 font-mono mt-1">
                {kit.statsSummary.avgEngagement}%
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Monthly Views</div>
              <div className="text-xl font-extrabold text-slate-900 font-mono mt-1">
                {formatNumber(kit.statsSummary.monthlyImpressions)}
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Avg Views / Post</div>
              <div className="text-xl font-extrabold text-slate-900 font-mono mt-1">
                {formatNumber(kit.statsSummary.avgViews)}
              </div>
            </div>
          </div>
        </div>

        {/* Social Platforms Breakdown */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">Social Platforms & Demographics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {kit.socialHandles.tiktok && (
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">TT</div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">TikTok</div>
                    <div className="text-[11px] text-slate-500 font-mono">{kit.socialHandles.tiktok.handle}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-extrabold font-mono text-slate-900">{formatNumber(kit.socialHandles.tiktok.followers)}</div>
                  <div className="text-[10px] font-bold text-emerald-600">{kit.socialHandles.tiktok.engagementRate}% eng</div>
                </div>
              </div>
            )}
            {kit.socialHandles.instagram && (
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-amber-500 to-pink-600 text-white flex items-center justify-center font-bold text-xs">IG</div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Instagram</div>
                    <div className="text-[11px] text-slate-500 font-mono">{kit.socialHandles.instagram.handle}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-extrabold font-mono text-slate-900">{formatNumber(kit.socialHandles.instagram.followers)}</div>
                  <div className="text-[10px] font-bold text-emerald-600">{kit.socialHandles.instagram.engagementRate}% eng</div>
                </div>
              </div>
            )}
            {kit.socialHandles.youtube && (
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-red-600 text-white flex items-center justify-center font-bold text-xs">YT</div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">YouTube</div>
                    <div className="text-[11px] text-slate-500 font-mono">{kit.socialHandles.youtube.handle}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-extrabold font-mono text-slate-900">{formatNumber(kit.socialHandles.youtube.followers)}</div>
                  <div className="text-[10px] font-bold text-emerald-600">{kit.socialHandles.youtube.engagementRate}% eng</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Trusted By Brand Logos */}
        {kit.brandLogos && kit.brandLogos.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              Previous Sponsorship Collaborations
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              {kit.brandLogos.map(b => (
                <div key={b.id} className="flex items-center gap-2 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  <span className="text-xs font-bold text-slate-800">{b.name}</span>
                  {b.category && <span className="text-[10px] text-slate-400 font-medium">({b.category})</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Rate Calculator Widget */}
        <LiveRateCalculator
          packages={kit.rateCardPackages}
          creatorName={kit.displayName}
          onOpenBooking={handleOpenBooking}
        />

      </main>

      {/* Public Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <p>Hosted with <strong className="text-indigo-600">KitSnap Pro</strong> • Fast, Verified Media Kits for Creators</p>
      </footer>

      {/* Booking Modal */}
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