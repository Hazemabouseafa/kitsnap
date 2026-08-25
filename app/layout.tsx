import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'KitSnap — Lightning-Fast Media Kits & Live Rate Cards for Creators',
  description: 'Land brand deals like a pro. Build a verified, live-hosted media kit with interactive rate cards in 60 seconds. $9/mo flat with zero free trials.',
  keywords: 'media kit creator, rate card builder, influencer media kit, brand sponsorship calculator, creator micro-saas, paypal creator subscription',
  openGraph: {
    title: 'KitSnap — Live Hosted Media Kits for Creators',
    description: 'Land brand deals like a pro. Build a verified, live-hosted media kit with interactive rate cards in 60 seconds.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-slate-50 light">
      <body className={`${inter.className} min-h-screen bg-slate-50 text-slate-900 flex flex-col`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}