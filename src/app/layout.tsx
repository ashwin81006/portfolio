import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fontInter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fontSpaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const fontJetBrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ashwin Siva | C# & .NET Developer",
  description: "Portfolio of Ashwin Siva, a backend developer specializing in C#, .NET, and modern backend technologies.",
};

export const viewport = {
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontInter.variable} ${fontSpaceGrotesk.variable} ${fontJetBrains.variable} dark antialiased scroll-smooth h-full`}>
      <head>
        <meta name="darkreader-lock" />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white font-sans selection:bg-[#00ff99] selection:text-black cursor-none">
        {children}
      </body>
    </html>
  );
}
