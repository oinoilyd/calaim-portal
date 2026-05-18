import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Facktor | CalAIM Project Portal",
  description: "CalAIM project closeout portal by Facktor Consulting",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F7F6F3]">{children}</body>
    </html>
  );
}
