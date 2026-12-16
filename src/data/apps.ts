// Every app Modus Labs publishes. The home page lists these, in this order.
// To add an app: add an entry here and a folder src/pages/<slug>/ with its
// index, privacy and delete-account pages. List an app only when its pages
// are real.

export interface AppEntry {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  icon: string;
  platforms: string;
  /** Rhythm's own backend, used by its account deletion page. Public values only. */
  supabase?: { url: string; publishableKey: string; deleteFunction: string };
}

export const apps: AppEntry[] = [
  {
    slug: 'rhythm',
    name: 'Rhythm',
    tagline: 'Plan your days around your cycle',
    summary: 'Track your period, symptoms, mood and energy, and plan a week that fits them.',
    icon: '/rhythm/icon.png',
    platforms: 'Android',
    supabase: {
      url: 'https://ystftyadfwzalrnrydmi.supabase.co',
      publishableKey: 'sb_publishable_tc4fkvYldc0OHdcv6o-idw_DnpY6NvZ',
      deleteFunction: 'delete-account',
    },
  },
];

export const studio = {
  name: 'Modus Labs',
  tagline: 'Simple apps for everyday life and work',
  email: 'hello@moduslabs.co',
};

export function appBySlug(slug: string): AppEntry {
  const app = apps.find((a) => a.slug === slug);
  if (!app) throw new Error(`Unknown app: ${slug}`);
  return app;
}
