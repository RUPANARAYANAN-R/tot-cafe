import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TOT Cafe | Smart Dining Experience",
  description:
    "Experience premium dining at TOT Cafe. Browse our menu, customize your order, and enjoy a seamless QR-based ordering experience.",
  keywords: ["TOT Cafe", "restaurant", "QR ordering", "food", "dining"],
  openGraph: {
    title: "TOT Cafe | Smart Dining Experience",
    description: "Premium QR-based smart ordering for TOT Cafe",
    type: "website",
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
      className={`${poppins.variable} ${inter.variable} h-full`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#121212" />
        <link rel="icon" href="/images/logo.jpeg" />
      </head>
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
