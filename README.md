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

1. Add an entry to `src/data/apps.ts` (name, slug, summary, icon).
2. Put its icon and favicon in `public/<slug>/`.
3. Add `src/pages/<slug>/index.astro`, `privacy.astro` and `delete-account.astro`,
   copying Rhythm's as a starting point.

List an app only once its pages are real.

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
