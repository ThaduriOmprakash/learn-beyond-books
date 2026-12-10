import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learn Beyond Books | Learn Visually. Understand Deeply.",
  description:
    "Explore mathematics and science through visual explanations, practical learning resources and maths tricks for Classes 6–10.",
  applicationName: "Learn Beyond Books",
  keywords: [
    "visual learning",
    "maths tricks",
    "school mathematics",
    "school science",
    "Classes 6–10",
    "educational resources",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
