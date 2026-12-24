import '@fontsource/fraunces/500.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/600-italic.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://priyanshi-couture.vercel.app'),
  title: {
    default: 'Priyanshi Couture — Handcrafted in Jaipur',
    template: '%s · Priyanshi Couture',
  },
  description: 'Priyanshi Couture, Jaipur — designer unstitched suits. Browse samples, pick colours and place your order on WhatsApp.',
  // Staff studio and private customer links (with wholesale rates) should not appear on Google.
  robots: { index: false, follow: false },
  icons: {
    icon: '/brand/icon-192.png',
    apple: '/brand/icon-192.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#44182a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
