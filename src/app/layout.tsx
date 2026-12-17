import type { Metadata } from "next";
import { Gowun_Dodum, Ephesis } from "next/font/google";
import "./globals.css";
const gowunDodum = Gowun_Dodum({
  variable: "--font-gowun-dodum",
  subsets: ["latin"],
  weight: "400"
});

const geistMono = Ephesis({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: "400"
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ritika-shrestha-portfolio.vercel.app";

const title = "Ritika Shrestha | Software Engineer";
const description =
  "Portfolio of Ritika Shrestha, Software Engineer: projects, skills and experience.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Ritika Shrestha",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${gowunDodum.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

