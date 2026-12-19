import type { Metadata } from "next";
import Script from "next/script";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Child Arise Tennessee | Supporting Children of Incarcerated Parents",
    template: "%s | Child Arise Tennessee"
  },
  description: "Providing comprehensive support for children and families impacted by parental incarceration through counseling, mentorship, education, and community connection in Nashville, Tennessee.",
  keywords: [
    "children of incarcerated parents",
    "family support services",
    "youth mentorship",
    "Nashville",
    "Tennessee",
    "counseling services",
    "community support",
    "family reunification"
  ],
  authors: [{ name: "Child Arise Tennessee" }],
  creator: "Child Arise Tennessee",
  publisher: "Child Arise Tennessee",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://childarisetn.org"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://childarisetn.org",
    siteName: "Child Arise Tennessee",
    title: "Child Arise Tennessee | Supporting Children of Incarcerated Parents",
    description: "Providing comprehensive support for children and families impacted by parental incarceration through counseling, mentorship, education, and community connection.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Child Arise Tennessee - Supporting Children and Families",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Child Arise Tennessee | Supporting Children of Incarcerated Parents",
    description: "Providing comprehensive support for children and families impacted by parental incarceration.",
    images: ["/images/twitter-image.jpg"],
    creator: "@childarisetenn",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <meta name="theme-color" content="#1a322d" />
        <meta name="color-scheme" content="light dark" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <ScrollToTop />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XYVSF27L38"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XYVSF27L38');
          `}
        </Script>
        
        <Navbar />
        <main id="main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
