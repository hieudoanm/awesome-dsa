import type { Metadata } from 'next';
import type { FC } from 'react';
import { Roadmap } from '@/components/roadmap/Roadmap';

export const metadata: Metadata = {
  title: 'Roadmap',
  description:
    'An interactive, dependency-ordered roadmap for learning data structures and algorithms — from complexity analysis to suffix arrays, with progress tracking.',
  alternates: { canonical: '/roadmap' },
};

const RoadmapPage: FC = () => (
  <main className="mx-auto w-full max-w-6xl px-5 py-12">
    <header className="mb-8">
      <h1 className="text-base-content text-3xl font-bold tracking-tight">
        The DSA Roadmap
      </h1>
      <p className="text-base-content/60 mt-3 max-w-2xl text-lg">
        Data structures and algorithms, ordered by dependency. Work left to
        right — every node links to theory, an interactive visualiser, or
        further reading. Click a node to track your progress; it stays in your
        browser.
      </p>
    </header>

    <Roadmap />
  </main>
);

RoadmapPage.displayName = 'RoadmapPage';

export default RoadmapPage;
