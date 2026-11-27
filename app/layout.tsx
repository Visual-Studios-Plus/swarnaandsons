import type { Metadata } from "next";
import { Cinzel, Lora, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["italic", "normal"],
});

export const metadata: Metadata = {
  title: "Swarna & Sons — Authentic handicrafts & fine metalwork · Ceylon",
  description:
    "Swarna & Sons — authentic handicrafts, fine jewellery and gifts for over seventy years. Hand-worked silver, gold and brass, made in Kandy & Colombo, Sri Lanka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${lora.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
