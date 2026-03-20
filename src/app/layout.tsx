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
  title: "THR33S — Good Things Come In 3s",
  description: "Daily live 3-minute trivia game show. 3 rounds. 3 questions. 3 choices. Can you get a perfect score?",
  other: {
    'viewport': 'width=device-width, initial-scale=1, viewport-fit=cover',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col game-bg">{children}</body>
    </html>
  );
}
