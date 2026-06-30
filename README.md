# Sakshi's Portfolio 🪶 (React + TypeScript + Vite)

A raw, conversational, doodle-ish personal site — built for recruiters *and* for
anyone who just wants to know the human. Editorial serif + handwritten margin notes
+ cream paper + one coral pop, with smooth Framer Motion choreography, a custom
cursor, a magnetic-button hero, and **Sakshi's AI bot**.

Inspired by the spirit of [d2yap.github.io](https://d2yap.github.io/), pushed further.

## Run it locally

```bash
cd portfolio
npm install      # once
npm run dev      # → http://localhost:5173 (or next free port)
```

## Tech

- **React 18 + TypeScript** — component structure, type safety
- **Vite** — instant dev server + tiny static build
- **Framer Motion** — scroll reveals, stagger, magnetic buttons, animated bot

## Where everything lives

| path                       | what                                              |
|----------------------------|---------------------------------------------------|
| `src/data.ts`              | **all editable content + links** (start here)     |
| `src/bot/brain.ts`         | the bot's keyword → reply pools                    |
| `src/index.css`            | the whole look — colors in `:root` at the top     |
| `src/components/*`         | one file per section + Cursor, Magnetic, Bot      |
| `_static-version/`         | the original plain HTML/CSS/JS version (backup)    |

## Make it yours (the `✎` spots)

Everything you'd change lives in **`src/data.ts`**:

1. **Links** — set `LINKS.github / linkedin / blog / resume` and the per-project `links`.
2. **Resume** — drop `resume.pdf` into `public/`, then set `LINKS.resume = "resume.pdf"`.
3. **Email** — already `Sakshipathak237@gmail.com`.
4. **Copy** — projects, timeline, hobbies, toolbox, writing are all data arrays.
5. **Color** — change `--coral` / `--paper` / `--mark` in `:root` (top of `src/index.css`).
6. **Bot replies** — add/edit nodes in `src/bot/brain.ts`.

## Deploy free on GitHub Pages

Vite outputs plain static files, so Pages hosts it for free.

**One-time `base` note:** for a *project* site served at
`https://<you>.github.io/<repo>/`, the build needs `base = "/<repo>/"`. That's wired
to an env var in `vite.config.ts`:

```bash
# build for a project repo named e.g. "sakshi-portfolio"
VITE_BASE=/sakshi-portfolio/ npm run build      # bash
# (PowerShell)  $env:VITE_BASE="/sakshi-portfolio/"; npm run build
```

Then either:

**Option A — gh-pages branch (quickest):**
```bash
npm run build          # or the VITE_BASE build above
npx gh-pages -d dist
# GitHub → Settings → Pages → Branch: gh-pages /(root)
```

**Option B — GitHub Actions:** add a workflow that runs `npm ci && npm run build`
and publishes `dist/` (GitHub's "Deploy static content to Pages" starter works).

> Tip: easiest long-term home is its own dedicated repo
> (`sakshi-portfolio`), since this folder is self-contained and unrelated to the
> rest of this repository. If you make it `<you>.github.io` (a *user* site),
> `base` stays `/` and you skip the `VITE_BASE` step entirely.

## The "Sakshi AI bot" 🤖

Floating face, bottom-right. 100% frontend, 100% canned — a joke that happens to be
true (she really does hate texting). It keyword-matches your message to a reply pool.

- Default placeholder: *"hey sakshi, how are you doing?"*
- Try: *"how are you"*, *"text me"*, *"tell me about your projects"*, *"are you hireable"*, *"hobbies"*.
- Edit `src/bot/brain.ts` → the `BRAIN` array (`{ keys, replies }`, first match wins),
  plus `GREETING`, `FALLBACKS`, `QUICK_REPLIES`.
