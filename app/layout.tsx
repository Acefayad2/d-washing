import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'D Washing Pressure Washing Pros | Professional Pressure Washing Baltimore',
  description:
    'Professional pressure washing & exterior cleaning services for homes and businesses in Baltimore County, Towson, Parkville, White Marsh, and surrounding areas. Licensed, insured, and satisfaction guaranteed.',
  keywords:
    'pressure washing Baltimore, exterior cleaning, house washing, driveway cleaning, soft washing, power washing Maryland, Baltimore County pressure washing',
  openGraph: {
    title: 'D Washing Pressure Washing Pros | Professional Pressure Washing',
    description:
      "Restore your property's first impression with professional pressure washing services.",
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'D Washing Pressure Washing Pros | Professional Pressure Washing',
    description: 'Professional exterior cleaning for homes and businesses in Baltimore.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://www.dwashing.com" />
        <meta name="geo.region" content="US-MD" />
        <meta name="geo.placename" content="Baltimore" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
