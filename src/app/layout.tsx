import type { Metadata } from "next";
import { Poppins, Noto_Sans_Devanagari } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { getPublishedPharmacy } from "@/lib/public-data";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const pharmacy = await getPublishedPharmacy();

  const name = pharmacy?.name_en ?? "Pharmacy";
  const description =
    pharmacy?.tagline_en ??
    pharmacy?.about_en ??
    "Your trusted neighbourhood pharmacy.";

  return {
    title: {
      default: name,
      template: `%s | ${name}${pharmacy?.locality ? `, ${pharmacy.locality}` : ""}`,
    },
    description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001"),
    openGraph: {
      title: name,
      description,
      type: "website",
      locale: "en_IN",
      alternateLocale: ["hi_IN"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const instant = false;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale === "hi" ? "hi-IN" : "en-IN"}
      className={`${poppins.variable} ${devanagari.variable}`}
    >
      <body className="font-sans">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}