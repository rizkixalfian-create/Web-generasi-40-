import type { Metadata, Viewport } from 'next';
import { Anton, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
const display = Anton({ weight: '400', subsets: ['latin'], variable: '--f-display' });
const sans = Inter({ subsets: ['latin'], variable: '--f-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono' });
const desc = 'Arsip kenangan Generasi 40 PPI 73 Garogol — 40 Generations Black Zoo. Six years. One generation. Countless memories.';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://generasi40.vercel.app'),
  title: 'GENERASI 40 — PPI 73 GAROGOL', description: desc,
  openGraph: { title: 'GENERASI 40 — PPI 73 GAROGOL', description: desc, type: 'website', locale: 'id_ID', images: [{ url: '/media/members/logo.jpg' }] },
  twitter: { card: 'summary_large_image' }, other: { 'theme-color': '#08090C' },
};
export const viewport: Viewport = { themeColor: '#08090C', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="id" className={`${display.variable} ${sans.variable} ${mono.variable}`}><body>{children}</body></html>);
}
