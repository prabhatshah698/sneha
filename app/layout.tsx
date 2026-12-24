import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { site } from "../config/site";
import "./globals.css";

const title = `Merry Christmas, ${site.friendName}! 🎄`;
const description = "A little Christmas surprise, made just for you.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  robots: { index: false, follow: false }, // a private gift, keep it out of search
  icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎄</text></svg>" },
};
export const viewport: Viewport = { themeColor: "#0b1a30", viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Great+Vibes&family=Nunito:wght@400;700;800&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
