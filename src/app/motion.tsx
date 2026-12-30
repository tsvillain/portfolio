"use client";

import { useEffect } from "react";

const RISERS =
  ".home h2, .aside, .also li, .about-foot > *, .timeline > li, .issues li, .opinions li, .writing, .storage li, .mail, .site-foot li";

// must match the query around the pinned deck in motion.css
const PINNED =
  "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 640px)";

const deckIsPinned = () =>
  CSS.supports("animation-timeline: view()") && matchMedia(PINNED).matches;

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

// Everything here is an extra: without it the page is complete and still.
export default function Motion() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    driveDeck(signal);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      riseIntoView(signal);
      if (matchMedia("(hover: hover)").matches) followPointer(signal);
    }
    return () => controller.abort();
  }, []);

  return null;
}

// While pinned, every panel sits in the same spot. Links, keyboard focus and
// the rail have to be translated to and from a scroll position.
function driveDeck(signal: AbortSignal) {
  const deck = document.querySelector<HTMLElement>(".deck");
  if (!deck) return;
  const panels = [...deck.querySelectorAll<HTMLElement>(".panel")];
  const rail = [...deck.querySelectorAll<HTMLAnchorElement>(".rail a")];
  const steps = Number(deck.style.getPropertyValue("--steps"));
  const settled = 0.08; // how far past its wipe a panel has fully arrived

  const track = () => deck.offsetHeight - innerHeight;
  const indexOf = (hash: string) =>
    panels.findIndex((p) => `#${p.id}` === hash);
  const goTo = (i: number, behavior: ScrollBehavior) => {
    const top = deck.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (track() * (i + settled)) / steps, behavior });
  };

  document.addEventListener(
    "click",
    (e) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      const i = link ? indexOf(link.hash) : -1;
      if (!link || i < 0 || !deckIsPinned()) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      history.pushState(null, "", link.hash);
      goTo(i, "smooth");
    },
    { signal },
  );

  panels.forEach((panel, i) =>
    panel.addEventListener(
      "focusin",
      (e) => {
        const byKeyboard = (e.target as Element).matches(":focus-visible");
        if (byKeyboard && deckIsPinned()) goTo(i, "instant");
      },
      { signal },
    ),
  );

  const markRail = () => {
    const step = (-deck.getBoundingClientRect().top / track()) * steps;
    const current = clamp(Math.round(step - 0.1), 0, rail.length - 1);
    rail.forEach((a, i) =>
      i === current
        ? a.setAttribute("aria-current", "true")
        : a.removeAttribute("aria-current"),
    );
  };
  markRail();
  addEventListener("scroll", markRail, { passive: true, signal });

  const linked = indexOf(location.hash);
  if (linked >= 0 && deckIsPinned())
    requestAnimationFrame(() => goTo(linked, "instant"));
}

// Hides only what is still below the fold, then lets it rise as it arrives.
function riseIntoView(signal: AbortSignal) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.remove("wait");
        target.querySelectorAll<HTMLElement>(".stats dd").forEach(countUp);
      }
    },
    { rootMargin: "0px 0px -8%" },
  );

  document.documentElement.classList.add("js");
  for (const el of document.querySelectorAll<HTMLElement>(RISERS)) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    const order = el.matches("h2")
      ? 0
      : [...el.parentElement!.children].indexOf(el) % 6;
    el.style.setProperty("--order", String(order));
    el.classList.add("rise", "wait");
    observer.observe(el);
  }

  signal.addEventListener("abort", () => {
    observer.disconnect();
    document
      .querySelectorAll(".wait")
      .forEach((el) => el.classList.remove("wait"));
  });
}

// "600,000+" counts up to itself, keeping whatever surrounds the digits.
function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const digits = text.match(/[\d,]+/)?.[0];
  if (!digits) return;
  const end = Number(digits.replaceAll(",", ""));
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 1400);
    const value = Math.round(end * (1 - (1 - t) ** 4));
    el.textContent =
      t < 1 ? text.replace(digits, value.toLocaleString("en-US")) : text;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Name letters lift, dock icons swell, the portrait leans.
function followPointer(signal: AbortSignal) {
  swell(
    ".nameplate h1",
    ".letter",
    260,
    signal,
    (pull) => `translateY(${-0.09 * pull}em)`,
  );
  swell(
    ".dock",
    "li",
    150,
    signal,
    (pull, side) => `translateX(${side * 10}px) scale(${1 + 0.32 * pull})`,
  );

  const portrait = document.querySelector<HTMLElement>(".nameplate img");
  document.querySelector<HTMLElement>(".hero")?.addEventListener(
    "pointermove",
    (e) => {
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      if (portrait)
        portrait.style.transform = `translate(${x * 26}px, ${y * 12}px) rotate(${x * 1.6}deg)`;
    },
    { signal },
  );
}

// Transforms each item by its horizontal distance to the pointer. `pull` is 1
// under the pointer and 0 at `radius`; `side` runs from -1 (left) to 1 (right).
function swell(
  zone: string,
  itemSelector: string,
  radius: number,
  signal: AbortSignal,
  transform: (pull: number, side: number) => string,
) {
  const box = document.querySelector<HTMLElement>(zone);
  if (!box) return;
  const items = [...box.querySelectorAll<HTMLElement>(itemSelector)];
  let centers: number[] = [];

  const measure = () => {
    const left = box.getBoundingClientRect().left;
    centers = items.map((el) => left + centerWithin(el, box));
  };
  const move = (e: PointerEvent) => {
    if (!centers.length) measure(); // the pointer was already here on load
    items.forEach((el, i) => {
      const side = clamp((centers[i] - e.clientX) / radius, -1, 1);
      const pull = (1 + Math.cos(Math.PI * side)) / 2;
      el.style.transform = transform(pull, side);
    });
  };
  const reset = () => items.forEach((el) => (el.style.transform = ""));

  box.addEventListener("pointerenter", measure, { signal });
  box.addEventListener("pointermove", move, { signal });
  box.addEventListener("pointerleave", reset, { signal });
}

// From offsets, not rects: rects would include the transforms swell() sets.
function centerWithin(el: HTMLElement, box: HTMLElement) {
  let x = el.offsetWidth / 2;
  let node: Element | null = el;
  while (node instanceof HTMLElement && node !== box) {
    x += node.offsetLeft;
    node = node.offsetParent;
  }
  return x;
}
