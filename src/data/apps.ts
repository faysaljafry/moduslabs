// Every app Modus Labs publishes. The home page lists these, in this order.
// Each app has its own website (home, privacy policy, account deletion) in its
// own repo, on its own subdomain. List an app only once its site is live.

export interface AppEntry {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  icon: string;
  platforms: string;
  /** The app's own website, with /privacy and /delete-account pages. */
  url: string;
}

export const apps: AppEntry[] = [
  {
    slug: 'rhythm',
    name: 'Rhythm',
    tagline: 'Plan your days around your cycle',
    summary: 'Track your period, symptoms, mood and energy, and plan a week that fits them.',
    icon: '/rhythm/icon.png',
    platforms: 'Android',
    url: 'https://rhythm.moduslabs.co',
  },
];

export const studio = {
  name: 'Modus Labs',
  tagline: 'Simple apps for everyday life and work',
  email: 'hello@moduslabs.co',
};
