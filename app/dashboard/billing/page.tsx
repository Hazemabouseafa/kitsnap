'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { PayPalButtonWrapper } from '@/components/paypal-button-wrapper';
import { formatCurrency } from '@/lib/utils';
import { ShieldCheck, CreditCard, Check, AlertCircle, RefreshCw, Zap, Download, Lock } from 'lucide-react';

export default function BillingPage() {
  const { subscription, updateSubscriptionStatus } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleCancel = () => {
    updateSubscriptionStatus('inactive');
    setSuccessMsg('Subscription paused. You can reactivate anytime.');
    setTimeout(() => setSuccessMsg(''), 3500);
  };

  const handlePaymentSuccess = (details: any) => {
    updateSubscriptionStatus('active', details);
    setShowCheckout(false);
    setSuccessMsg('PayPal Subscription Activated ($9/mo Pro)!');
    setTimeout(() => setSuccessMsg(''), 3500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-subtle">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-slate-900">Subscription & Billing Settings</h1>
          <span className="text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full">$9/mo Flat</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Manage your recurring PayPal Pro membership, payment method, and billing invoices.
        </p>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Active Plan Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-900">KitSnap Pro Membership</h3>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full capitalize ${
                subscription.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}
              }`}
              >
                {subscription.status}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Flat recurring PayPal plan with zero free trials</p>
          </div>

          <div className="text-right">
            <div className="text-3xl font-extrabold font-mono text-slate-900">$9.00<span className="text-xs text-slate-500 font-normal">/mo</span></div>
            <div className="text-[11px] text-slate-500">Next renewal: {subscription.nextBillingDate}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
          {[
            'Unlimited live-hosted media kits',
            'Real-time interactive rate card calculator',
            'Direct brand inquiry booking inbox',
            '0% commission on sponsorships',
            'Custom /u/username branding',
            'Instant mobile-first CDN hosting',
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
              <span>{f}</span>
            </div>
          ))}
        </div>

        {/* Payment details */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 shadow-sm">
              <CreditCard className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">{subscription.brand}</div>
              <div className="text-[11px] text-slate-500">Active payment gateway</div>
            </div>
          </div>

          {subscription.status === 'active' ? (
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 text-xs font-bold rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
            >
              Pause / Cancel Plan
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowCheckout(!showCheckout)}
              className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              Reactivate Pro ($9/mo via PayPal)
            </button>
          )}
        </div>

        {/* PayPal Checkout Area if reactivating */}
        {showCheckout && (
          <div className="p-5 bg-indigo-50/50 border border-indigo-200 rounded-2xl space-y-3 animate-slide-up">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900">Reactivate KitSnap Pro via PayPal</h4>
            <PayPalButtonWrapper
              amount="9.00"
              planName="KitSnap Pro Monthly ($9/mo)"
              onSuccess={handlePaymentSuccess}
            />
          </div>
        )}
      </div>

      {/* Invoice History */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Recent PayPal Invoices</h3>
        <div className="divide-y divide-slate-100">
          {[
            { id: 'PAYPAL-INV-2026-08', date: 'Aug 25, 2026', amount: '$9.00', status: 'Paid via PayPal' },
            { id: 'PAYPAL-INV-2026-07', date: 'Jul 25, 2026', amount: '$9.00', status: 'Paid via PayPal' },
            { id: 'PAYPAL-INV-2026-06', date: 'Jun 25, 2026', amount: '$9.00', status: 'Paid via PayPal' },
          ].map((inv) => (
            <div key={inv.id} className="py-3 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold font-mono text-slate-900">{inv.id}</span>
                <span className="text-slate-400 ml-2">• {inv.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-slate-900">{inv.amount}</span>
                <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">{inv.status}</span>
                <button type="button" className="text-slate-400 hover:text-slate-700 p-1" title="Download invoice"><Download className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}