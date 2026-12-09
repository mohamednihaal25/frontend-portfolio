import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mohamed Nihaal — Frontend Developer",
    template: "%s | Mohamed Nihaal",
  },
  description:
    "Portfolio of Mohamed Nihaal F, a Frontend Developer skilled in React.js, Next.js, and modern web technologies.",
  keywords: ["frontend", "developer", "portfolio", "react", "next.js"],
  authors: [{ name: "Mohamed Nihaal F" }],
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
