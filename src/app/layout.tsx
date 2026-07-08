import type { Metadata, Viewport } from "next";
import { Lora, Raleway } from "next/font/google";
import { business } from "@/data/business";
import "./globals.css";

const lora = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const raleway = Raleway({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${business.name} — ${business.tagline}`,
  description: `${business.description} Located at ${business.address}. Book your table today.`,
  keywords: [business.name, "organic café", "Mumbai cafe", "healthy food", "wood-fired pizza"],
  openGraph: {
    title: `${business.name} — ${business.tagline}`,
    description: business.description,
    type: "website",
    url: business.siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#F0F7F0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${raleway.variable} scroll-smooth antialiased`}>
      <body>{children}</body>
    </html>
  );
}
