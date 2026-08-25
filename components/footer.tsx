import React from 'react';
import Link from 'next/link';
import { Zap, ShieldCheck, Check, Sparkles, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pt-12 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1 */}
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Zap className="w-4 h-4 fill-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Kit<span className="text-indigo-600">Snap</span></span>
            </Link>
            <p className="text-sm text-slate-600 max-w-sm">
              The lightning-fast, high-converting live media kit & dynamic rate card builder for nano-influencers and creators. Built for serious creators who close deals.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200/80 px-3 py-1.5 rounded-md w-fit">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Flat $9/mo • Zero Free Trials • Cancel Anytime</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="#features" className="hover:text-indigo-600">Live Rate Calculator</Link></li>
              <li><Link href="/u/alexrivers" className="hover:text-indigo-600">Sample Tech Media Kit</Link></li>
              <li><Link href="/u/sarahfit" className="hover:text-indigo-600">Sample Fitness Media Kit</Link></li>
              <li><Link href="/dashboard" className="hover:text-indigo-600">Creator Dashboard</Link></li>
              <li><Link href="#pricing" className="hover:text-indigo-600">Pricing & Guarantee</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/dashboard/billing" className="hover:text-indigo-600">Subscription & Billing</Link></li>
              <li><a href="mailto:support@kitsnap.io" className="hover:text-indigo-600">Brand Support</a></li>
              <li><span className="text-slate-400 cursor-not-allowed">Terms of Service</span></li>
              <li><span className="text-slate-400 cursor-not-allowed">Privacy Policy</span></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} KitSnap Technologies Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for creators who value speed & clarity.
          </p>
        </div>
      </div>
    </footer>
  );
}