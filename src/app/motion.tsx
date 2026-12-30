"use client";

import { useEffect } from "react";

const RISERS =
  ".home h2, .aside, .also li, .about-foot > *, .timeline > li, .issues li, .opinions li, .writing, .storage li, .mail, .site-foot li";

const pinned = () =>
  CSS.supports("animation-timeline: view()") &&
  matchMedia(
    "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 640px)",
  ).matches;

// Everything here is an extra: without it the page is complete and still.
export default function Motion() {
  useEffect(() => {
    const off = new AbortController();
    const { signal } = off;
    const deck = document.querySelector<HTMLElement>(".deck");
    const panels = [...document.querySelectorAll<HTMLElement>(".panel")];
    // one step per wipe plus a pause on the last app; set in page.tsx
    const steps = Number(deck?.style.getPropertyValue("--steps")) || 1;

    // --- the pinned deck: every panel shares one spot, so links and keyboard
    // focus have to be turned into a scroll position
    const goTo = (i: number, behavior: ScrollBehavior) => {
      if (!deck) return;
      const top = deck.getBoundingClientRect().top + scrollY;
      const track = deck.offsetHeight - innerHeight;
      scrollTo({ top: top + (track * (i + 0.08)) / steps, behavior });
    };
    const indexOf = (hash: string) => panels.findIndex((p) => `#${p.id}` === hash);

    document.addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        const i = a ? indexOf(a.hash) : -1;
        if (i < 0 || !pinned() || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        history.pushState(null, "", a!.hash);
        goTo(i, "smooth");
      },
      { signal },
    );
    panels.forEach((p, i) =>
      p.addEventListener(
        "focusin",
        (e) => {
          if (pinned() && (e.target as Element).matches(":focus-visible")) goTo(i, "instant");
        },
        { signal },
      ),
    );
    const start = indexOf(location.hash);
    if (start >= 0 && pinned()) requestAnimationFrame(() => goTo(start, "instant"));

    const rail = [...document.querySelectorAll<HTMLAnchorElement>(".rail a")];
    const mark = () => {
      if (!deck) return;
      const done = -deck.getBoundingClientRect().top / (deck.offsetHeight - innerHeight);
      const now = Math.max(0, Math.min(rail.length - 1, Math.round(done * steps - 0.1)));
      rail.forEach((a, i) =>
        i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"),
      );
    };
    mark();
    addEventListener("scroll", mark, { passive: true, signal });

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => off.abort();

    // --- rise into view. Only what is still below the fold gets hidden.
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          seen.unobserve(target);
          target.classList.remove("wait");
          target.querySelectorAll<HTMLElement>(".stats dd").forEach(countUp);
        }
      },
      { rootMargin: "0px 0px -8%" },
    );
    document.documentElement.classList.add("js");
    document.querySelectorAll<HTMLElement>(RISERS).forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      const order = [...el.parentElement!.children].indexOf(el);
      el.style.setProperty("--order", String(el.matches("h2") ? 0 : order % 6));
      el.classList.add("rise", "wait");
      seen.observe(el);
    });

    // --- pointer: name letters lift, dock icons swell, portrait leans
    if (matchMedia("(hover: hover)").matches) {
      const near = (
        zone: string,
        items: string,
        radius: number,
        apply: (el: HTMLElement, pull: number, side: number) => void,
      ) => {
        const box = document.querySelector<HTMLElement>(zone);
        if (!box) return;
        const els = [...box.querySelectorAll<HTMLElement>(items)];
        let centers: number[] = [];
        box.addEventListener(
          "pointerenter",
          () => {
            // offsets, not rects: rects would include the transforms set below
            const left = box.getBoundingClientRect().left;
            centers = els.map((el) => {
              let x = el.offsetWidth / 2;
              for (let n: HTMLElement | null = el; n && n !== box; n = n.offsetParent as HTMLElement | null)
                x += n.offsetLeft;
              return left + x;
            });
          },
          { signal },
        );
        box.addEventListener(
          "pointermove",
          (e) =>
            els.forEach((el, i) => {
              const d = (centers[i] - e.clientX) / radius;
              const pull = Math.abs(d) < 1 ? (1 + Math.cos(Math.PI * d)) / 2 : 0;
              apply(el, pull, Math.max(-1, Math.min(1, d)));
            }),
          { signal },
        );
        box.addEventListener("pointerleave", () => els.forEach((el) => (el.style.transform = "")), {
          signal,
        });
      };
      near(".nameplate h1", ".letter", 260, (el, pull) => {
        el.style.transform = `translateY(${-0.09 * pull}em)`;
      });
      near(".dock", "li", 150, (el, pull, side) => {
        el.style.transform = `translateX(${side * 10}px) scale(${1 + 0.32 * pull})`;
      });

      const face = document.querySelector<HTMLElement>(".nameplate img");
      document.querySelector(".hero")?.addEventListener(
        "pointermove",
        (e) => {
          const { clientX, clientY } = e as PointerEvent;
          const x = clientX / innerWidth - 0.5;
          const y = clientY / innerHeight - 0.5;
          if (face) face.style.transform = `translate(${x * 26}px, ${y * 12}px) rotate(${x * 1.6}deg)`;
        },
        { signal },
      );
    }

    return () => {
      off.abort();
      seen.disconnect();
      document.querySelectorAll(".wait").forEach((el) => el.classList.remove("wait"));
    };
  }, []);

  return null;
}

// "600,000+" counts up to itself, keeping whatever surrounds the digits
function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const digits = text.match(/[\d,]+/)?.[0];
  if (!digits) return;
  const end = Number(digits.replaceAll(",", ""));
  const t0 = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / 1400);
    const value = Math.round(end * (1 - (1 - t) ** 4));
    el.textContent = t < 1 ? text.replace(digits, value.toLocaleString("en-US")) : text;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
