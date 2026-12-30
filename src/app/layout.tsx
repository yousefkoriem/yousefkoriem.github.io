import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_META } from "@/data/portfolio";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_META.name} — ${SITE_META.role}`,
  description: SITE_META.tagline,
  keywords: [
    "Yousef Koriem",
    "Machine Learning Engineer",
    "AI",
    "Deep Learning",
    "Data Analysis",
    "Python",
    "LangChain",
    "Portfolio",
  ],
  authors: [{ name: SITE_META.name, url: SITE_META.siteUrl }],
  icons: {
    icon: SITE_META.avatar,
    shortcut: SITE_META.avatar,
    apple: SITE_META.avatar,
  },
  openGraph: {
    title: `${SITE_META.name} — ${SITE_META.role}`,
    description: SITE_META.tagline,
    url: SITE_META.siteUrl,
    siteName: SITE_META.name,
    type: "website",
    images: [{ url: SITE_META.avatar, alt: SITE_META.name }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1324",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
