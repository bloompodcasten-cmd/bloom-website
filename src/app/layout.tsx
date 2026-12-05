import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: {
    default: "BLOOM — Udfold livet indefra",
    template: "%s · BLOOM",
  },
  description:
    "BLOOM er et kreativt univers om at udfolde livet indefra. Retreats, forløb og en ugentlig podcast om nærvær, nydelse, bevægelse og forbindelse.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="da"
      className={`${instrumentSerif.variable} ${instrumentSans.variable} antialiased`}
    >
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
