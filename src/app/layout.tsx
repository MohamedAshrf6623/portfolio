import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { ScrollProgressBar } from '@/components/common/ScrollProgressBar';
import { PERSONAL_INFO, EDUCATION_DATA } from '@/data/profile';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: `${PERSONAL_INFO.name} | ${PERSONAL_INFO.title}`,
  description: `${PERSONAL_INFO.name} is a Computer Engineering candidate (${EDUCATION_DATA.institution}, GPA ${EDUCATION_DATA.gpa}, Rank ${EDUCATION_DATA.rank}) and Software Engineer specializing in backend architectures, distributed real-time platforms, search engines, and UNIX systems.`,
  keywords: [
    'Mohamed Ashraf Nashat',
    'Mohamed Ashraf',
    'Software Engineer',
    'Backend Engineer',
    'Full-Stack Developer',
    'Systems Programming',
    'Search Engine',
    'Next.js',
    'TypeScript',
    'Python',
    'C',
    'PostgreSQL',
    'Socket.io',
    'Cairo Egypt',
    'Computer Engineering',
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.github }],
  creator: PERSONAL_INFO.name,
  metadataBase: new URL('https://mohamed-ashraf.dev'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mohamed-ashraf.dev',
    title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
    description: `Software Engineer specializing in backend architecture, search systems, low-level UNIX programming, and real-time distributed platforms.`,
    siteName: `${PERSONAL_INFO.name} Portfolio`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
    description: `Software Engineer specializing in backend architecture, search systems, and real-time distributed platforms.`,
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#090b10] text-zinc-100 selection:bg-cyan-500 selection:text-black">
        <ScrollProgressBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
