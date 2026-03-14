import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GuardianEye — Early Warning, Not Surveillance",
  description:
    "Protect your child from harmful content with intelligent, privacy-respecting monitoring. Built by a cybersecurity expert with 20+ years of experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
