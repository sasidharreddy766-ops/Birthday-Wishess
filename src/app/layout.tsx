import type { Metadata, Viewport } from "next";
import { Poppins, Dancing_Script } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SkyBloom Birthday Surprise 💙🌻",
  description:
    "Create and share a magical, password-protected birthday surprise with memories, letters, and a sunflower finale.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E3F8FF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${dancingScript.variable}`}
    >
      <body className="min-h-screen bg-[#E3F8FF] font-sans text-[#0B3A53] antialiased selection:bg-[#00C8FF]/25 selection:text-[#0B3A53]">
        {children}
      </body>
    </html>
  );
}
