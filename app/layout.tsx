import type { Metadata, Viewport } from "next";
import { Kalam, Quicksand } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Closest Google match to the hand-lettered "javadewa" wordmark in the logo
const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

// Readable body face; Kalam stays for headings, prices and the wordmark
const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Vercel sets this on every deploy, so the Open Graph image resolves to the live domain
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "javadewa serenity · Healing Retreat Center, Bali",
  description:
    "Couple Tantra, Balinese healing retreats, guided meditation and Hatha Yoga in Tegallalang, Bali.",
  icons: { icon: "/images/icon.png", apple: "/images/icon.png" },
  openGraph: {
    title: "javadewa serenity · Healing Retreat Center",
    description: "A sacred return to wholeness, in the rice fields of Tegallalang, Bali.",
    images: ["/images/hero-shala.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ee",
};

// Hide [data-reveal] until GSAP takes over; fail open after 3s or under reduced motion
const motionBoot = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js');setTimeout(function(){if(!d.dataset.motion)d.classList.remove('js')},3000)})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${kalam.variable} ${quicksand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
