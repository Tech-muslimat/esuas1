import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SafeStepsProvider } from "@/hooks/useSafeStepsStore";
import { DashboardShell } from "@/components/layout/DashboardShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "እሷስ — Learn. Prevent. Connect.",
  description:
    "Offline-first, multilingual gender-based violence (GBV) prevention and awareness learning dashboard.",
  manifest: "/manifest.json",
  applicationName: "እሷስ",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "እሷስ",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#7a2e7e" },
    { media: "(prefers-color-scheme: dark)", color: "#211224" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable}`}
    >
      <body className="font-sans">
        <SafeStepsProvider>
          <DashboardShell>{children}</DashboardShell>
        </SafeStepsProvider>
      </body>
    </html>
  );
}
