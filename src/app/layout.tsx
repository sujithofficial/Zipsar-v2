import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Zipsar | Ideas Beyond Dreams",
  description: "From Vision to Victory",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth bg-[#050505]">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased text-white selection:bg-purple-600`}>
        {children}
      </body>
    </html>
  );
}
