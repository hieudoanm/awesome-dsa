import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('awesome-dsa-theme');if(!t){t='awesome-dsa-light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/awesome-dsa';
const BASE = process.env.NODE_ENV === 'production' ? '/awesome-dsa' : '';
const LOGO =
  process.env.NODE_ENV === 'production' ? '/awesome-dsa/logo.svg' : '/logo.svg';

const SITE_URL = 'https://hieudoanm.github.io/awesome-dsa';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Awesome DSA — structured DSA directory',
    template: '%s — Awesome DSA',
  },
  description:
    'A structured, machine-readable directory of data-structures and algorithms references — encyclopedia entries, courses, textbooks and interactive visualisations — paired with interactive theory notes and visualisers.',
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
    apple: `${BASE}/apple-touch-icon.png`,
  },
  manifest: `${BASE}/manifest.json`,
  keywords: [
    'data structures',
    'algorithms',
    'sorting',
    'searching',
    'computer science',
    'awesome list',
    'directory',
  ],
  authors: [{ name: 'hieudoan', url: GITHUB }],
  category: 'education',
  openGraph: {
    title: 'Awesome DSA — structured DSA directory',
    description:
      'Sorting, searching, data structures and complexity — structured, searchable and machine-readable.',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Awesome DSA',
      url: `${SITE_URL}/`,
      description:
        'A structured, machine-readable directory of data-structures and algorithms references and interactive learning materials.',
    },
    {
      '@type': 'Dataset',
      name: 'Awesome DSA Resource Database',
      url: `${SITE_URL}/data/resources.json`,
      description:
        'Structured DSA resource records with stable identifiers, taxonomy, verification metadata and reference metadata.',
      license: 'https://creativecommons.org/publicdomain/zero/1.0/',
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'text/csv',
          contentUrl: `${SITE_URL}/data/resources.csv`,
        },
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${SITE_URL}/data/resources.json`,
        },
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: '#10182b',
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <html
      lang="en"
      data-theme="awesome-dsa-light"
      suppressHydrationWarning
      className={`h-full scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <ServiceWorkerRegister />
        <Navbar
          name="Awesome DSA"
          logoSrc={LOGO}
          links={[
            { label: 'Roadmap', href: '/roadmap' },
            { label: 'Collections', href: '/collections' },
            { label: 'Games', href: '/games/engineering' },
          ]}
          githubUrl={GITHUB}
        />
        {children}
        <Footer
          name="Awesome DSA"
          tagline="Structured DSA directory · CC0"
          githubUrl={GITHUB}
        />
      </body>
    </html>
  );
};

export default RootLayout;
