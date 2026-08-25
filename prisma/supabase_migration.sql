-- KitSnap Production Database Schema (Supabase / PostgreSQL)
-- Light-mode Micro-SaaS for Live Media Kits & Rate Cards

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  subscription_status TEXT DEFAULT 'active' CHECK (subscription_status IN ('active', 'inactive', 'canceled')),
  stripe_customer_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Media Kits Table
CREATE TABLE IF NOT EXISTS public.media_kits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  tagline TEXT,
  bio TEXT NOT NULL,
  avatar_url TEXT NOT NULL,
  location TEXT DEFAULT 'United States',
  primary_category TEXT DEFAULT 'Tech & Lifestyle',
  cover_gradient TEXT DEFAULT 'from-blue-600 via-indigo-600 to-violet-700',
  verified_badge BOOLEAN DEFAULT true,
  social_handles JSONB NOT NULL DEFAULT '{}'::jsonb,
  brand_logos JSONB NOT NULL DEFAULT '[]'::jsonb,
  rate_card_packages JSONB NOT NULL DEFAULT '[]'::jsonb,
  stats_summary JSONB NOT NULL DEFAULT '{"totalReach": 0, "avgEngagement": 0, "monthlyImpressions": 0, "avgViews": 0}'::jsonb,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Brand Inquiries Table
CREATE TABLE IF NOT EXISTS public.brand_inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mediakit_id UUID REFERENCES public.media_kits(id) ON DELETE CASCADE NOT NULL,
  brand_name TEXT NOT NULL,
  brand_email TEXT NOT NULL,
  contact_person TEXT NOT NULL,
  project_brief TEXT NOT NULL,
  budget_range TEXT,
  selected_deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  calculated_total NUMERIC(10, 2),
  timeline TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'reviewed', 'accepted', 'declined')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Subscriptions Table ($9/mo Pro Flat Model, Zero Free Trials)
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  plan TEXT DEFAULT 'pro_monthly',
  price NUMERIC(5, 2) DEFAULT 9.00,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'canceled')),
  current_period_end TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Indexes for lightning fast lookups
CREATE INDEX IF NOT EXISTS idx_media_kits_slug ON public.media_kits(slug);
CREATE INDEX IF NOT EXISTS idx_media_kits_user ON public.media_kits(user_id);
CREATE INDEX IF NOT EXISTS idx_brand_inquiries_kit ON public.brand_inquiries(mediakit_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_kits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brand_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Public can view published media kits
CREATE POLICY "Public can view published media kits"
  ON public.media_kits FOR SELECT
  USING (is_published = true);

-- Public can submit brand inquiries
CREATE POLICY "Public can create brand inquiries"
  ON public.brand_inquiries FOR INSERT
  WITH CHECK (true);