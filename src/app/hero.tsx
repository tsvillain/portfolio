import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { alsoShipped, apps, personalInfo } from "../data/content";
import AppIcon from "./app-icon";
import Header from "./header";
import LocalTime from "./local-time";

// apps with a panel jump to it; the smaller ones open directly
const dock = [
  ...apps.map((a) => ({ ...a, href: `#${a.id}`, tint: `tint-${a.id}` })),
  ...alsoShipped.map((a) => ({ ...a, mark: undefined, tint: undefined })),
];

// Split for the entrance and the pointer lift. Screen readers get the plain
// name from the sr-only copy instead.
function Letters({ text }: { text: string }) {
  let n = 0;
  return text.split(" ").map((word) => (
    <span key={word} className="word" aria-hidden="true">
      {[...word].map((letter, i) => (
        <span key={i} className="letter">
          <span style={{ "--n": n++ } as CSSProperties}>{letter}</span>
        </span>
      ))}
    </span>
  ));
}

export default function Hero() {
  return (
    <div className="hero">
      <Header />
      <section className="wrap hero-body" aria-labelledby="name">
        <div className="hero-facts">
          <p>
            <strong>{personalInfo.role}</strong>
            <br />
            at <a href="https://www.xfarm.ag/en">xFarm Technologies</a>
          </p>
          <p>
            <strong>Based in India</strong>
            <br />
            <LocalTime />
          </p>
        </div>

        <div className="nameplate">
          <Image
            src="/tam-cutout.webp"
            alt="Tekeshwar Singh, in glasses and a striped shirt"
            width={574}
            height={543}
            priority
            sizes="(max-width: 767px) 80vw, 480px"
          />
          <h1 id="name">
            <span className="sr-only">{personalInfo.name}</span>
            <Letters text={personalInfo.name} />
          </h1>
        </div>

        <div className="hero-foot">
          <p className="lede">
            I used to put custom OSes on phones. Now I work on tractors.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#apps">
              See my apps
            </a>
            <Link className="btn btn-quiet" href="/resume">
              Read my resume
            </Link>
          </div>
        </div>

        <ul className="dock" aria-label="Apps I built">
          {dock.map((a, i) => (
            <li key={a.name} style={{ "--n": i } as CSSProperties}>
              <a href={a.href} className={a.tint} title={a.name}>
                <AppIcon icon={a.icon} mark={a.mark} />
                <span className="sr-only">{a.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
