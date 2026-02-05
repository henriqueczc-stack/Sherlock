import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";

const delight = localFont({
  src: "./fonts/delight-vf.ttf",
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hustly - Dropout Risk Platform",
  description: "Advanced AI analytics for student retention",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(delight.variable, "antialiased bg-background text-foreground font-sans")}
      >
        {children}
      </body>
    </html>
  );
}
