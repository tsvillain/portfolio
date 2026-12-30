import Link from "next/link";
import { personalInfo } from "../data/content";
import ThemeToggle from "./theme-toggle";

const links = [
  { label: "Apps", href: "/#apps" },
  { label: "About", href: "/#about" },
  { label: "Changelog", href: "/#changelog" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
];

// the pill sits in the header on wide screens and docks to the bottom on phones
export default function Header() {
  return (
    <header className="site-head wrap">
      <Link href="/" className="wordmark">
        tsvillain
      </Link>
      <nav aria-label="Main" className="pill">
        {links.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="head-actions">
        <ThemeToggle />
        <a className="btn btn-quiet" href={`mailto:${personalInfo.email}`}>
          Email me
        </a>
      </div>
    </header>
  );
}
