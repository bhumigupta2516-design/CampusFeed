import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { CampusFeedProvider } from '@/context/CampusFeedContext';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'CampusFeed — Centralized Campus Discovery Platform',
  description:
    'Centralized campus discovery platform for students, clubs, and administrators to explore events, hackathons, opportunities, and official announcements. Launching at Poornima College of Engineering, Jaipur.',
  openGraph: {
    title: 'CampusFeed — Centralized Campus Discovery Platform',
    description:
      'Explore campus events, hackathons, workshops, competitions, and student opportunities in one unified portal.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased">
        <CampusFeedProvider>{children}</CampusFeedProvider>
      </body>
    </html>
  );
}
