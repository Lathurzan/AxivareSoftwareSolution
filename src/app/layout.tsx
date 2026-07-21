import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "AXIVARE | AI-Powered Enterprise Software Solutions",
  description:
    "AXIVARE is a premier enterprise AI and software engineering firm specializing in autonomous AI agent swarms, fine-tuned LLMs, high-concurrency microservices, resilient cloud topologies, and custom SaaS development.",
  keywords: [
    "AXIVARE",
    "Artificial Intelligence",
    "Machine Learning",
    "AI Agents",
    "Enterprise SaaS",
    "Cloud Engineering",
    "DevOps",
    "Software Solutions",
    "PyTorch",
    "LangGraph",
  ],
  authors: [{ name: "AXIVARE Engineering Architecture Team" }],
  openGraph: {
    title: "AXIVARE | AI-Powered Enterprise Software Solutions",
    description: "Building intelligent software that drives enterprise growth.",
    url: "https://axivare.com",
    siteName: "AXIVARE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AXIVARE | AI-Powered Enterprise Software Solutions",
    description: "Building intelligent software that drives enterprise growth.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} bg-axivare-bg text-white font-sans antialiased min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
