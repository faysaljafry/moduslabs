# moduslabs.co

The Modus Labs website: the studio home page and a set of pages for each app
(home, privacy policy, account deletion). Built with [Astro](https://astro.build)
as a plain static site, hosted on Netlify.

## Pages

| URL | File |
|---|---|
| `/` | `src/pages/index.astro` (lists every app in `src/data/apps.ts`) |
| `/rhythm` | `src/pages/rhythm/index.astro` |
| `/rhythm/privacy` | `src/pages/rhythm/privacy.astro` (text in `src/content/rhythm/privacy.html`) |
| `/rhythm/delete-account` | `src/pages/rhythm/delete-account.astro` |

## Adding an app

Each app's own pages (home, privacy policy, account deletion) live in that
app's repo and are served on its own subdomain, such as `rhythm.moduslabs.co`.
This site only lists the apps and links to those pages.

1. Add an entry to `src/data/apps.ts`: name, tagline, a one-line summary taken
   from the app's own site or README, platforms, status and its links.
2. Put a square icon in `public/<slug>/icon.png` (192 px is plenty). Without
   one, the card shows the app's first letter.
3. Add a link only once the page behind it is live, so the list has no dead
   links. When an app goes live on Google Play, set `status: 'available'` and
   add `links.googlePlay`.

The `/rhythm` pages on this site are the first Rhythm pages. Rhythm's own site
at `rhythm.moduslabs.co` has replaced them; they stay here so older links keep
working.

## Rhythm account deletion

`/rhythm/delete-account` signs the person in with a 6-digit email code
(Supabase `signInWithOtp` with `shouldCreateUser: false`, so it never creates
accounts), then calls the `delete-account` Edge Function in Rhythm's Supabase
project with their own access token. The page holds only the public
publishable key, and keeps the session in memory only.

The function's source is in `supabase/rhythm/functions/delete-account/index.ts`.
It removes the profile photo, clears the rows whose foreign keys don't cascade
(`daily_insights`, cards written for the user as a partner, links where they are
the partner), then deletes the auth user, which cascades to every other table.
It is deployed to project `ystftyadfwzalrnrydmi` with JWT verification on.
Redeploy it from the Rhythm repo or the Supabase dashboard if it changes.

## Local work

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## Hosting

Netlify, free plan (commercial use allowed). Build command `npm run build`,
publish directory `dist`; both are in `netlify.toml`.

Cloudflare Workers Builds is also connected to this repo. `wrangler.jsonc`
tells it to publish `dist` as static files, and `public/_headers` repeats the
security headers from `netlify.toml` for it.
