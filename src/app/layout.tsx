import type { Metadata, Viewport } from "next";
import { Carlito, Libre_Franklin, Source_Serif_4 } from "next/font/google";
import { PourProvider } from "@/components/pour";
import "./globals.css";

const serif = Source_Serif_4({ variable: "--font-serif-face", subsets: ["latin", "latin-ext"], axes: ["opsz"], style: ["normal", "italic"] });
const sans = Libre_Franklin({ variable: "--font-sans-face", subsets: ["latin", "latin-ext"], style: ["normal", "italic"] });
// The résumé keeps the typeface it has always had.
const resume = Carlito({ variable: "--font-resume", subsets: ["latin", "latin-ext"], weight: ["400", "700"], style: ["normal", "italic"], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://laliththota2027-cmyk.github.io"),
  title: "Lalith Thota: Founder’s Office, People & Culture, General Management",
  description:
    "Lalith Thota turns strategy into systems people actually use. Nearly three years at PepsiCo's Global Capability Centre, now at Masters' Union. Open to new opportunities.",
  // What LinkedIn and WhatsApp show when the link is shared.
  openGraph: {
    type: "website",
    siteName: "Lalith Thota",
    images: [{ url: "/photo/share.jpg", width: 1200, height: 630, alt: "Lalith Thota in front of a wall of vintage Pepsi signs, beside three cans named after the roles he is looking for" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a1257" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${resume.variable} antialiased`}>
      <body>
        <PourProvider>{children}</PourProvider>
      </body>
    </html>
  );
}
