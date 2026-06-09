import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'Influexa — Talent Management & Campaign Strategy',
  description:
    'Influexa connects ambitious brands with exceptional creators through campaigns designed for attention, trust, and measurable growth.',
  openGraph: {
    title: 'Influexa',
    description: 'Premium talent management & campaign strategy.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-sans bg-black text-white antialiased">{children}</body>
    </html>
  );
}
