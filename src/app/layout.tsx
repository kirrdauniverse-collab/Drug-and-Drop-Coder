import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "AppMixer – sokműsoros alkalmazás- és játékszerkesztő",
  description:
    "Építs működő játékokat és alkalmazásokat úgy, mint a Music Makerben: húzd az előre definiált rutinokat, grafikákat és hangokat több folyamatsávba, töltsd fel saját tartalmaidat, majd nyomd meg a Lejátszást.",
  keywords: ["alkalmazásszerkesztő", "játékszerkesztő", "szekvenszer", "Music Maker", "eJay", "vizuális programozás"],
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-zinc-100`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
