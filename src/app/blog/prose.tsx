"use client";

import { useEffect, useRef } from "react";

// ponytail: mermaid is heavy, so import it lazily and only when the post
// actually contains a diagram. Static posts pay nothing.
export default function Prose({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const nodes = el?.querySelectorAll<HTMLElement>(".mermaid");
    if (!nodes || nodes.length === 0) return;

    // Resolve the tokens on the figure itself: it is pinned to the light scheme
    // (mermaid bakes colours in, so it could not follow the theme toggle), and
    // mermaid needs plain rgb(), not light-dark().
    const probe = nodes[0].appendChild(document.createElement("i"));
    const tok = (n: string) => {
      probe.style.color = `var(${n})`;
      return getComputedStyle(probe).color;
    };
    const paper = tok("--color-paper");
    const ink = tok("--color-ink");
    const muted = tok("--color-muted");
    probe.remove();
    // mermaid sizes node boxes by measuring text, so it needs a real family
    // name, not a var()
    const mono = "Menlo, Consolas, monospace";

    let cancelled = false;
    Promise.all([import("mermaid"), document.fonts.ready]).then(([{ default: mermaid }]) => {
      if (cancelled) return;
      mermaid.initialize({
        startOnLoad: false,
        theme: "base",
        fontFamily: mono,
        themeVariables: {
          background: paper,
          primaryColor: paper,
          primaryBorderColor: ink,
          primaryTextColor: ink,
          secondaryColor: paper,
          tertiaryColor: paper,
          lineColor: ink,
          textColor: ink,
          // sequence diagram
          actorBkg: paper,
          actorBorder: ink,
          actorTextColor: ink,
          signalColor: ink,
          signalTextColor: ink,
          labelBoxBkgColor: paper,
          labelBoxBorderColor: ink,
          labelTextColor: ink,
          noteBkgColor: paper,
          noteBorderColor: muted,
          noteTextColor: ink,
        },
        flowchart: { curve: "linear" },
      });
      mermaid.run({ nodes });
    });
    return () => {
      cancelled = true;
    };
  }, [html]);

  return (
    <div
      ref={ref}
      className="prose-eink mt-10"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
