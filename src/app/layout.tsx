import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ashwin Siva | C# & .NET Developer",
  description: "Portfolio of Ashwin Siva, a backend developer specializing in C#, .NET, and modern backend technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark antialiased scroll-smooth h-full`}>
      <body className="min-h-full flex flex-col bg-black text-white font-sans selection:bg-[#00ff99] selection:text-black cursor-none">
        {children}
      </body>
    </html>
  );
}
