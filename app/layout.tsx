import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krashen ESL Bot",
  description:
    "A text-first MVP for ESL tutors to give students more practice, less prep, and clearer progress tracking."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
