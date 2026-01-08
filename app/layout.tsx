import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ahmed Tarek Mousa | Full-stack Developer",
  description: "Portfolio of Ahmed Tarek Mousa, a Full-stack Developer specializing in Next.js, React, Node.js, and Python.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} ${spaceGrotesk.variable} antialiased bg-background text-foreground font-sans overflow-x-hidden selection:bg-cyan-500 selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
