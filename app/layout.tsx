import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import RegisterServiceWorker from "./register-sw";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { connection } from "next/server";
import ShellFrame from "@/components/ShellFrame";
import { shellEnabled } from "@/lib/shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResponseReady - Always Ready. Always Confident.",
  description: "Master your responses to buyer objections and build confidence in your sales conversations. Practice makes perfect.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Render per request so the suite-bar switch (SHELL_ENABLED) is read at runtime, not at build.
  await connection();
  const app = (
    <ThemeProvider>
      <RegisterServiceWorker />
      {children}
    </ThemeProvider>
  );
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ResponseReady" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {shellEnabled() ? <ShellFrame>{app}</ShellFrame> : app}
      </body>
    </html>
  );
}
