import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "LifeSync Hub — All-in-One Personal Life Manager",
  description:
    "Track habits, manage finances, stay focused, journal your thoughts, plan tasks, and study smarter. 7 powerful modules in one beautifully designed iOS app.",
  keywords:
    "habit tracker, finance manager, budget tracker, pomodoro timer, journal app, task planner, flashcard study, focus timer, productivity app, iOS app, self improvement",
  openGraph: {
    title: "LifeSync Hub — All-in-One Personal Life Manager",
    description:
      "7 powerful modules: Habits, Finance, Focus, Journal, Planner, Study & Dashboard. Available on the App Store.",
    type: "website",
    url: "https://lifesync-hub.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "LifeSync Hub",
    description: "All-in-One Personal Life Manager for iOS",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-black text-white`}>
        {children}
      </body>
    </html>
  );
}
