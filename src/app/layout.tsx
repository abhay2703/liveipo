import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'LiveIPO - Indian IPO Tracker | Upcoming, Open & Listed IPOs',
    template: '%s | LiveIPO',
  },
  description:
    'Track upcoming, open, closed, and listed IPOs in India. Get real-time IPO information including price bands, lot sizes, listing dates, and more.',
  keywords: [
    'IPO',
    'Indian IPO',
    'IPO tracker',
    'upcoming IPO',
    'IPO 2026',
    'NSE IPO',
    'BSE IPO',
    'stock market India',
    'IPO listing',
    'SME IPO',
    'mainboard IPO',
  ],
  authors: [{ name: 'LiveIPO' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'LiveIPO',
    title: 'LiveIPO - Indian IPO Tracker',
    description:
      'Track upcoming, open, closed, and listed IPOs in India with real-time data.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LiveIPO - Indian IPO Tracker',
    description:
      'Track upcoming, open, closed, and listed IPOs in India with real-time data.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
