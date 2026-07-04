import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Dancing_Script } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StatusForce | The Ultimate WhatsApp Status Marketing Network",
  description: "Promote your business through thousands of real, verified WhatsApp users. Access automated status campaigns, drive high-converting traffic, and grow your local business or startup.",
  keywords: "WhatsApp Status Marketing, Social Network Advertising, Micro-influencer campaigns, Local business marketing, StatusForce",
  openGraph: {
    title: "StatusForce | WhatsApp Status Marketing Network",
    description: "Turn every WhatsApp Status into powerful advertising. Scale your business reach via authentic human connections.",
    url: "https://statusforce.network",
    siteName: "StatusForce",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "StatusForce - WhatsApp Status Marketing Network",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StatusForce | WhatsApp Status Marketing Network",
    description: "Scale your business reach via authentic human connections using automated status campaigns.",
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
      className={`${plusJakarta.variable} ${dancingScript.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white text-[#0b1020] flex flex-col font-sans selection:bg-brand-purple/20 selection:text-[#6C5CE7] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
