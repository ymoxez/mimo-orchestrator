import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MiMo Agent Orchestrator",
  description: "Multi-Agent AI Workflow Orchestrator powered by Xiaomi MiMo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-dark-950">{children}</body>
    </html>
  );
}
