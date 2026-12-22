import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-roboto",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tsvillain.com"),
  title: "Tekeshwar Singh",
  description:
    "Senior software engineer building production AI systems and the agent tooling that ships them: LLM/RAG, TypeScript, Postgres. Creator of pglens and groundwork.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tekeshwar Singh",
    description:
      "Production AI systems and agent tooling. Creator of pglens and groundwork.",
    url: "/",
    siteName: "Tekeshwar Singh",
    type: "website",
    images: ["/headshot-2026.webp"],
  },
  twitter: {
    card: "summary",
    creator: "@tsvillain",
  },
};

export const viewport: Viewport = {
  themeColor: "#e8ecee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
