import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-dm-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-jetbrains-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kunal-mangla-portfolio.vercel.app"),
  title: { default: "Kunal Mangla — Product Engineer", template: "%s | Kunal Mangla" },
  description:
    "Product Engineer and Full Stack Developer specializing in React, Next.js, marketing automation (n8n, HubSpot), and AI workflows. Available for roles and freelance.",
  keywords: [
    "product engineer",
    "full stack developer",
    "React",
    "Next.js",
    "marketing automation",
    "n8n",
    "HubSpot",
    "portfolio",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: "Kunal Mangla — Product Engineer",
    description:
      "Product Engineer and Full Stack Developer specializing in React, Next.js, marketing automation (n8n, HubSpot), and AI workflows. Available for roles and freelance.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Kunal Mangla Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kunal Mangla — Product Engineer",
    description:
      "Product Engineer and Full Stack Developer specializing in React, Next.js, marketing automation (n8n, HubSpot), and AI workflows. Available for roles and freelance.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
