import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://momo-alaradi-portfolio.alaradi-m95.chatgpt.site"),
  title: "Momo Alaradi | Full-Stack Portfolio",
  description:
    "Mohamed Momo Alaradi's full-stack portfolio: React interfaces, Spring Boot APIs, PostgreSQL, testing, Docker, and CI/CD.",
  openGraph: {
    title: "Momo Alaradi | Full-Stack Portfolio",
    description:
      "Verified full-stack work across React, Spring Boot, PostgreSQL, Docker, testing, and CI/CD.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
