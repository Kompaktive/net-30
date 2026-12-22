import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { UserSessionProvider } from "@/providers/UserSessionProvider";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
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
      className={`${manrope.variable} bg-canvas text-accent h-full antialiased`}
    >
      <body className="container flex min-h-full flex-col">
        <UserSessionProvider>{children}</UserSessionProvider>
      </body>
    </html>
  );
}
