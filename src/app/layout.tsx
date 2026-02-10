import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PlannerProvider } from "@/store/PlannerContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Smart Planner - Intelligent Digital Planning",
  description: "A smart digital planner with date recognition, intelligent reminders, and multi-view sync",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <PlannerProvider>
          {children}
        </PlannerProvider>
      </body>
    </html>
  );
}
