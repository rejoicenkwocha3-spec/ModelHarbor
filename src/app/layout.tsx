import type { Metadata, Viewport } from 'next';
import './globals.css';
import { brand } from '@/data/site';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: `${brand.name} — ${brand.tagline}`, template: `%s — ${brand.name}` },
  description: brand.description,
  icons: { icon: '/logo.png' },
  openGraph: { title: brand.name, description: brand.description, images: ['/logo@2x.png'] },
};
export const viewport: Viewport = { themeColor: '#fafafa', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
