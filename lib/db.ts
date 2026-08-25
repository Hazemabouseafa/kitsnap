import { MediaKit, BrandInquiry, UserProfile, SubscriptionInfo } from './types';
import { sampleMediaKits, sampleInquiries, sampleUser, sampleSubscription } from './sample-data';

// Persistent in-memory + local store for rapid zero-dependency runtime
class KitSnapDatabase {
  private mediaKits: Map<string, MediaKit> = new Map();
  private inquiries: Map<string, BrandInquiry> = new Map();
  private user: UserProfile = { ...sampleUser };
  private subscription: SubscriptionInfo = { ...sampleSubscription };

  constructor() {
    sampleMediaKits.forEach(kit => this.mediaKits.set(kit.id, { ...kit }));
    sampleInquiries.forEach(inq => this.inquiries.set(inq.id, { ...inq }));
  }

  // --- Users & Subscription ---
  getUser(): UserProfile {
    return { ...this.user };
  }

  getSubscription(): SubscriptionInfo {
    return { ...this.subscription };
  }

  updateSubscription(status: 'active' | 'inactive'): SubscriptionInfo {
    this.subscription.status = status;
    this.user.subscriptionStatus = status;
    return { ...this.subscription };
  }

  // --- Media Kits ---
  getAllKits(): MediaKit[] {
    return Array.from(this.mediaKits.values());
  }

  getKitById(id: string): MediaKit | null {
    return this.mediaKits.get(id) || null;
  }

  getKitBySlug(slug: string): MediaKit | null {
    const normalized = slug.toLowerCase().trim();
    for (const kit of this.mediaKits.values()) {
      if (kit.slug.toLowerCase() === normalized) {
        return kit;
      }
    }
    return null;
  }

  createKit(data: Partial<MediaKit>): MediaKit {
    const id = 'kit_' + Math.random().toString(36).substring(2, 9);
    const newKit: MediaKit = {
      id,
      userId: this.user.id,
      slug: data.slug || 'creator-' + Math.random().toString(36).substring(2, 6),
      displayName: data.displayName || 'New Creator Kit',
      tagline: data.tagline || 'Content Creator & Brand Partner',
      bio: data.bio || 'Add your bio, audience demographics, and creator mission statement here.',
      avatarUrl: data.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      location: data.location || 'New York, NY',
      primaryCategory: data.primaryCategory || 'Lifestyle & Creative',
      coverGradient: data.coverGradient || 'from-blue-600 via-indigo-600 to-violet-700',
      verifiedBadge: true,
      socialHandles: data.socialHandles || {
        instagram: { handle: '@creator', url: 'https://instagram.com', followers: 25000, engagementRate: 4.5, avgViews: 12000, verified: true },
        tiktok: { handle: '@creator', url: 'https://tiktok.com', followers: 45000, engagementRate: 5.2, avgViews: 22000, verified: true },
      },
      brandLogos: data.brandLogos || [
        { id: 'b_default_1', name: 'Spotify', logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80' },
        { id: 'b_default_2', name: 'Adobe', logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80' },
      ],
      rateCardPackages: data.rateCardPackages || [
        {
          id: 'pkg_' + Math.random().toString(36).substring(2, 7),
          title: '60s Dedicated Short-Form Video',
          description: 'High-energy organic storytelling video showcasing your brand.',
          price: 500,
          turnaroundDays: 4,
          isPopular: true,
          platform: 'tiktok',
          deliverableType: '1x Short Video',
          inclusions: ['Cross-posting included', 'Direct tracking link in bio', 'Full 30-day organic usage rights'],
        }
      ],
      statsSummary: data.statsSummary || {
        totalReach: 70000,
        avgEngagement: 4.8,
        monthlyImpressions: 450000,
        avgViews: 17000,
      },
      isPublished: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.mediaKits.set(id, newKit);
    return newKit;
  }

  updateKit(id: string, updates: Partial<MediaKit>): MediaKit | null {
    const existing = this.mediaKits.get(id);
    if (!existing) return null;

    const updated: MediaKit = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    // Calculate recalculated total reach if social handles changed
    if (updates.socialHandles) {
      let reach = 0;
      let totalEng = 0;
      let count = 0;
      Object.values(updated.socialHandles).forEach(p => {
        if (p) {
          reach += p.followers || 0;
          totalEng += p.engagementRate || 0;
          count++;
        }
      });
      updated.statsSummary = {
        ...updated.statsSummary,
        totalReach: reach,
        avgEngagement: count > 0 ? Number((totalEng / count).toFixed(1)) : updated.statsSummary.avgEngagement,
      };
    }

    this.mediaKits.set(id, updated);
    return updated;
  }

  deleteKit(id: string): boolean {
    return this.mediaKits.delete(id);
  }

  // --- Brand Inquiries ---
  getAllInquiries(): BrandInquiry[] {
    return Array.from(this.inquiries.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getInquiriesForKit(mediakitId: string): BrandInquiry[] {
    return this.getAllInquiries().filter(inq => inq.mediakitId === mediakitId);
  }

  createInquiry(data: {
    mediakitId: string;
    brandName: string;
    brandEmail: string;
    contactPerson: string;
    projectBrief: string;
    budgetRange?: string;
    selectedDeliverables: { packageId: string; title: string; price: number; quantity: number }[];
    calculatedTotal: number;
    timeline?: string;
  }): BrandInquiry {
    const kit = this.getKitById(data.mediakitId);
    const id = 'inq_' + Math.random().toString(36).substring(2, 9);
    
    const newInquiry: BrandInquiry = {
      id,
      mediakitId: data.mediakitId,
      mediakitSlug: kit ? kit.slug : 'alexrivers',
      creatorName: kit ? kit.displayName : 'Creator',
      brandName: data.brandName,
      brandEmail: data.brandEmail,
      contactPerson: data.contactPerson,
      projectBrief: data.projectBrief,
      budgetRange: data.budgetRange || `$${data.calculatedTotal}`,
      selectedDeliverables: data.selectedDeliverables,
      calculatedTotal: data.calculatedTotal,
      timeline: data.timeline || 'Within 2 weeks',
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    this.inquiries.set(id, newInquiry);
    return newInquiry;
  }

  updateInquiryStatus(id: string, status: 'new' | 'reviewed' | 'accepted' | 'declined'): BrandInquiry | null {
    const existing = this.inquiries.get(id);
    if (!existing) return null;
    existing.status = status;
    this.inquiries.set(id, existing);
    return existing;
  }
}

// Global Singleton instance for persistent server lifecycle
const globalForDb = global as unknown as { kitsnapDb: KitSnapDatabase };
export const db = globalForDb.kitsnapDb || new KitSnapDatabase();
if (process.env.NODE_ENV !== 'production') globalForDb.kitsnapDb = db;