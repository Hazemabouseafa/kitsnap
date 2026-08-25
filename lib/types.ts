export interface SocialPlatformMetrics {
  handle: string;
  url: string;
  followers: number;
  engagementRate: number; // e.g. 4.8 for 4.8%
  avgViews: number;
  monthlyImpressions?: number;
  verified?: boolean;
}

export interface SocialHandles {
  instagram?: SocialPlatformMetrics;
  tiktok?: SocialPlatformMetrics;
  youtube?: SocialPlatformMetrics;
  twitter?: SocialPlatformMetrics;
  twitch?: SocialPlatformMetrics;
}

export interface BrandLogo {
  id: string;
  name: string;
  logoUrl: string;
  category?: string;
  campaignTitle?: string;
}

export interface RateCardPackage {
  id: string;
  title: string;
  description: string;
  price: number;
  turnaroundDays: number;
  isPopular?: boolean;
  platform: 'tiktok' | 'instagram' | 'youtube' | 'bundle' | 'ugc';
  deliverableType: string; // e.g. "1x 60s Reel", "Dedicated Video"
  inclusions: string[];
}

export interface StatsSummary {
  totalReach: number;
  avgEngagement: number;
  monthlyImpressions: number;
  avgViews: number;
}

export interface MediaKit {
  id: string;
  userId: string;
  slug: string; // e.g. "alexrivers"
  displayName: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  location: string;
  primaryCategory: string;
  coverGradient: string;
  verifiedBadge: boolean;
  socialHandles: SocialHandles;
  brandLogos: BrandLogo[];
  rateCardPackages: RateCardPackage[];
  statsSummary: StatsSummary;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BrandInquiry {
  id: string;
  mediakitId: string;
  mediakitSlug: string;
  creatorName: string;
  brandName: string;
  brandEmail: string;
  contactPerson: string;
  projectBrief: string;
  budgetRange?: string;
  selectedDeliverables: {
    packageId: string;
    title: string;
    price: number;
    quantity: number;
  }[];
  calculatedTotal: number;
  timeline: string;
  status: 'new' | 'reviewed' | 'accepted' | 'declined';
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatarUrl: string;
  subscriptionStatus: 'active' | 'inactive' | 'canceled';
  plan: 'pro_monthly';
  currentPeriodEnd: string;
  createdAt: string;
}

export interface SubscriptionInfo {
  status: 'active' | 'inactive';
  plan: 'KitSnap Pro ($9/mo)';
  price: 9.00;
  interval: 'month';
  noFreeTrials: true;
  nextBillingDate: string;
  cardLast4: string;
  brand: string;
}