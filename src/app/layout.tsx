import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Oswald, Manrope } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/common/ThemeContext';
import { PillNav } from '@/components/common/PillNav';
import { MobileDock } from '@/components/common/MobileDock';
import { SocialSidebar } from '@/components/common/SocialSidebar';
import { Footer } from '@/components/common/Footer';
import { PERSONAL_INFO } from '@/data/profile';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const oswald = Oswald({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
});

const manrope = Manrope({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mohamedashraf-weld.vercel.app'),
  title: `${PERSONAL_INFO.shortName} — Software Engineer`,
  description: `${PERSONAL_INFO.name} is a Software Engineer specializing in backend architectures, distributed real-time platforms, search engines, and UNIX systems.`,
  keywords: [
    'Mohamed Ashraf',
    'Software Engineer',
    'Backend Engineer',
    'Full-Stack Developer',
    'Next.js',
    'TypeScript',
    'Node.js',
    'Python',
    'C++',
    'Egypt',
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.github }],
  creator: PERSONAL_INFO.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mohamedashraf-weld.vercel.app',
    title: `${PERSONAL_INFO.shortName} — Software Engineer`,
    description: 'Software Engineer building distributed systems, real-time architectures, and modern web products.',
    siteName: `${PERSONAL_INFO.shortName} Portfolio`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PERSONAL_INFO.shortName} — Software Engineer`,
    description: 'Software Engineer building distributed systems, real-time architectures, and modern web products.',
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
      className={`${bebasNeue.variable} ${oswald.variable} ${manrope.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <PillNav />
          <SocialSidebar />
          <div className="flex-1 w-full flex flex-col">
            {children}
          </div>
          <MobileDock />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
