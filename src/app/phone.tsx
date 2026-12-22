"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const menu = [
  { label: "Install Tam", href: "#about", run: "install" },
  { label: "Read changelog", href: "#changelog" },
  { label: "List installed apps", href: "#apps" },
  { label: "Show known issues", href: "#issues" },
  { label: "Wipe opinions", href: "#opinions", run: "wipe" },
  { label: "Reboot to resume", href: "/resume" },
] as const;

const jobs = {
  install: {
    lines: [
      "Opening tam-5.0-ladoo.zip",
      "Verifying signature: signs as Tam",
      "Removing old YouTube channel",
      "Flashing Flutter",
      "Flashing payments",
      "Flashing AI",
      "Flashing tractors",
      "Peanut is asleep on /system. Working around her.",
      "Done. No warranty.",
    ],
    next: { label: "Read changelog", href: "#changelog" },
  },
  wipe: {
    lines: [
      "Wiping /opinions",
      "Error: /opinions is read-only",
      "Nothing was wiped.",
    ],
    next: { label: "Read opinions", href: "#opinions" },
  },
  peanut: {
    lines: [
      "Stopping peanut",
      "Error: peanut is a system process",
      "Peanut is still asleep.",
    ],
    next: null,
  },
};

export default function Phone() {
  const [selected, setSelected] = useState(0);
  const [job, setJob] = useState<keyof typeof jobs | null>(null);
  const [shown, setShown] = useState(0);
  const items = useRef<(HTMLAnchorElement | null)[]>([]);
  const next = useRef<HTMLAnchorElement>(null);

  const lines = job ? jobs[job].lines : [];
  const done = shown >= lines.length;

  useEffect(() => {
    if (!job || done) return;
    const t = setTimeout(() => setShown((n) => n + 1), 380);
    return () => clearTimeout(t);
  }, [job, shown, done]);

  function start(name: keyof typeof jobs) {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setShown(still ? jobs[name].lines.length : 1);
    setJob(name);
  }

  const move = (by: number) =>
    setSelected((s) => (s + by + menu.length) % menu.length);

  return (
    <div className="phone">
      <button
        type="button"
        className="peanut"
        aria-label="Peanut the cat, asleep. Try to stop Peanut."
        onClick={() => start("peanut")}
      >
        <Image
          src="/peanut.webp"
          alt=""
          width={587}
          height={832}
          sizes="150px"
          priority
        />
      </button>

      <div className="screen">
        <p>Tam recovery 5.0</p>
        {job ? (
          <>
            <ol role="log" aria-label="Recovery log" className="mt-4 space-y-1">
              {lines.slice(0, shown).map((l) => (
                <li key={l}>
                  <p>{l}</p>
                </li>
              ))}
            </ol>
            <div className="mt-4">
              {done && jobs[job].next && (
                <a ref={next} href={jobs[job].next.href} data-selected="true">
                  {jobs[job].next.label}
                </a>
              )}
              <button type="button" onClick={() => setJob(null)}>
                Back to menu
              </button>
            </div>
          </>
        ) : (
          <>
            <nav aria-label="Recovery menu" className="mt-4">
              {menu.map((m, i) => (
                <a
                  key={m.label}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  href={m.href}
                  data-selected={i === selected}
                  onFocus={() => setSelected(i)}
                  onMouseEnter={() => setSelected(i)}
                  onClick={(e) => {
                    if (!("run" in m)) return;
                    e.preventDefault();
                    start(m.run);
                  }}
                >
                  {m.label}
                </a>
              ))}
            </nav>
            <p className="mt-5">
              Volume keys move. Power selects. Tapping works too.
            </p>
          </>
        )}
      </div>

      <button
        type="button"
        className="key top-[5.5rem] h-12"
        aria-label="Volume up: previous menu item"
        onClick={() => move(-1)}
      />
      <button
        type="button"
        className="key top-[8.6rem] h-12"
        aria-label="Volume down: next menu item"
        onClick={() => move(1)}
      />
      <button
        type="button"
        className="key top-[13.5rem] h-11"
        aria-label="Power: select"
        onClick={() => {
          if (!job) items.current[selected]?.click();
          else if (next.current) next.current.click();
          else setJob(null);
        }}
      />
    </div>
  );
}
