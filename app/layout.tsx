import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Partner Accountability",
  description: "Keep each other accountable",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
