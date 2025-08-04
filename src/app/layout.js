// lottery-app-nextjs\src\app\layout.js
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Kerala Lottery Results - Live Updates & Winners',
  description: 'Get the latest Kerala lottery results, winning numbers, and prize information. Check your tickets instantly with our live lottery result updates.',
  keywords: 'kerala lottery, lottery results, winning numbers, lottery winners, kerala state lottery',
  authors: [{ name: 'Kerala Lottery App' }],
  creator: 'Kerala Lottery App',
  publisher: 'Kerala Lottery App',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Kerala Lottery Results - Live Updates & Winners',
    description: 'Get the latest Kerala lottery results, winning numbers, and prize information. Check your tickets instantly with our live lottery result updates.',
    siteName: 'Kerala Lottery Results',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Kerala Lottery Results',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kerala Lottery Results - Live Updates & Winners',
    description: 'Get the latest Kerala lottery results, winning numbers, and prize information.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#121212' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        
        
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Kerala Lottery" />
      </head>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        <div id="root" className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}