import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Quicksand } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { siteUrl, missionLine } from "@/lib/site";
import { Footer } from "@/components/Footer";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Spread",
  description: missionLine,
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Spread",
  },
  openGraph: {
    title: "Spread",
    description: missionLine,
    siteName: "Spread",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spread",
    description: missionLine,
  },
  verification: {
    google: "Q7jvf0H37I9B5lM3plM38JpZ3VYeArPWyTAPp4dB2kc",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF7ED",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Spread",
      url: siteUrl,
      logo: `${siteUrl}/favicon.png`,
      description: missionLine,
      sameAs: ["https://x.com/chipmahoney9"],
    },
    {
      "@type": "Service",
      serviceType: "Creator-owned delivery membership",
      provider: { "@type": "Organization", name: "Spread", url: siteUrl },
      areaServed: "US",
      description: missionLine,
      offers: {
        "@type": "Offer",
        price: "12",
        priceCurrency: "USD",
        description:
          "Membership activation — $12 total for the first three months, then $12/month. No commission on sales.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${quicksand.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div className="ambient-glow">
          <div
            className="absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-[0.12] blur-3xl"
            style={{ background: "linear-gradient(135deg,#C4472D,#D9836D)" }}
          />
          <div
            className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full opacity-[0.08] blur-3xl"
            style={{ background: "linear-gradient(135deg,#D9836D,#C4472D)" }}
          />
        </div>
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
