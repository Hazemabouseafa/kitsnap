import { supabase, isSupabaseConfigured } from './supabase';
import { MediaKit, BrandInquiry, UserProfile, SubscriptionInfo } from './types';
import { sampleMediaKits, sampleInquiries } from './sample-data';

// --- USERS & PROFILES ---
export async function getOrCreateUser(name: string, email: string, slug: string): Promise<UserProfile> {
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanSlug = slug.trim();
  const avatar = 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(cleanName);

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: existing } = await supabase
        .from('users')
        .select('*')
        .eq('email', cleanEmail)
        .single();

      if (existing) {
        return {
          id: existing.id,
          email: existing.email,
          name: existing.name,
          avatarUrl: existing.avatar_url || avatar,
          subscriptionStatus: existing.subscription_status || 'active',
          plan: 'pro_monthly',
          currentPeriodEnd: existing.current_period_end || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: existing.created_at || new Date().toISOString(),
        };
      }

      const { data: created } = await supabase
        .from('users')
        .insert([
          {
            name: cleanName,
            email: cleanEmail,
            avatar_url: avatar,
            subscription_status: 'active',
            plan: 'pro_monthly',
            current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          }
        ])
        .select()
        .single();

      if (created) {
        return {
          id: created.id,
          email: created.email,
          name: created.name,
          avatarUrl: created.avatar_url || avatar,
          subscriptionStatus: created.subscription_status || 'active',
          plan: 'pro_monthly',
          currentPeriodEnd: created.current_period_end,
          createdAt: created.created_at,
        };
      }
    } catch (err) {
      console.error('Supabase user error:', err);
    }
  }

  // Local user fallback
  return {
    id: 'user_' + Math.random().toString(36).substring(2, 9),
    email: cleanEmail,
    name: cleanName,
    avatarUrl: avatar,
    subscriptionStatus: 'active',
    plan: 'pro_monthly',
    currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  };
}

// --- MEDIA KITS ---
export async function getMediaKitBySlug(slug: string): Promise<MediaKit | null> {
  const cleanSlug = slug.toLowerCase().trim();

  if (isSupabaseConfigured && supabase) {
    try {
      const { data } = await supabase
        .from('media_kits')
        .select('*')
        .eq('slug', cleanSlug)
        .single();

      if (data) {
        return {
          id: data.id,
          userId: data.user_id,
          slug: data.slug,
          displayName: data.display_name,
          tagline: data.tagline,
          bio: data.bio,
          avatarUrl: data.avatar_url,
          location: data.location || 'Global',
          primaryCategory: data.primary_category || 'Creator',
          coverGradient: data.cover_gradient || 'from-indigo-600 to-blue-600',
          verifiedBadge: data.verified_badge ?? true,
          socialHandles: data.social_handles || {},
          brandLogos: data.brand_logos || [],
          rateCardPackages: data.rate_card_packages || [],
          statsSummary: data.stats_summary || { totalReach: 150000, avgEngagement: 5.5, monthlyImpressions: 900000, avgViews: 32000 },
          isPublished: data.is_published ?? true,
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        };
      }
    } catch (err) {
      console.error('Supabase fetch kit error:', err);
    }
  }

  const sample = sampleMediaKits.find(k => k.slug.toLowerCase() === cleanSlug);
  if (sample) return sample;

  return null;
}

export async function saveMediaKit(kit: MediaKit): Promise<MediaKit> {
  if (isSupabaseConfigured && supabase) {
    try {
      const payload = {
        slug: kit.slug.toLowerCase().trim(),
        display_name: kit.displayName,
        tagline: kit.tagline,
        bio: kit.bio,
        avatar_url: kit.avatarUrl,
        location: kit.location,
        primary_category: kit.primaryCategory,
        cover_gradient: kit.coverGradient,
        verified_badge: kit.verifiedBadge,
        social_handles: kit.socialHandles,
        brand_logos: kit.brandLogos,
        rate_card_packages: kit.rateCardPackages,
        stats_summary: kit.statsSummary,
        is_published: kit.isPublished,
        updated_at: new Date().toISOString(),
      };

      const { data: existing } = await supabase
        .from('media_kits')
        .select('id')
        .eq('slug', kit.slug.toLowerCase().trim())
        .single();

      if (existing) {
        await supabase.from('media_kits').update(payload).eq('id', existing.id);
      } else {
        await supabase.from('media_kits').insert([payload]);
      }
    } catch (err) {
      console.error('Supabase save kit error:', err);
    }
  }
  return kit;
}

// --- BRAND INQUIRIES & DEALS ---
export async function createBrandInquiry(inquiry: Omit<BrandInquiry, 'id' | 'createdAt' | 'status'>): Promise<BrandInquiry> {
  const newInq: BrandInquiry = {
    ...inquiry,
    id: 'inq_' + Math.random().toString(36).substring(2, 9),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data } = await supabase
        .from('brand_inquiries')
        .insert([
          {
            mediakit_id: inquiry.mediakitId,
            brand_name: inquiry.brandName,
            brand_email: inquiry.brandEmail,
            brand_company: inquiry.brandCompany,
            selected_deliverables: inquiry.selectedDeliverables,
            calculated_total: inquiry.calculatedTotal,
            project_brief: inquiry.projectBrief,
            target_date: inquiry.targetDate,
            status: 'pending',
          }
        ])
        .select()
        .single();

      if (data) {
        return {
          id: data.id,
          mediakitId: data.mediakit_id,
          creatorName: inquiry.creatorName,
          brandName: data.brand_name,
          brandEmail: data.brand_email,
          brandCompany: data.brand_company,
          selectedDeliverables: data.selected_deliverables || [],
          calculatedTotal: data.calculated_total,
          projectBrief: data.project_brief,
          targetDate: data.target_date,
          status: data.status,
          createdAt: data.created_at,
        };
      }
    } catch (err) {
      console.error('Supabase create inquiry error:', err);
    }
  }

  return newInq;
}