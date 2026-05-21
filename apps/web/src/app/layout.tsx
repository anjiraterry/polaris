import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Polaris | Set your direction, achieve your goals",
  description: "A minimalist, local-first goal tracker. Set your direction, show up daily, and watch the year unfold.",
  keywords: ["AI Agent", "Task Manager", "Goal Tracker", "Model Context Protocol", "MCP", "Productivity System", "Habit Streaks", "Autonomous Agent"],
  openGraph: {
    title: "Polaris | Set your direction, achieve your goals",
    description: "A minimalist, local-first goal tracker. Set your direction, show up daily, and watch the year unfold.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Polaris | Set your direction, achieve your goals",
    description: "A minimalist, local-first goal tracker. Set your direction, show up daily, and watch the year unfold.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
