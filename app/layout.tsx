import type { Metadata } from "next";
import { Nunito, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const nunito = Nunito({ variable: "--font-heading", subsets: ["latin"] });
const inter = Inter({ variable: "--font-body", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-code", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Blaym — Lineage and Prompt management for Agentic Notebooks",
  description: "Blaym is an open-source Jupyter extension that records every notebook change, run output and AI conversation locally, so you can look back at any moment and branch from it.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${nunito.variable} ${inter.variable} ${mono.variable} font-body antialiased bg-background text-foreground`}>
        {children}
        <Toaster position="top-right" toastOptions={{ duration: 4000, style: { background: "hsl(var(--background))", color: "hsl(var(--foreground))", border: "1px solid hsl(var(--border))" } }} />
      </body>
    </html>
  );
}
