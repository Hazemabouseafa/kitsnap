'use client';

import React, { useState, useEffect } from 'react';
import { BrandInquiriesList } from '@/components/brand-inquiries-list';
import { sampleInquiries } from '@/lib/sample-data';
import { BrandInquiry } from '@/lib/types';
import { Inbox, Sparkles } from 'lucide-react';

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<BrandInquiry[]>(sampleInquiries);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadInquiries() {
      try {
        const res = await fetch('/api/inquiries');
        if (res.ok) {
          const data = await res.json();
          if (data.inquiries) setInquiries(data.inquiries);
        }
      } catch (err) {}
      finally { setLoading(false); }
    }
    loadInquiries();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-subtle">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-slate-900">Brand Inquiries & Deal Pipeline</h1>
          <span className="text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full">Direct CRM</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Review incoming campaign briefs and pre-calculated sponsorship packages submitted through your live rate cards.
        </p>
      </div>

      <BrandInquiriesList initialInquiries={inquiries} />
    </div>
  );
}