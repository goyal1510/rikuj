import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { application } from "../config/navigation";
const interfaceFont = localFont({
  src: "../../public/fonts/InterVariable.woff2",
  variable: "--font-interface",
  weight: "100 900",
  display: "swap",
});
export const metadata: Metadata = {
  title: application.title,
  description: "Rikuj healthcare management",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={interfaceFont.variable}>
      <body>{children}</body>
    </html>
  );
}
