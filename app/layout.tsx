import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/app/providers";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Prachaar Admin",
  description: "Prachaar admin panel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Toaster />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
