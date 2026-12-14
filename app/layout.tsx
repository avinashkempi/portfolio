import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Header } from "../components/header";
import { existsSync } from "node:fs";
import { portfolioData as data } from "../portfolio";
import { sitePath } from "../lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Avinash Kempi — Full-Stack AI Engineer",
    template: "%s · Avinash Kempi",
  },
  description:
    "Fieldwork by Avinash Kempi, a Forward Deployed Engineer at Deloitte in Bengaluru. Explore the systems behind AI products, mobile apps and enterprise software.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const resume = existsSync("public" + data.profile.resumeUrl)
    ? data.profile.resumeUrl
    : sitePath("/resume");
  return (
    <html lang="en" className={GeistSans.variable + " " + GeistMono.variable}>
      <body style={{ "--assembly-poster": `url(${sitePath("/assembly.webp")})` } as React.CSSProperties}>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header resume={resume} />
        {children}
      </body>
    </html>
  );
}
