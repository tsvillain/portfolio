import Image from "next/image";
import Link from "next/link";
import {
  personalInfo,
  experiences,
  projects,
  education,
  testimonials,
  games,
} from "../data/content";

const { social, email } = personalInfo;

const socialLinks = [
  { label: "github", href: social.github },
  { label: "linkedin", href: social.linkedin },
  { label: "x", href: social.twitter },
  { label: "medium", href: social.medium },
  { label: "newsletter", href: social.newsletter },
  { label: "email", href: `mailto:${email}` },
];

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <div className="max-w-[68ch] mx-auto px-5 py-16">
      {/* header */}
      <header className="flex flex-col sm:flex-row sm:items-center gap-6">
        <Image
          src={personalInfo.headshot}
          alt={personalInfo.name}
          width={112}
          height={112}
          priority
          className="w-28 h-28 border border-ink"
        />
        <div>
          <h1 className="font-mono text-3xl font-bold tracking-tight">
            {personalInfo.name}
          </h1>
          <p className="font-mono text-sm text-muted mt-1">
            {personalInfo.tagline}
          </p>
          <p className="font-mono text-[13px] text-muted mt-3 flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/blog">blog</Link>
            {socialLinks.map((s) => (
              <A key={s.label} href={s.href}>
                {s.label}
              </A>
            ))}
          </p>
        </div>
      </header>

      {/* bio */}
      <section className="mt-12 space-y-4">
        <p>
          I build production AI systems and the agent tooling that ships them:
          RAG pipelines, LLM search, and the payments and backend
          infrastructure underneath. 5+ years across TypeScript, Postgres,
          and Flutter. I like systems that survive contact with production.
        </p>
        <p>
          Currently at <A href="https://www.xfarm.ag/en">xFarm Technologies</A>,
          on the Connect &amp; Machinery team, getting telemetry off tractors
          and in-cab devices and into a platform serving 600,000+ farms.
          Before that I owned the backend platform at{" "}
          <A href="https://breakthroughapps.io/">Breakthrough</A>: Stripe
          billing on AWS ECS, Gemini-reranked semantic search, and a Next.js
          paywall serving 60+ brands from one codebase. Earlier:{" "}
          <A href="https://pixelapps.io/">PixelApps</A> and{" "}
          <A href="https://www.lingopanda.app/">Pingolearn</A>.
        </p>
        <p>
          On the side I run several projects at once with AI coding agents:{" "}
          <A href="https://www.pglens.org/">pglens</A>, a Postgres workstation
          that gives agents safe read-only access over MCP;{" "}
          <A href="https://github.com/tsvillain/groundwork">groundwork</A>, the
          Agent Skill that keeps those agents on plan; and{" "}
          <A href="https://dryplate.dev/">Dryplate</A>, image tools that never
          upload your files. I have strong opinions about webhook idempotency
          and will share them unprompted.
        </p>
      </section>

      {/* work */}
      <h2 className="font-mono text-base font-semibold lowercase mt-14 mb-5">
        work
      </h2>
      <section className="space-y-8">
        {experiences.map((exp) => (
          <div key={exp.company}>
            <p className="font-mono text-xs text-muted tabular-nums">
              {exp.period}
            </p>
            <p className="mt-1">
              <A href={exp.url}>{exp.company}</A>
              <span className="text-muted">, {exp.role}</span>
            </p>
            <p className="mt-1">{exp.description}</p>
            {exp.achievements.length > 0 && (
              <ul className="mt-2 space-y-1 list-disc pl-5 marker:text-muted">
                {exp.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      {/* projects */}
      <h2 className="font-mono text-base font-semibold lowercase mt-14 mb-5">
        projects
      </h2>
      <section className="space-y-4">
        <p className="text-muted">
          Work projects live in the entries above; these are the ones where I
          also own the repo.
        </p>
        {projects.map((p) => (
          <p key={p.title}>
            <A href={p.link}>{p.title}</A>: {p.description}
          </p>
        ))}
      </section>

      {/* writing */}
      <h2 className="font-mono text-base font-semibold lowercase mt-14 mb-5">
        writing
      </h2>
      <section className="space-y-4">
        <p>
          <Link href="/blog">Blog</Link>: notes on backend, payments, AI, and
          things I broke in production.
        </p>
        <p>
          <A href={social.newsletter}>First Token</A>: my newsletter on AI and
          engineering, one useful idea at a time.
        </p>
        <p>
          <A href={social.medium}>Medium</A>: longer-form posts on Flutter,
          backend architecture, and things I broke in production.
        </p>
      </section>

      {/* testimonials */}
      <h2 className="font-mono text-base font-semibold lowercase mt-14 mb-5">
        nice things people said
      </h2>
      <section className="space-y-5">
        {testimonials.map((t) => (
          <blockquote key={t.author} className="border-l-2 border-rule pl-4">
            <p>&ldquo;{t.text}&rdquo;</p>
            <p className="font-mono text-xs text-muted mt-1">
              {t.author}, {t.role}
            </p>
          </blockquote>
        ))}
      </section>

      {/* games */}
      <h2
        id="games"
        className="font-mono text-base font-semibold lowercase mt-14 mb-5"
      >
        games
      </h2>
      <section className="space-y-5">
        <p className="text-muted">
          Games I have played or am currently playing.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {games.map((g) => (
            <figure key={g.title} className="group">
              <div className="relative aspect-[2/3] w-full border border-ink bg-rule/30 overflow-hidden">
                <Image
                  src={g.image}
                  alt={g.title}
                  fill
                  sizes="(max-width: 640px) 45vw, 150px"
                  className="object-cover"
                />
              </div>
              <figcaption className="font-mono text-xs mt-1.5 leading-snug">
                {g.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* footer */}
      <hr className="border-rule mt-14" />
      <footer className="font-mono text-xs text-muted mt-5 space-y-1">
        <p>{education}</p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <span>© 2026</span>
          <span>built with next.js, no tracking scripts</span>
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </footer>
    </div>
  );
}
