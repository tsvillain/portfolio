import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Marked } from "marked";
import { getAllPosts, getPost } from "../../../data/posts";
import Header from "../../header";
import Prose from "../prose";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

// mermaid code fences pass through as-is for the client to render; everything
// else is standard markdown. Content is the author's own, so no sanitizer.
const md = new Marked({
  renderer: {
    code({ text, lang }) {
      if (lang === "mermaid") return `<pre class="mermaid">${text}</pre>`;
      return false; // fall back to default renderer
    },
  },
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} — Tekeshwar Singh`,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const html = md.parse(post.content) as string;

  return (
    <>
    <Header />
    <main className="max-w-[68ch] mx-auto px-5 pt-10 pb-32">
      <p className="text-[15px] text-muted">
        <Link href="/blog">back to the blog</Link>
      </p>

      <h1 className="text-[clamp(2.25rem,6vw,3.5rem)] mt-8">
        {post.title}
      </h1>
      <p className="text-sm text-muted tabular-nums mt-2">
        {post.date}
      </p>

      <Prose html={html} />

      <hr className="border-rule mt-14" />
      <footer className="text-sm text-muted mt-5">
        <Link href="/blog">more posts</Link>
      </footer>
    </main>
    </>
  );
}
