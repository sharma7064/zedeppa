import type { Metadata } from "next";
import { Marcellus, Jost, Amiri } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import "./globals.css";

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: "400",
  variable: "--font-amiri",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.zedeppa.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ZEDEPPA! — Apples From Above the Clouds · Shimla & Kinnaur, 2500 M+",
    template: "%s · ZEDEPPA!",
  },
  description:
    "Hand-picked apples grown above 2,500 metres in the orchards of Shimla and Kinnaur, delivered from branch to bowl in 48 hours.",
  keywords: [
    "Himalayan apples",
    "Shimla apples",
    "Kinnaur apples",
    "premium apples India",
    "ZEDEPPA",
  ],
  openGraph: {
    title: "ZEDEPPA! — Apples From Above the Clouds",
    description:
      "Hand-picked apples grown above 2,500 metres in the orchards of Shimla and Kinnaur, delivered from branch to bowl in 48 hours.",
    url: siteUrl,
    siteName: "ZEDEPPA!",
    images: ["/images/hero-kinner-kailash.jpg"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZEDEPPA! — Apples From Above the Clouds",
    description:
      "Hand-picked apples grown above 2,500 metres in the orchards of Shimla and Kinnaur.",
    images: ["/images/hero-kinner-kailash.jpg"],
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
      className={`${marcellus.variable} ${jost.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-paper font-body">
        <CartProvider>
          <div className="grain" aria-hidden="true" />
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
