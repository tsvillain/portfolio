import type { Metadata } from "next";
import Link from "next/link";
import Header from "../header";
import { getAllPosts } from "../../data/posts";

export const metadata: Metadata = {
  title: "Blog — Tekeshwar Singh",
  description: "Notes on backend, payments, AI, and things I broke in production.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const byNewest = getAllPosts();

  return (
    <>
    <Header />
    <main className="max-w-[68ch] mx-auto px-5 pt-10 pb-32">
      <h1 className="text-6xl mb-12">
        Blog
      </h1>

      <section className="space-y-10">
        {byNewest.map((p) => (
          <article key={p.slug}>
            <p className="text-sm text-muted tabular-nums">
              {p.date}
            </p>
            <h2 className="mt-1 text-2xl leading-snug">
              <Link href={`/blog/${p.slug}`}>{p.title}</Link>
            </h2>
            <p className="mt-1 text-muted">{p.summary}</p>
          </article>
        ))}
      </section>
    </main>
    </>
  );
}
