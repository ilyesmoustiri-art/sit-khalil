import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "المجموعة الشمسية - استكشف كواكبنا الثمانية",
  description:
    "رحلة تفاعلية مذهلة لاستكشاف كواكب المجموعة الشمسية الثمانية والشمس. اكتشف عجائب الفضاء وحقائق مدهشة عن كل كوكب من كواكبنا.",
  keywords: [
    "المجموعة الشمسية",
    "كواكب",
    "الشمس",
    "الفضاء",
    "عطارد",
    "الزهرة",
    "الأرض",
    "المريخ",
    "المشتري",
    "زحل",
    "أورانوس",
    "نبتون",
    "solar system",
    "planets",
  ],
  authors: [{ name: "Solar System Explorer" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🪐</text></svg>",
  },
  openGraph: {
    title: "المجموعة الشمسية - استكشف كواكبنا الثمانية",
    description: "رحلة تفاعلية مذهلة لاستكشاف كواكب المجموعة الشمسية",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
