import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Sriranganathan J — Backend Developer | Software Engineer",
  description:
    "Portfolio of Sriranganathan J, Software Engineer at Rubixe AI Solutions in Bengaluru, India. Engineering scalable backend systems, enterprise applications, React Native mobile apps, and AI/MCP integrations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased bg-[#121212] text-[#ededed]`}>
        {children}
      </body>
    </html>
  );
}
