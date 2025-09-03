import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PT Asia Group - Portal",
  description: "Portal Karyawan & Owner PT Asia Group",
  icons: [{ rel: "icon", url: "/images/logo.png" }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
