# tsvillain.com

Personal site: home page, blog and resume. Next.js 15 (App Router), TypeScript, Tailwind CSS v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Where things are

| Path | What |
| --- | --- |
| `src/data/content.ts` | All home and resume copy |
| `src/content/blog/*.md` | Blog posts, with `title`, `date` and `summary` frontmatter |
| `src/app/globals.css` | Colour, type and base styles |
| `src/app/home.css` | Layout and components |
| `src/app/motion.css`, `motion.tsx` | Animation. Both are optional extras: the page works without them |
| `public/me.html` | The link-in-bio page, served at `/me` |

## Add an app panel

1. Put a 16:10 screenshot and a square icon in `public/apps/`.
2. Add an entry to `apps` in `content.ts`.
3. Add `--color-<id>` and `--color-<id>-accent` in `globals.css`, and a `.tint-<id>` rule in `home.css`.

The dock, side rail and scroll length follow from the data.
