export interface NavItem {
  label: string;
  href: string;
}

const launchDate = '2026-10-08T17:00:00Z';
const countdownOrigin = '2026-03-30T17:00:00Z';

export const site = {
  name: 'Umbra',
  legalName: 'Umbra Eclipse Window Preview',
  url: 'https://umbra.example',
  email: 'window@umbra.example',
  description:
    'Umbra is an Astro coming-soon page built around a calm eclipse window, an orbital countdown, and a release surface that stays useful without pretending the full product already exists.',
  socialImage: '/og-umbra.svg',
  launchDate,
  countdownOrigin,
  launchDisplay: '8 October 2026, 17:00 UTC',
  timezoneLabel: 'UTC',
  loopParam: 'loop',
  heroEyebrow: 'Eclipse window',
  heroTitle: 'A quieter launch page, timed with precision.',
  heroCopy:
    'Umbra trades noisy pre-launch filler for a measured orbital scene, a truthful countdown, and a compact status surface that still feels premium before the product goes live.',
  heroNote:
    'Production stops at zero. For local QA and motion review, append ?loop=1 to keep the original interval rolling forward.',
  primaryCta: {
    label: 'Request launch note',
    href: 'mailto:window@umbra.example?subject=Umbra%20launch%20note'
  },
  secondaryCta: {
    label: 'Read protocol',
    href: '#protocol'
  },
  nav: [
    { label: 'Window', href: '#window' },
    { label: 'Protocol', href: '#protocol' }
  ] satisfies NavItem[],
  orbitMetrics: [
    { key: 'days', label: 'Days' },
    { key: 'hours', label: 'Hours' },
    { key: 'minutes', label: 'Minutes' },
    { key: 'seconds', label: 'Seconds' }
  ] as const,
  protocol: [
    'Static Astro build with zero fake product sections',
    'Machine-readable launch feed at /launch-status.json',
    'Countdown freezes at zero unless local loop preview is enabled'
  ],
  footerItems: [
    { label: 'Launch date', value: '08 Oct 2026' },
    { label: 'Timezone', value: 'UTC' },
    { label: 'Feed', value: '/launch-status.json' }
  ]
} as const;

export const countdownDurationMs =
  new Date(site.launchDate).getTime() - new Date(site.countdownOrigin).getTime();

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}
