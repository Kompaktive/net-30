import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { UserSessionProvider } from "@/providers/UserSessionProvider";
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
  title: "Net-30 | Dice Buyout Board Game",
  description: "A multiplayer online board game with a B2B theme.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="container flex min-h-full flex-col">
        <UserSessionProvider>{children}</UserSessionProvider>
      </body>
    </html>
  );
}
