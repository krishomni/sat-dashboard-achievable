import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "SAT Dashboard - Achievable",
  description: "Track your SAT preparation progress",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
