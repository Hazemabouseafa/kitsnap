'use client';



import React, { useState } from 'react';
import { MediaKit, RateCardPackage, BrandLogo } from '@/lib/types';
import { sampleMediaKits } from '@/lib/sample-data';
import { formatCurrency, generateSlug } from '@/lib/utils';
import { Save, Plus, Trash2, CheckCircle2, Video, Globe, Sparkles, RefreshCw, Copy, Check } from 'lucide-react';

export function KitEditor({ kit, initialKit, onUpdate, onSaveKit }: any) {
  const fallbackKit = kit || initialKit || sampleMediaKits[0];
  const [currentKitState, setKit] = useState<MediaKit>(fallbackKit);
  const currentKit = currentKitState || fallbackKit;
  const [activeTab, setActiveTab] = useState<'profile' | 'social' | 'rates' | 'brands' | 'settings'>('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [newRate, setNewRate] = useState<Partial<RateCardPackage>>({
    title: '',
    description: '',
    price: 500,
    turnaroundDays: 3,
    deliverableType: '1x Short Video',
    platform: 'tiktok',
    isPopular: false,
    inclusions: ['Cross-posting included', 'Organic usage rights (30 days)'],
  });

  const [newBrandName, setNewBrandName] = useState('');
  const [newBrandCategory, setNewBrandCategory] = useState('');

  const handleFieldChange = (field: keyof MediaKit, value: any) => {
    setKit(prev => ({ ...prev, [field]: value }));
  };

  const handleSocialChange = (platform: 'instagram' | 'tiktok' | 'youtube' | 'twitter', field: string, value: any) => {
    setKit(prev => {
      const existing = prev.socialHandles[platform] || { handle: '', url: '', followers: 0, engagementRate: 0, avgViews: 0 };
      return {
        ...prev,
        socialHandles: {
          ...prev.socialHandles,
          [platform]: { ...existing, [field]: value },
        },
      };
    });
  };

  const handleAddRatePackage = () => {
    if (!newRate.title || !newRate.price) return;
    const pkg: RateCardPackage = {
      id: 'pkg_' + Math.random().toString(36).substring(2, 7),
      title: newRate.title || 'Deliverable',
      description: newRate.description || 'Custom sponsorship deliverable',
      price: Number(newRate.price),
      turnaroundDays: Number(newRate.turnaroundDays) || 3,
      deliverableType: newRate.deliverableType || 'Video',
      platform: newRate.platform || 'tiktok',
      isPopular: !!newRate.isPopular,
      inclusions: newRate.inclusions || ['Usage rights included'],
    };
    setKit(prev => ({ ...prev, rateCardPackages: [...prev.rateCardPackages, pkg] }));
    setNewRate({ title: '', description: '', price: 500, turnaroundDays: 3, deliverableType: '1x Short Video', platform: 'tiktok', isPopular: false, inclusions: ['Cross-posting included', 'Organic usage rights (30 days)'] });
  };

  const handleDeleteRatePackage = (id: string) => {
    setKit(prev => ({ ...prev, rateCardPackages: prev.rateCardPackages.filter(p => p.id !== id) }));
  };

  const handleAddBrand = () => {
    if (!newBrandName) return;
    const brand: BrandLogo = {
      id: 'b_' + Math.random().toString(36).substring(2, 7),
      name: newBrandName,
      logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
      category: newBrandCategory || 'Sponsorship',
    };
    setKit(prev => ({ ...prev, brandLogos: [...prev.brandLogos, brand] }));
    setNewBrandName('');
    setNewBrandCategory('');
  };

  const handleDeleteBrand = (id: string) => {
    setKit(prev => ({ ...prev, brandLogos: prev.brandLogos.filter(b => b.id !== id) }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    try {
      await fetch(`/api/kits/${currentKit.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(kit),
      });
      onSaveKit(kit);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      onSaveKit(kit);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const copyPublicLink = () => {
    const url = typeof window !== 'undefined' ? `${window.location.origin}/u/${currentKit.slug}` : `https://kitsnap.io/u/${currentKit.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden flex flex-col h-full">
      <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">{currentKit.displayName}</h2>
            <span className="text-xs font-mono text-indigo-600 bg-indigo-50 border border-indigo-200/80 px-2 py-0.5 rounded">/u/{currentKit.slug}</span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">Manage profile info, metrics, rates, and brand logos</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={copyPublicLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 shadow-sm transition-colors"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copiedLink ? 'Copied Link!' : 'Copy Share Link'}</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm shadow-indigo-600/30 transition-all disabled:opacity-50"
          >
            {isSaving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>{isSaving ? 'Saving...' : saveSuccess ? 'Saved!' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      <div className="flex border-b border-slate-200 px-4 bg-white overflow-x-auto text-xs font-bold">
        {[
          { id: 'profile', label: 'Creator Profile' },
          { id: 'social', label: 'Social Reach & Metrics' },
          { id: 'rates', label: `Rate Card (${currentKit.rateCardPackages.length})` },
          { id: 'brands', label: `Brand Collabs (${currentKit.brandLogos.length})` },
          { id: 'settings', label: 'Kit Settings' },
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-3 px-4 border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
        {activeTab === 'profile' && (
          <div className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Display Name</label>
                <input type="text" value={currentKit.displayName} onChange={(e) => handleFieldChange('displayName', e.target.value)} className="w-full p-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Primary Category</label>
                <input type="text" value={currentKit.primaryCategory} onChange={(e) => handleFieldChange('primaryCategory', e.target.value)} className="w-full p-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Tagline</label>
              <input type="text" value={currentKit.tagline} onChange={(e) => handleFieldChange('tagline', e.target.value)} className="w-full p-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Avatar URL</label>
              <div className="flex items-center gap-3">
                <img src={currentKit.avatarUrl} alt={currentKit.displayName} className="w-12 h-12 rounded-full border border-slate-200 object-cover shadow-sm" />
                <input type="url" value={currentKit.avatarUrl} onChange={(e) => handleFieldChange('avatarUrl', e.target.value)} className="w-full p-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Bio & Audience Pitch</label>
              <textarea rows={4} value={currentKit.bio} onChange={(e) => handleFieldChange('bio', e.target.value)} className="w-full p-3 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>
          </div>
        )}

        {activeTab === 'social' && (
          <div className="space-y-6 max-w-3xl">
            <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900"><Video className="w-4 h-4" /><span>TikTok</span></div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Handle</label><input type="text" value={currentKit.socialHandles.tiktok?.handle || ''} onChange={(e) => handleSocialChange('tiktok', 'handle', e.target.value)} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Followers</label><input type="number" value={currentKit.socialHandles.tiktok?.followers || 0} onChange={(e) => handleSocialChange('tiktok', 'followers', Number(e.target.value))} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Engagement (%)</label><input type="number" step="0.1" value={currentKit.socialHandles.tiktok?.engagementRate || 0} onChange={(e) => handleSocialChange('tiktok', 'engagementRate', Number(e.target.value))} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Avg Views</label><input type="number" value={currentKit.socialHandles.tiktok?.avgViews || 0} onChange={(e) => handleSocialChange('tiktok', 'avgViews', Number(e.target.value))} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
              </div>
            </div>
            <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900"><Instagram className="w-4 h-4 text-pink-600" /><span>Instagram</span></div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Handle</label><input type="text" value={currentKit.socialHandles.instagram?.handle || ''} onChange={(e) => handleSocialChange('instagram', 'handle', e.target.value)} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Followers</label><input type="number" value={currentKit.socialHandles.instagram?.followers || 0} onChange={(e) => handleSocialChange('instagram', 'followers', Number(e.target.value))} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Engagement (%)</label><input type="number" step="0.1" value={currentKit.socialHandles.instagram?.engagementRate || 0} onChange={(e) => handleSocialChange('instagram', 'engagementRate', Number(e.target.value))} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Avg Views</label><input type="number" value={currentKit.socialHandles.instagram?.avgViews || 0} onChange={(e) => handleSocialChange('instagram', 'avgViews', Number(e.target.value))} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
              </div>
            </div>
            <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900"><Youtube className="w-4 h-4 text-red-600" /><span>YouTube</span></div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Channel Name</label><input type="text" value={currentKit.socialHandles.youtube?.handle || ''} onChange={(e) => handleSocialChange('youtube', 'handle', e.target.value)} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Subscribers</label><input type="number" value={currentKit.socialHandles.youtube?.followers || 0} onChange={(e) => handleSocialChange('youtube', 'followers', Number(e.target.value))} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Engagement (%)</label><input type="number" step="0.1" value={currentKit.socialHandles.youtube?.engagementRate || 0} onChange={(e) => handleSocialChange('youtube', 'engagementRate', Number(e.target.value))} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
                <div><label className="text-[11px] text-slate-600 font-semibold block mb-1">Avg Views</label><input type="number" value={currentKit.socialHandles.youtube?.avgViews || 0} onChange={(e) => handleSocialChange('youtube', 'avgViews', Number(e.target.value))} className="w-full p-2 text-xs border border-slate-200 rounded bg-white" /></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rates' && (
          <div className="space-y-6 max-w-3xl">
            <div className="space-y-3">
              {currentKit.rateCardPackages.map((pkg) => (
                <div key={pkg.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50/60 flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{pkg.title}</h4>
                      {pkg.isPopular && <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">Popular</span>}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{pkg.description}</p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1.5">
                      <span>{pkg.deliverableType}</span><span>•</span><span>{pkg.turnaroundDays}d turnaround</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono font-bold text-base text-slate-900">{formatCurrency(pkg.price)}</span>
                    <button type="button" onClick={() => handleDeleteRatePackage(pkg.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5 border-2 border-dashed border-slate-200 rounded-xl bg-white space-y-4">
              <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> Add New Deliverable</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2"><label className="text-[11px] font-bold text-slate-700 block mb-1">Title *</label><input type="text" placeholder="e.g. 60s Reel / TikTok" value={newRate.title || ''} onChange={(e) => setNewRate(prev => ({ ...prev, title: e.target.value }))} className="w-full p-2 text-xs border border-slate-200 rounded-lg" /></div>
                <div><label className="text-[11px] font-bold text-slate-700 block mb-1">Price ($) *</label><input type="number" placeholder="850" value={newRate.price || ''} onChange={(e) => setNewRate(prev => ({ ...prev, price: Number(e.target.value) }))} className="w-full p-2 text-xs border border-slate-200 rounded-lg" /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label className="text-[11px] font-bold text-slate-700 block mb-1">Type</label><input type="text" placeholder="1x Video" value={newRate.deliverableType || ''} onChange={(e) => setNewRate(prev => ({ ...prev, deliverableType: e.target.value }))} className="w-full p-2 text-xs border border-slate-200 rounded-lg" /></div>
                <div><label className="text-[11px] font-bold text-slate-700 block mb-1">Turnaround (Days)</label><input type="number" placeholder="4" value={newRate.turnaroundDays || ''} onChange={(e) => setNewRate(prev => ({ ...prev, turnaroundDays: Number(e.target.value) }))} className="w-full p-2 text-xs border border-slate-200 rounded-lg" /></div>
              </div>
              <div><label className="text-[11px] font-bold text-slate-700 block mb-1">Description</label><textarea rows={2} placeholder="Description and terms..." value={newRate.description || ''} onChange={(e) => setNewRate(prev => ({ ...prev, description: e.target.value }))} className="w-full p-2 text-xs border border-slate-200 rounded-lg" /></div>
              <button type="button" onClick={handleAddRatePackage} className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg transition-colors"><Plus className="w-3.5 h-3.5" /> Add to Rate Card</button>
            </div>
          </div>
        )}

        {activeTab === 'brands' && (
          <div className="space-y-6 max-w-3xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {currentKit.brandLogos.map((brand) => (
                <div key={brand.id} className="p-3 border border-slate-200 rounded-xl bg-slate-50 flex items-center justify-between">
                  <div><h5 className="text-xs font-bold text-slate-900">{brand.name}</h5><span className="text-[10px] text-slate-500">{brand.category || 'Collab'}</span></div>
                  <button type="button" onClick={() => handleDeleteBrand(brand.id)} className="text-slate-400 hover:text-red-600 p-1"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              ))}
            </div>
            <div className="p-4 border border-slate-200 rounded-xl bg-white space-y-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Add Brand Partner</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="text" placeholder="Brand Name" value={newBrandName} onChange={(e) => setNewBrandName(e.target.value)} className="p-2 text-xs border border-slate-200 rounded-lg" />
                <input type="text" placeholder="Industry Category" value={newBrandCategory} onChange={(e) => setNewBrandCategory(e.target.value)} className="p-2 text-xs border border-slate-200 rounded-lg" />
              </div>
              <button type="button" onClick={handleAddBrand} className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white font-semibold text-xs rounded-lg"><Plus className="w-3.5 h-3.5" /> Add Brand Partner</button>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-4 max-w-xl">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Public Custom Slug</label>
              <div className="flex items-center">
                <span className="px-3 py-2 text-xs bg-slate-100 border border-r-0 border-slate-200 rounded-l-lg text-slate-500 font-mono">kitsnap.io/u/</span>
                <input type="text" value={currentKit.slug} onChange={(e) => handleFieldChange('slug', generateSlug(e.target.value))} className="w-full p-2 text-xs font-mono border border-slate-200 rounded-r-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              </div>
            </div>
            <div className="pt-3 flex items-center justify-between border-t border-slate-100">
              <div><h5 className="text-xs font-bold text-slate-900">Public Visibility</h5><p className="text-[11px] text-slate-500">Allow brand reps to view this media kit</p></div>
              <input type="checkbox" checked={currentKit.isPublished} onChange={(e) => handleFieldChange('isPublished', e.target.checked)} className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}