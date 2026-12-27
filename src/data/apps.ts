// Every app Modus Labs is making. The home page lists these, in this order.
//
// Each app's own pages (home, privacy policy, account deletion) live in that
// app's repo and are served on its own moduslabs.co subdomain, such as
// rhythm.moduslabs.co. The home page links to them and copies nothing.
// Leave a link out until the page behind it is live, so the list has no dead
// links. The one-line summaries come from each app's own site or README.

export type AppStatus = 'available' | 'coming-soon' | 'in-development';

export interface AppEntry {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  /** Square icon in public/<slug>/. Without one, the card shows the first letter. */
  icon?: string;
  /** Optional larger artwork for the app's own section, such as an animated SVG. */
  art?: string;
  platforms: string;
  status: AppStatus;
  /** Short label shown on the card, e.g. "Coming soon to Google Play". */
  statusLabel: string;
  /** Colours from the app's own brand. `accent` tints its section;
   *  `ink` fills its buttons and must keep white text at 4.5:1 or more. */
  colors: { accent: string; ink: string };
  links?: {
    site?: string;
    privacy?: string;
    deleteAccount?: string;
    /** Google Play listing, once it is public. */
    googlePlay?: string;
  };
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
    status: 'coming-soon',
    statusLabel: 'Coming soon to Google Play',
    colors: { accent: '#E0577F', ink: '#B8355E' },
    links: {
      site: 'https://rhythm.moduslabs.co',
      privacy: 'https://rhythm.moduslabs.co/privacy',
      deleteAccount: 'https://rhythm.moduslabs.co/delete-account',
    },
    supabase: {
      url: 'https://ystftyadfwzalrnrydmi.supabase.co',
      publishableKey: 'sb_publishable_tc4fkvYldc0OHdcv6o-idw_DnpY6NvZ',
      deleteFunction: 'delete-account',
    },
  },
  {
    slug: 'chaidown',
    name: 'Chaidown',
    tagline: 'Phones down. First to pick up gets the chai.',
    summary:
      'A table game for chai, dinner and office lunch. Everyone flips their phone face down, and the first to pick it up is named on a card and gets the chai. Friends join from a QR code in their browser, with nothing to install.',
    icon: '/chaidown/icon.png',
    art: '/chaidown/animated.svg',
    platforms: 'Android, and any phone browser to join',
    status: 'coming-soon',
    statusLabel: 'Coming soon to Google Play',
    colors: { accent: '#6B5CF0', ink: '#4A3AD4' },
    links: {
      site: 'https://chaidown.moduslabs.co',
      privacy: 'https://chaidown.moduslabs.co/privacy',
      deleteAccount: 'https://chaidown.moduslabs.co/delete-account',
    },
  },
  {
    slug: 'cube',
    name: 'Cube',
    tagline: 'See your room furnished in 3D before you buy',
    summary:
      'Photograph your room or type its size. Cube puts real furniture from local shops into it at true size, in 3D. Walk through it, then order everything in one cart.',
    icon: '/cube/icon.png',
    platforms: 'Android and iPhone',
    status: 'in-development',
    statusLabel: 'In development',
    colors: { accent: '#5E9A6B', ink: '#3E6B4A' },
    links: { site: 'https://cube.moduslabs.co' },
  },
  {
    slug: 'ritualarm',
    name: 'Ritualarm',
    tagline: 'A morning routine alarm',
    summary:
      'It rings until you do one small thing that gets you out of bed (scan a sticker, walk 30 steps, find daylight), then the rest of your morning waits quietly in a checklist. No account and no server: everything stays on your phone.',
    icon: '/ritualarm/icon.png',
    platforms: 'Android',
    status: 'in-development',
    statusLabel: 'In development',
    colors: { accent: '#F2A03D', ink: '#9A5300' },
  },
  {
    slug: 'cradlesong',
    name: 'Cradlesong',
    tagline: 'Lullabies in your own voice',
    summary:
      'A sleep helper for parents. When the phone hears a baby crying, it plays a lullaby recorded in a parent’s own voice, and in the morning it writes a short note about the night for the other parent. It is not a baby monitor.',
    icon: '/cradlesong/icon.png',
    platforms: 'Android and iPhone',
    status: 'in-development',
    statusLabel: 'In development',
    colors: { accent: '#A99BE0', ink: '#5B4BB5' },
  },
  {
    slug: 'scrapid',
    name: 'Scrapid',
    tagline: 'Scrap rates and bidding for phone board dealers',
    summary:
      'Daily scrap rates, an IC checker, a lot calculator and a bidding market for Pakistan’s dead-phone and board dealers.',
    icon: '/scrapid/icon.png',
    platforms: 'Android',
    status: 'in-development',
    statusLabel: 'In development',
    colors: { accent: '#D4A93C', ink: '#7E601F' },
    links: { site: 'https://scrapid.moduslabs.co' },
  },
  {
    slug: 'nagira',
    name: 'Nagira',
    tagline: 'Software for jewellers and goldsmiths',
    summary:
      'Nagira runs a jeweller’s counter and keeps its books in gold as well as rupees: bills in tola and grams, old gold, karigar gold and udhaar, in Urdu or English, with or without internet.',
    icon: '/nagira/icon.png',
    platforms: 'Windows, Android tablets and phones',
    status: 'in-development',
    statusLabel: 'In development',
    colors: { accent: '#B88A1E', ink: '#7A1F2B' },
    links: { site: 'https://nagira.moduslabs.co' },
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
