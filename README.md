# moduslabs.co

The Modus Labs website: the studio home page, which lists every app. Built with
[Astro](https://astro.build) as a plain static site, hosted on Vercel.

Each app has its own website in its own repo, on its own subdomain:

| App | Site | Repo |
|---|---|---|
| Rhythm | https://rhythm.moduslabs.co | its own repo |

Old addresses under `/rhythm` forward to https://rhythm.moduslabs.co (see `vercel.json`).

## Adding an app

1. Give the app its own site (home, `/privacy`, `/delete-account`) on its subdomain.
2. Add an entry to `src/data/apps.ts` with that site's address, and its icon in `public/<slug>/`.

List an app only once its site is live.

## Local work

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## Hosting

Vercel, from this repo's `main` branch. Vercel detects Astro by itself; the
redirects and headers are in `vercel.json`. (`netlify.toml` is kept so the old
Netlify site forwards the same way, if it is still running.)
