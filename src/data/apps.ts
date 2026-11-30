// One entry per app. Adding an app: add an entry here and a page at src/pages/<slug>.astro.
export type App = {
  slug: string;
  name: string;
  tagline: string;
  platform: string;
  status: string;
  repo: string;
  icon: string;
};

export const apps: App[] = [
  {
    slug: 'openmic',
    name: 'OpenMic',
    tagline: 'Push-to-talk dictation for macOS, powered by the ChatGPT account you already have.',
    platform: 'macOS 14+',
    status: 'pre-release',
    repo: 'https://github.com/oddvectors/openmic',
    icon: '/openmic/icon.png',
  },
];
