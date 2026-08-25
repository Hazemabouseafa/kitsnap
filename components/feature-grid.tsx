import React from 'react';
import { Calculator, BarChart3, Inbox, Layers, CheckCircle, Shield, Globe2, Sparkles, Smartphone } from 'lucide-react';

export function FeatureGrid() {
  const features = [
    {
      icon: Calculator,
      title: "Interactive Rate Calculator",
      description: "Brands click deliverables (Reels, TikToks, YouTube integrations) and watch estimated total package budgets calculate in real time.",
      tag: "High Converting",
      color: "bg-indigo-50 text-indigo-600 border-indigo-200",
    },
    {
      icon: BarChart3,
      title: "Live Social Stats & Reach",
      description: "Showcase verified audience counts, average views, and engagement rates across TikTok, Instagram, YouTube, and X in clean corporate cards.",
      tag: "Always Accurate",
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      icon: Inbox,
      title: "Direct Brand Deal CRM",
      description: "Receive pre-packaged brand booking requests with custom project briefs, contact details, and target dates straight into your creator dashboard.",
      tag: "Zero Ghosting",
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      icon: Layers,
      title: "Unlimited Media Kits",
      description: "Create distinct media kits with unique public slugs for different niches (e.g. /u/alex-tech vs /u/alex-gaming) under a single account.",
      tag: "Pro Feature",
      color: "bg-violet-50 text-violet-600 border-violet-200",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Light UI",
      description: "Agency reps and CMOs view your kit on phones during meetings. KitSnap delivers sub-second load times and zero layout shifts.",
      tag: "Ultra Fast",
      color: "bg-amber-50 text-amber-600 border-amber-200",
    },
    {
      icon: Shield,
      title: "$9/mo Flat • Zero Trials",
      description: "No expiring trial traps, no bloated tier ladders, no revenue commissions taken from your brand deals. Just simple honest software.",
      tag: "Zero Fees",
      color: "bg-slate-100 text-slate-700 border-slate-300",
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200/80 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Everything You Need
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineered for Creators Who Pitch Serious Sponsors
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Ditch clumsy PDFs and bloated link-in-bio trees. KitSnap gives you the exact corporate credibility brands look for.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div 
                key={idx} 
                className="bg-white rounded-2xl p-7 border border-slate-200 shadow-subtle hover:shadow-card hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${f.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md border border-slate-200">
                      {f.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}