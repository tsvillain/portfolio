"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { play, type Sound } from "./sound";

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
    ],
    next: null,
  },
};

// a different answer each time she is petted
const replies = [
  "Peanut is still asleep.",
  "Peanut moved one ear. This is not a yes.",
  "Peanut has filed a bug against you.",
  "Permission denied. Try treats.",
];

// page sections in the same order as the menu, so the phone can follow along
const sections = ["about", "changelog", "apps", "issues", "opinions"];

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Phone() {
  const [selected, setSelected] = useState(0);
  const [job, setJob] = useState<keyof typeof jobs | null>(null);
  const [shown, setShown] = useState(0);
  const items = useRef<(HTMLAnchorElement | null)[]>([]);
  const [pets, setPets] = useState(0);
  const [sound, setSound] = useState(true);
  const phone = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLAnchorElement>(null);

  const lines: string[] = !job
    ? []
    : job === "peanut"
      ? [...jobs.peanut.lines, replies[(pets - 1) % replies.length]]
      : jobs[job].lines;
  const done = shown >= lines.length;

  useEffect(() => {
    if (localStorage.getItem("sound") === "off") setSound(false);

    const spy = new IntersectionObserver(
      (entries) => {
        const seen = entries.find((e) => e.isIntersecting);
        if (seen) setSelected(sections.indexOf(seen.target.id));
      },
      { rootMargin: "-35% 0px -60%" },
    );
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    }
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    if (!job || done) return;
    const t = setTimeout(() => {
      const last = shown + 1 === lines.length;
      setShown(shown + 1);
      if (job === "peanut") return;
      if (last && job === "install") {
        beep("done");
        buzz();
      } else if (job === "wipe" && shown === 1) {
        beep("error");
        buzz();
      } else beep("tick");
    }, 380);
    return () => clearTimeout(t);
  });

  function beep(s: Sound) {
    if (sound) play(s);
  }

  function buzz() {
    navigator.vibrate?.(60);
    if (calm()) return;
    phone.current?.animate(
      { translate: ["0", "-3px", "3px", "-3px", "3px", "0"] },
      { duration: 260 },
    );
  }

  function toggleSound() {
    localStorage.setItem("sound", sound ? "off" : "on");
    setSound(!sound);
    if (!sound) play("key");
  }

  function start(name: keyof typeof jobs) {
    if (name === "peanut") {
      setPets(pets + 1);
      beep("purr");
    }
    setShown(calm() ? 99 : 1);
    setJob(name);
  }

  function move(by: number) {
    beep("key");
    setSelected((s) => (s + by + menu.length) % menu.length);
  }

  return (
    <div className="phone" ref={phone}>
      <button
        type="button"
        className="peanut"
        aria-label="Peanut the cat, asleep. Try to stop Peanut."
        onClick={() => start("peanut")}
      >
        {/* same picture twice: one clipped to the body, one to the tail */}
        {["body", "tail"].map((part) => (
          <Image
            key={part}
            className={part}
            src="/peanut.webp"
            alt=""
            width={587}
            height={832}
            sizes="150px"
            priority
          />
        ))}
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
            {job === "install" && (
              <progress
                aria-label="Install progress"
                max={lines.length}
                value={Math.min(shown, lines.length)}
              />
            )}
            <div className="mt-4">
              {done && jobs[job].next && (
                <a ref={next} href={jobs[job].next.href} data-selected="true">
                  {jobs[job].next.label}
                </a>
              )}
              <button type="button" onClick={() => {
                  beep("key");
                  setJob(null);
                }}
              >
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
                    beep("key");
                    if (!("run" in m)) return;
                    e.preventDefault();
                    start(m.run);
                  }}
                >
                  {m.label}
                </a>
              ))}
            </nav>
            <button type="button" aria-pressed={sound} onClick={toggleSound}>
              Sound: {sound ? "on" : "off"}
            </button>
            <p className="mt-4">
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
