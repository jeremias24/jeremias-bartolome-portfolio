# jeremias-bartolome-portfolio

Personal portfolio of Jeremias Bartolome. Built on the Sphnix Fluix front-end
template's design system: React 19, TypeScript (strict), Vite 8, Tailwind CSS v4,
Base UI and Phosphor icons, with light and dark themes.

## Animation

Built with [Motion](https://motion.dev) (`motion/react`), loaded through
`LazyMotion` with the feature bundle code-split (`src/motion/`), and
`MotionConfig reducedMotion="user"` so OS reduced-motion settings are respected.

| Where | What | Technique |
|---|---|---|
| Projects | Card morphs into a detail dialog | Shared `layoutId` + Base UI Dialog via `render`, `keepMounted`, `AnimatePresence` |
| Skills | Filter pill slides; chips reflow | `LayoutGroup`, `layout`, `AnimatePresence mode="popLayout"` |
| Header | Active-section highlight glides | `layoutId` |
| Hero | Word stagger, count-up, 3D tilt + glare | Variants, `animate()` on a ref, springs + `useMotionTemplate` |
| Experience | Timeline draws on scroll | `useScroll` + `useSpring` |
| Back to top | Scroll-progress ring | SVG `pathLength` bound to `scrollYProgress` |

Pointer- and scroll-driven effects use motion values, so they never re-render React.

## Updating the content

Everything the site says lives in [`src/data/profile.ts`](src/data/profile.ts):
profile, about text, skill groups, work experience, projects and social links.
Edit that file; the sections render whatever is there.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # type-check + lint + format check
npm run build      # static site in dist/
```

Without Node installed locally (for example in WSL), use the same image as the template:

```bash
docker run --rm -it -u $(id -u):$(id -g) -v "$PWD":/app -w /app -p 3000:3000 \
  node:22-alpine sh -c "npm install && npm run dev"
```

`dist/` is a plain static site served from the domain root. For a GitHub Pages
project URL, set `base: '/jeremias-bartolome-portfolio/'` in `vite.config.ts`.
