import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  weight: ["400", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nawmnawmfoods.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NawmNawm Foods | Thoughtful Beginnings for Little Tummies",
    template: "%s | NawmNawm Foods",
  },
  description:
    "Discover NawmNawm Foods, a mother-inspired food brand introducing MiniPoshan. Explore our story, food philosophy and thoughtful approach to product development.",
  keywords: [
    "NawmNawm Foods",
    "MiniPoshan",
    "mother-inspired food",
    "traditional family recipes",
    "cereal concepts",
    "transparent food brand",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "NawmNawm Foods",
    title: "NawmNawm Foods | Thoughtful Beginnings for Little Tummies",
    description:
      "From a Mom's Heart to Your Child's Bowl. A mother-inspired food company introducing MiniPoshan.",
    images: [
      {
        url: "/images/mother-baby/hero-mother-baby.jpg",
        width: 1200,
        height: 630,
        alt: "NawmNawm Foods — Mother and baby in warm sunlit home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NawmNawm Foods | Thoughtful Beginnings for Little Tummies",
    description:
      "From a Mom's Heart to Your Child's Bowl. Introducing MiniPoshan.",
    images: ["/images/mother-baby/hero-mother-baby.jpg"],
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
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NawmNawm Foods",
    url: siteUrl,
    slogan: "From a Mom's Heart to Your Child's Bowl.",
    description:
      "A mother-inspired food company built around family food traditions, thoughtful nourishment, transparency and convenience for modern parents.",
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-dark-brown antialiased selection:bg-sage selection:text-dark-brown">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScrollProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-dark-brown focus:text-ivory focus:rounded-full focus:text-sm"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
