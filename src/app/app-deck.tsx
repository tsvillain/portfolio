import type { CSSProperties } from "react";
import Image from "next/image";
import { apps } from "../data/content";
import AppIcon from "./app-icon";

// One scroll step per wipe, plus a pause on the last app. motion.css sizes the
// deck from it and motion.tsx turns links into scroll positions with it.
const STEPS = apps.length - 0.6;

export default function AppDeck() {
  return (
    <div className="deck" style={{ "--steps": STEPS } as CSSProperties}>
      <div className="deck-pin">
        {apps.map((a, i) => (
          <article
            key={a.id}
            id={a.id}
            className={`panel tint-${a.id}`}
            style={{ "--i": i } as CSSProperties}
          >
            <div className="panel-copy">
              <AppIcon icon={a.icon} mark={a.mark} />
              <h3>{a.name}</h3>
              <p className="what">{a.what}</p>
              <a className="btn btn-panel" href={a.href}>
                Open {a.name}
              </a>
            </div>
            <div className="panel-shot">
              <Image
                src={a.shot}
                alt={`The ${a.name} home page`}
                width={1600}
                height={1000}
                sizes="(max-width: 767px) 100vw, 860px"
              />
              <p className="permission">
                <strong>Permissions</strong>
                {a.permission}
              </p>
            </div>
          </article>
        ))}
        <nav className="rail" aria-label="Jump to an app">
          {apps.map((a) => (
            <a key={a.id} href={`#${a.id}`} className={`tint-${a.id}`}>
              <AppIcon icon={a.icon} mark={a.mark} />
              <span className="sr-only">{a.name}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
