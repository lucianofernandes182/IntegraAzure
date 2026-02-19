import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { DashboardProvider } from "@/context/DashboardContext";
import { ThemeSync } from "@/components/theme/ThemeSync";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Azure DevOps Analytics Dashboard",
  description: "Dashboard interativo para Analytics Views do Azure DevOps",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <body className="app-shell font-sans">
        <DashboardProvider>
          <ThemeSync />
          {children}
          <Toaster richColors position="top-right" />
        </DashboardProvider>
      </body>
    </html>
  );
}

