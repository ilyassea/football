import type { Metadata } from "next";
import { Outfit, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AppProviders } from "@/providers/AppProviders";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";
import "./globals.css";

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} — Football Transfer Tracker`,
    template: `%s · ${APP_NAME}`,
  },
  description: APP_TAGLINE,
  keywords: [
    "football transfers",
    "transfer rumours",
    "market value",
    "Premier League",
    "why transfers happen",
  ],
  openGraph: {
    title: APP_NAME,
    description: APP_TAGLINE,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${display.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <AppProviders>
          <Header />
          <main className="page-enter flex-1">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
