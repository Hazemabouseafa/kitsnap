'use client';

import React, { useState } from 'react';
import { CreditCard, Download, ShieldCheck, Check, DollarSign } from 'lucide-react';

export default function AdminTransactionsPage() {
  const transactions = [
    { id: 'PAYID-MN74921X', customer: 'Alex Rivers', email: 'alex.rivers@kitsnap.io', amount: '$9.00 USD', method: 'PayPal (Direct Card)', status: 'Completed', date: 'Aug 25, 2026, 12:40 PM' },
    { id: 'PAYID-LK82194B', customer: 'Sarah Jenkins', email: 'sarah.fit@kitsnap.io', amount: '$9.00 USD', method: 'PayPal Smart Checkout', status: 'Completed', date: 'Aug 24, 2026, 09:15 AM' },
    { id: 'PAYID-QR93012C', customer: 'Marcus Vance', email: 'marcus@vancecreative.com', amount: '$9.00 USD', method: 'PayPal (Direct Card)', status: 'Completed', date: 'Aug 23, 2026, 04:22 PM' },
    { id: 'PAYID-PL48190D', customer: 'Elena Rostova', email: 'elena@beautyvibes.io', amount: '$9.00 USD', method: 'PayPal (Direct Card)', status: 'Completed', date: 'Aug 22, 2026, 01:10 PM' },
    { id: 'PAYID-ZX55219E', customer: 'David Kim', email: 'david@kimtech.co', amount: '$9.00 USD', method: 'PayPal Smart Checkout', status: 'Completed', date: 'Aug 21, 2026, 11:05 AM' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">PayPal & Card Transactions Ledger</h1>
          <p className="text-xs text-slate-500">Real-time stream of all $9.00/mo subscription receipts.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => alert('Downloading PayPal reconciliation CSV...')}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Ledger CSV</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100">
                <th className="pb-3">Transaction ID</th>
                <th className="pb-3">Creator / Payer</th>
                <th className="pb-3">Payment Gateway</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Date & Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 font-mono font-bold text-slate-900">{tx.id}</td>
                  <td className="py-3.5">
                    <div className="font-bold text-slate-900">{tx.customer}</div>
                    <div className="text-[11px] text-slate-500">{tx.email}</div>
                  </td>
                  <td className="py-3.5 font-semibold text-slate-700">{tx.method}</td>
                  <td className="py-3.5 font-mono font-extrabold text-emerald-600">{tx.amount}</td>
                  <td className="py-3.5">
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px] uppercase">
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right text-slate-500">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}