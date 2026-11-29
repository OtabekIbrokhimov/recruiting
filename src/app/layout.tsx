import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Prime Dispatch & Recruiting | Drivers for Truck & Logistics Fleets",
  description:
    "Prime Dispatch & Recruiting places qualified CDL drivers with truck and logistics companies. Hire drivers or apply as a driver.",
  metadataBase: new URL("https://prime-recruiting.apps.grok.bot"),
  openGraph: {
    title: "Prime Dispatch & Recruiting",
    description:
      "Drivers for truck and logistics fleets. Hire talent or apply as a driver.",
    url: "https://prime-recruiting.apps.grok.bot",
    siteName: "Prime Dispatch & Recruiting",
    images: [{ url: "/images/logo.jpg", width: 640, height: 640, alt: "Prime Dispatch & Recruiting" }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Prime Dispatch & Recruiting",
    description:
      "Drivers for truck and logistics fleets. Hire talent or apply as a driver.",
    images: ["/images/logo.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text">{children}</body>
    </html>
  );
}
