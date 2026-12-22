import Image from "next/image";
import Link from "next/link";
import {
  personalInfo,
  changelog,
  apps,
  issues,
  opinions,
  games,
} from "../data/content";
import { getAllPosts } from "../data/posts";
import Phone from "./phone";

const { social, email } = personalInfo;

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <main className="rom max-w-[68rem] mx-auto px-6 pt-12 pb-16 grid gap-x-20 gap-y-16 md:grid-cols-[20rem_minmax(0,1fr)]">
      <div className="md:sticky md:top-4 h-fit pt-28 md:pt-32 pr-4 md:pr-0">
        <Phone />
      </div>

      <div className="space-y-24">
        <section id="about" className="md:pt-16">
          <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.98]">
            I used to put custom OSes on phones. Now I work on tractors.
          </h1>
          <div className="mt-8 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-6">
            <Image
              src={personalInfo.headshot}
              alt="Tekeshwar Singh, in glasses and a striped shirt, in front of palm leaves"
              width={128}
              height={128}
              priority
              className="w-32 h-32 shrink-0"
            />
            <p className="max-w-[52ch]">
              I&rsquo;m Tekeshwar, Tam for short. I like knowing what&rsquo;s
              one layer below the thing I&rsquo;m looking at, and changing it.
              That started with phones and hasn&rsquo;t stopped. When I&rsquo;m
              not doing that, I&rsquo;m at the gym, in GTA 5, or being ignored
              by my cat Peanut.
            </p>
          </div>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
            <a href={`mailto:${email}`}>Email</a>
            <a href={social.github}>GitHub</a>
            <a href={social.twitter}>X</a>
            <a href="https://www.youtube.com/@tsvillain">YouTube</a>
            <a href={social.linkedin}>LinkedIn</a>
            <Link href="/blog">Blog</Link>
            <Link href="/resume">Resume</Link>
          </p>
        </section>

        <section id="changelog">
          <h2 className="text-4xl">Changelog</h2>
          <ol className="mt-8 space-y-12">
            {changelog.map((v) => (
              <li key={v.version}>
                <h3 className="text-2xl font-semibold">
                  {v.version} {v.codename}
                </h3>
                <p className="text-muted">{v.when}</p>
                <p className="mt-3 max-w-[58ch]">{v.summary}</p>
                <ul className="mt-3 space-y-2 max-w-[58ch]">
                  {v.changes.map(([kind, text]) => (
                    <li key={text}>
                      <strong>{kind}:</strong> {text}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="apps">
          <h2 className="text-4xl">Installed apps</h2>
          <p className="mt-3">All built by me.</p>
          <dl className="mt-8 space-y-8">
            {apps.map((a) => (
              <div key={a.name}>
                <dt className="text-xl font-semibold">
                  <a href={a.href}>{a.name}</a>
                </dt>
                <dd className="mt-1 max-w-[58ch]">{a.what}</dd>
                <dd className="text-muted max-w-[58ch]">
                  Permissions: {a.permission}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="issues">
          <h2 className="text-4xl">Known issues</h2>
          <ul className="mt-8 space-y-8">
            {issues.map((i) => (
              <li key={i.title} className="max-w-[58ch]">
                <h3 className="text-xl font-semibold leading-snug">{i.title}</h3>
                <p className="mt-1">{i.detail}</p>
                <p className="text-muted">Status: {i.status}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="opinions">
          <h2 className="text-4xl">Opinions, read-only</h2>
          <ul className="mt-8 space-y-4 text-xl leading-snug max-w-[46ch]">
            {opinions.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <p className="mt-8">I defend some of these at length:</p>
          <ul className="mt-2 space-y-2">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            More on <a href={social.medium}>Medium</a> and in{" "}
            <a href={social.newsletter}>First Token</a>, my newsletter.
          </p>
        </section>

        <section id="storage">
          <h2 className="text-4xl">What&rsquo;s using storage</h2>
          <ul className="mt-8 grid grid-cols-4 lg:grid-cols-6 gap-2">
            {games.map((g) => (
              <li key={g.title} className="relative aspect-[2/3]">
                <Image
                  src={g.image}
                  alt={g.title}
                  fill
                  sizes="(max-width: 1024px) 22vw, 100px"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </section>

        <footer className="text-muted">
          <p>© 2026 Tekeshwar Singh. No tracking scripts.</p>
        </footer>
      </div>
    </main>
  );
}
