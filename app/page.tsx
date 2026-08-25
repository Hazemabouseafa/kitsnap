'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Storyboard } from '@/components/storyboard';
import { FeatureGrid } from '@/components/feature-grid';
import { InteractiveHeroDemo } from '@/components/interactive-hero-demo';
import { Sparkles, ArrowRight, ShieldCheck, Check, Zap, CheckCircle2, Star, HelpCircle, Users, BarChart2 } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 hero-gradient-bg border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Top Trust Pill */}
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200/80 text-indigo-700 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 shadow-sm animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>The #1 Live Rate Card & Media Kit Tool</span>
          </div>

          {/* Punchy Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-[1.1] animate-slide-up">
            Land brand deals like a pro. <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 bg-clip-text text-transparent">
              Build a media kit in 60 seconds
            </span>
          </h1>

          {/* Vibrant Subheadline */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed animate-slide-up">
            Replace clumsy 50MB PDFs with verified, live-hosted media kits and interactive rate cards. Let sponsors calculate their package budget and book you instantly.
          </p>

          {/* CTA & Anti-Trial Trust Text */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
            <Link
              href="/auth/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-xl hover:shadow-indigo-600/40 transition-all active:scale-[0.98] group"
            >
              <span>Create Your Kit — $9/mo</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/u/alexrivers"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-sm hover:shadow transition-all"
            >
              <span>Explore Demo Kit</span>
            </Link>
          </div>

          {/* Trust Text Badge */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>No free trials • Zero transaction fees • Cancel anytime</span>
          </div>

          {/* Interactive Live Demo Widget in Hero */}
          <InteractiveHeroDemo />

        </div>
      </section>

      {/* MODULE 1: CARTOON & ILLUSTRATED STORYBOARD */}
      <Storyboard />

      {/* MODULE 1: FEATURE GRID */}
      <FeatureGrid />

      {/* PRICING SECTION ($9/mo Pro Tier, No Free Trials) */}
      <section id="pricing" className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5" /> Simple Transparent Pricing
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            One Low Price. Unlimited Brand Deals.
          </h2>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
            No complex tier ladders, no revenue commissions taken from your contracts, and zero fake free trials.
          </p>

          {/* Main $9/mo Pro Card */}
          <div className="mt-12 max-w-md mx-auto bg-gradient-to-b from-indigo-50/50 to-white rounded-3xl border-2 border-indigo-600 p-8 shadow-elevated relative text-left">
            <div className="absolute -top-3.5 right-8 bg-indigo-600 text-white text-xs font-extrabold uppercase px-3 py-1 rounded-full shadow-sm">
              All-Inclusive Pro Tier
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold text-slate-900 font-mono">$9</span>
              <span className="text-sm font-semibold text-slate-500">/ month</span>
            </div>
            <p className="text-xs text-slate-600 mt-1 font-medium">
              Billed monthly • Instant setup • Cancel anytime with one click
            </p>

            <div className="my-6 pt-6 border-t border-slate-200 space-y-3.5 text-sm text-slate-700">
              {[
                'Unlimited live-hosted Media Kits (Custom Slugs)',
                'Interactive Real-Time Rate Calculator Widget',
                'Direct "Book This Creator" Brand Inquiry CRM',
                'Verified Follower Counts (TikTok, IG, YouTube, X)',
                '"Trusted By" Brand Partner Logo Showcase',
                '0% Sponsorship Commission Fees (Keep 100% of deals)',
                'Mobile-First Corporate Responsive Design',
              ].map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5 font-medium">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <Link
              href="/auth/register"
              className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base py-3.5 px-6 rounded-xl shadow-md shadow-indigo-600/30 hover:shadow-lg transition-all active:scale-[0.99]"
            >
              <span>Get Started — $9/mo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-[11px] text-center text-slate-400 mt-3">
              Zero Free Trials Policy • Instant Account Activation
            </p>
          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
            <p className="text-sm text-slate-600 mt-2">Everything you need to know about KitSnap</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Why do you charge $9/mo with no free trial?',
                a: 'Free trials attract non-serious spammers and lead to bloated features. At $9/mo flat, KitSnap is priced so that closing even a single $500 sponsorship pays for over 4 years of the software.'
              },
              {
                q: 'How does the Interactive Rate Calculator help close brand deals?',
                a: 'Brands hate endless email ping-pong asking for rate cards. When marketing managers see itemized deliverables with transparent pricing and live total package calculation, they submit campaign briefs 3.4x faster.'
              },
              {
                q: 'Can I create separate media kits for different sponsorship niches?',
                a: 'Yes! KitSnap allows unlimited media kits with custom slugs (e.g. kitsnap.io/u/alex-tech and kitsnap.io/u/alex-gaming) under your single $9/mo subscription.'
              },
              {
                q: 'Do you take any commission from my brand sponsorships?',
                a: 'Never. You keep 100% of your earnings. KitSnap does not act as a middleman or take any transaction cut.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl p-5 border border-slate-200 shadow-subtle">
                <h4 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  {faq.q}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed pl-6">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-20 bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to pitch brands like a top 1% creator?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-indigo-200 max-w-xl mx-auto">
            Build your live media kit in 60 seconds and start sharing your link today.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-base rounded-xl shadow-lg transition-all active:scale-[0.98]"
            >
              <span>Get Started Now ($9/mo)</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-xs text-indigo-300/80 mt-4">No free trials • Cancel anytime with 1-click</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}