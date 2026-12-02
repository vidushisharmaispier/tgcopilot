import type { LucideIcon } from 'lucide-react';
import { Cloud, Layers, Link2, Repeat, ChartColumn } from 'lucide-react';

/**
 * The TG Copilot Chrome extension — single source of truth for features shown across the site.
 * Only list features that are implemented in the extension.
 */
export const extension = {
  name: 'TG Copilot Chrome Extension',
  /** Every "Get Free Extension" button points here: the download section with install steps. */
  ctaHref: '/chrome-extension#download',
  ctaLabel: 'Get Free Extension',
  fileName: 'tgcopilot-extension.zip',
};

export interface ExtensionFeature { icon: LucideIcon; title: string; text: string; benefit: string }

export const extensionFeatures: ExtensionFeature[] = [
  {
    icon: Layers,
    title: 'Add channels in bulk',
    text: 'Add a whole list of Telegram channels in one go instead of entering them one by one.',
    benefit: 'Build large channel lists in minutes',
  },
  {
    icon: Link2,
    title: 'Automatic channel URL fetching',
    text: 'The extension picks up each channel’s Telegram link automatically, so you never copy URLs by hand.',
    benefit: 'No manual copying, no broken links',
  },
  {
    icon: Repeat,
    title: 'Similar-channel expansion',
    text: 'Runs “add similar channels” again and again on your list to discover more relevant channels for you.',
    benefit: 'Reach further into your niche',
  },
  {
    icon: Cloud,
    title: 'Automatic cloud saving',
    text: 'Your channel data is saved to the cloud automatically while you work, so nothing gets lost.',
    benefit: 'Pick up where you left off',
  },
  {
    icon: ChartColumn,
    title: 'Views reporting',
    text: 'See views reports in one place to understand which channels and placements perform.',
    benefit: 'Decide with data, not guesses',
  },
];

export const extensionSteps = [
  { title: 'Download the extension', text: 'Get the free extension file from this website.' },
  { title: 'Add it to Chrome', text: 'Unzip it, open chrome://extensions, turn on Developer mode and click “Load unpacked”.' },
  { title: 'Add your channels', text: 'Add channels in bulk and expand your list with similar channels automatically.' },
  { title: 'Track your views', text: 'Your data saves automatically and views reports show what performs.' },
];

export const extensionBenefits = [
  'Free to use',
  'Saves hours of repetitive work',
  'Built by Telegram advertising specialists',
  'Expert help available when you need it',
];
