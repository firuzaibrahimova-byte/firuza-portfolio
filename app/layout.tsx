import type { Metadata, Viewport } from 'next';
// Self-hosted fonts (no request to Google at runtime).
import '@fontsource/instrument-serif/400.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/caveat/500.css';
import '@fontsource/caveat/700.css';
import './globals.css';

const title = 'Firuza Ibrahimova · Senior Product Designer';
const description =
  'Portfolio of Firuza Ibrahimova, Senior Product Designer in Baku. Digital transformation for complex enterprise operations: AgrOne contract management, performance management, a farmer mobile app, AI product design and UX research.';

export const metadata: Metadata = {
  // Change this to your real domain after deploying (used for social previews).
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://firuza-portfolio.vercel.app'),
  title,
  description,
  authors: [{ name: 'Firuza Ibrahimova' }],
  keywords: ['Product Designer', 'Senior Product Designer', 'UX', 'Enterprise SaaS', 'Design Systems', 'Baku', 'Portfolio'],
  openGraph: {
    title,
    description,
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Firuza Ibrahimova design journal' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.jpg'] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#efece8',
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
