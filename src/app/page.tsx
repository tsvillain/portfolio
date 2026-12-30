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
import AppDeck from "./app-deck";
import AppIcon from "./app-icon";
import Hero from "./hero";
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
      <Hero />

      <main className="home">
        <section id="apps" className="apps">
          <div className="wrap section-head">
            <h2>Installed apps</h2>
            <p className="aside">All built by me.</p>
          </div>
          <AppDeck />
          <ul className="wrap also">
            {alsoShipped.map((a) => (
              <li key={a.name}>
                <a href={a.href}>
                  <AppIcon icon={a.icon} />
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
                    <span
                      key={`${n}${a.name}`}
                      className={(i + row) % 2 ? "serif" : ""}
                    >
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
                <Image
                  src={g.image}
                  alt={g.title}
                  width={300}
                  height={450}
                  sizes="220px"
                />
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
