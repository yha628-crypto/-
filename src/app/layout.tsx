import type { Metadata } from "next";
import "../styles/index.css";

export const metadata: Metadata = {
  title: "Ururu Reservation App",
  description: "Simple reservation app made with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
