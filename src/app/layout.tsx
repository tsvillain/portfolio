import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
});
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e6eedb" },
    { media: "(prefers-color-scheme: dark)", color: "#1a2417" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* before first paint: apply the saved theme (none saved means follow the
            system), and play the boot intro once per visit, on the home page */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t;if(location.pathname==="/"&&!location.hash&&!sessionStorage.getItem("booted")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("booted","1");document.documentElement.classList.add("booting")}}catch(e){}',
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
