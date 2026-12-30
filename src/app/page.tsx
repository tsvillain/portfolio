import type React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  personalInfo,
  changelog,
  apps,
  alsoShipped,
  stats,
  issues,
  opinions,
  games,
} from "../data/content";
import { getAllPosts } from "../data/posts";
import Header from "./header";
import LocalTime from "./local-time";
import Motion from "./motion";

const { social, email } = personalInfo;

const creed =
  "I like knowing what\u2019s one layer below the thing I\u2019m looking at, and changing it. That started with phones and hasn\u2019t stopped.";

const socials = [
  { label: "GitHub", href: social.github },
  { label: "X", href: social.twitter },
  { label: "YouTube", href: "https://www.youtube.com/@tsvillain" },
  { label: "LinkedIn", href: social.linkedin },
  { label: "Medium", href: social.medium },
  { label: "First Token", href: social.newsletter },
];

function AppIcon({ icon, mark }: { icon: string | null; mark: string }) {
  return (
    <span className="app-icon" aria-hidden="true">
      {icon ? <Image src={icon} alt="" width={60} height={60} unoptimized /> : mark}
    </span>
  );
}

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <Motion />
      {/* first visit only: .booting is set in layout.tsx before first paint */}
      <div className="boot" aria-hidden="true">
        <span>tam</span>
      </div>
      <div className="progress" aria-hidden="true" />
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
              {personalInfo.name.split(" ").map((word, w) => (
                <span key={word} className="word" aria-hidden="true">
                  {[...word].map((c, i) => (
                    <span key={i} className="letter">
                      <span style={{ "--n": w * 9 + i } as React.CSSProperties}>{c}</span>
                    </span>
                  ))}
                </span>
              ))}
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
            {apps.map((a) => (
              <li key={a.id}>
                <a href={`#${a.id}`} className={`tint-${a.id}`} title={a.name}>
                  <AppIcon icon={a.icon} mark={a.mark} />
                  <span className="sr-only">{a.name}</span>
                </a>
              </li>
            ))}
            {alsoShipped.map((a) => (
              <li key={a.name}>
                <a href={a.href} title={a.name}>
                  <AppIcon icon={a.icon} mark="" />
                  <span className="sr-only">{a.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <main className="home">
        <section id="apps" className="apps">
          <div className="wrap section-head">
            <h2>Installed apps</h2>
            <p className="aside">All built by me.</p>
          </div>
          <div
            className="deck"
            style={{ "--steps": apps.length - 0.6 } as React.CSSProperties}
          >
            <div className="deck-pin">
            {apps.map((a, i) => (
              <article
                key={a.id}
                id={a.id}
                className={`panel tint-${a.id}`}
                style={{ "--i": i } as React.CSSProperties}
              >
                <div className="panel-copy">
                  <AppIcon icon={a.icon} mark={a.mark} />
                  <h3>{a.name}</h3>
                  <p className="what">{a.what}</p>
                  <a className="btn btn-panel" href={a.href}>
                    Open {a.name}
                  </a>
                </div>
                <div className="panel-shot">
                  <Image
                    src={a.shot}
                    alt={`The ${a.name} home page`}
                    width={1600}
                    height={1000}
                    sizes="(max-width: 767px) 100vw, 860px"
                  />
                  <p className="permission">
                    <strong>Permissions</strong>
                    {a.permission}
                  </p>
                </div>
              </article>
            ))}
            <nav className="rail" aria-label="Jump to an app">
              {apps.map((a) => (
                <a key={a.id} href={`#${a.id}`} className={`tint-${a.id}`}>
                  <AppIcon icon={a.icon} mark={a.mark} />
                  <span className="sr-only">{a.name}</span>
                </a>
              ))}
            </nav>
            </div>
          </div>
          <ul className="wrap also">
            {alsoShipped.map((a) => (
              <li key={a.name}>
                <a href={a.href}>
                  <AppIcon icon={a.icon} mark="" />
                  <span>
                    <strong>{a.name}</strong>
                    {a.what}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="reel" aria-hidden="true">
            {[0, 1].map((row) => (
              <p key={row}>
                {[0, 1, 2].map((n) =>
                  [...apps, ...alsoShipped].map((a, i) => (
                    <span key={`${n}${a.name}`} className={(i + row) % 2 ? "serif" : ""}>
                      {a.name}
                    </span>
                  )),
                )}
              </p>
            ))}
          </div>
        </section>

        <section id="about" className="wrap">
          <h2 className="sr-only">About</h2>
          <p className="creed">
            {creed.split(" ").map((w, i) => (
              <span key={i}>{w} </span>
            ))}
          </p>
          <div className="about-foot">
            <p className="about-rest">
              I&rsquo;m Tekeshwar, Tam for short. When I&rsquo;m not doing that,
              I&rsquo;m at the gym, in GTA 5, or being ignored by my cat Peanut.
            </p>
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="changelog" className="wrap">
          <div className="section-head">
            <h2>Changelog</h2>
            <p className="aside">
              The formal version is my <Link href="/resume">resume</Link>.
            </p>
          </div>
          <ol className="timeline">
            {changelog.map((v) => (
              <li key={v.version}>
                <div className="release">
                  <h3>
                    {v.version} {v.codename}
                  </h3>
                  <p>{v.when}</p>
                </div>
                <div className="notes">
                  <p>{v.summary}</p>
                  <ul>
                    {v.changes.map(([kind, text]) => (
                      <li key={text}>
                        <strong>{kind}:</strong> {text}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="issues" className="issues">
          <div className="wrap">
            <h2>Known issues</h2>
            <ul>
              {issues.map((i) => (
                <li key={i.title}>
                  <h3>{i.title}</h3>
                  <p>{i.detail}</p>
                  <p className="status">Status: {i.status}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="opinions" className="wrap">
          <h2>Opinions, read-only</h2>
          <ul className="opinions">
            {opinions.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <div className="writing">
            <p>I defend some of these at length:</p>
            <ul>
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="storage" className="storage">
          <h2 className="wrap">What&rsquo;s using storage</h2>
          <ul tabIndex={0} aria-label="Games, scrolls sideways">
            {games.map((g) => (
              <li key={g.title}>
                <Image src={g.image} alt={g.title} width={300} height={450} sizes="220px" />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="site-foot">
        <div className="wrap">
          <a className="mail" href={`mailto:${email}`}>
            Email me
          </a>
          <ul>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/resume">Resume</Link>
            </li>
          </ul>
          <p>© 2026 Tekeshwar Singh. No tracking scripts.</p>
        </div>
      </footer>
    </>
  );
}
