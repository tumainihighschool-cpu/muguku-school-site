import Script from 'next/script'
import './globals.css'
import ConditionalLayout from '@/components/ConditionalLayout'

export const metadata = {
  metadataBase: new URL('https://mugukutumainischool.com'),
  title: {
    default: 'Muguku Tumaini Senior School | Boys Boarding School in Kiambu, Kenya',
    template: '%s | Muguku Tumaini Senior School',
  },
  description: 'Kiambu\'s leading boys\' boarding school offering CBC Senior School pathways in STEM, Arts & Sports Science, and Social Sciences. Located in Karuri, Limuru — 30km from Nairobi.',
  keywords: [
    'boys boarding school Kenya',
    'boys boarding school Kiambu',
    'CBC senior school Kenya',
    'STEM pathway Kenya',
    'boarding school Limuru',
    'boarding school Karuri',
    'boys school Nairobi',
    'senior school Kenya CBC',
    'Muguku Tumaini School',
    'best boarding school Kenya',
    'Grade 10 boarding school Kenya',
  ],
  authors: [{ name: 'Muguku Tumaini Senior School' }],
  creator: 'Muguku Tumaini Senior School',
  publisher: 'Muguku Tumaini Senior School',
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: 'https://mugukutumainischool.com',
    siteName: 'Muguku Tumaini Senior School',
    title: 'Muguku Tumaini Senior School | Boys Boarding School in Kiambu, Kenya',
    description: 'Kiambu\'s leading boys\' boarding school offering CBC Senior School pathways in STEM, Arts & Sports Science, and Social Sciences. Located in Karuri, Limuru.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Muguku Tumaini Senior School',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muguku Tumaini Senior School | Boys Boarding School in Kiambu, Kenya',
    description: 'Kiambu\'s leading boys\' boarding school offering CBC pathways in STEM, Arts & Sports Science, and Social Sciences.',
    images: ['/images/og-image.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://mugukutumainischool.com',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1SV1R4WVRX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-1SV1R4WVRX');
          `}
        </Script>

        {/* Facebook Pixel - replace YOUR_PIXEL_ID with actual ID */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID');
            fbq('track', 'PageView');
          `}
        </Script>

        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  )
}