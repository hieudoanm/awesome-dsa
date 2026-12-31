'use client';

import { GameItem, GamesTemplate } from '@/components/templates/GamesTemplate';
import { ENGINEERING_TOPICS } from '@/games/stem/engineering/data';
import { PiCaretDown, PiCaretUp, PiListNumbers } from 'react-icons/pi';

const GROUP_ICONS = {
  Sorting: PiCaretUp,
  Searching: PiCaretDown,
  'Storage and indexing': PiListNumbers,
} as const;

const GROUP_TEST_PREFIX: Record<keyof typeof GROUP_ICONS, string> = {
  Sorting: 'sorting',
  Searching: 'searching',
  'Storage and indexing': 'storage',
};

const ITEMS: GameItem[] = ENGINEERING_TOPICS.map(
  ({ category, label, description, href, group }) => ({
    testId: `engineering-${GROUP_TEST_PREFIX[group]}-${category}`,
    name: label,
    description,
    icon: GROUP_ICONS[group],
    href,
    group,
  })
);

const Page = () => (
  <GamesTemplate
    title="Engineering"
    subtitle="Data structures and the algorithms that operate on them, each with a theory page and a hands-on visualiser."
    items={ITEMS}
    searchable
  />
);

export default Page;
