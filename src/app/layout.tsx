import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";


const lato = localFont({
  src: [
    { path: "../lib/fonts/Lato-Regular.ttf", weight: "400", style: "normal" },
    { path: "../lib/fonts/Lato-Italic.ttf",  weight: "400", style: "italic" },
    { path: "../lib/fonts/Lato-Bold.ttf",    weight: "700", style: "normal" },
  ],
  variable: "--font-lato",
  display: "swap",
});


export const metadata: Metadata = {
  title: "DEPT® Weather Planner",
  description: "DEPT® Weather Planner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lato.variable} h-full min-w-[320px] antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-page text-text">{children}</body>
    </html>
  );
}
