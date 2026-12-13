import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";

const Font = Noto_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Conscious.",
  description: "Conscious allows you to be aware and in control of your focus and consumption.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className={`min-h-full relative w-full flex flex-col ${Font.className}`}>{children}</body>
    </html>
  );
}
