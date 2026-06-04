import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });

export const metadata: Metadata = {
  title: 'SpinLive Pro - Live DJ Streaming Platform',
  description: 'The ultimate platform for DJs to broadcast globally and for music lovers to discover new talent.',
  keywords: 'DJ streaming, live music, music discovery, DJ platform, audio streaming',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ background: '#07090F', color: '#f1f5f9' }}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
