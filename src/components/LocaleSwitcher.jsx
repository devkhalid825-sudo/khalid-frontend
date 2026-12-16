'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CLUSTER_ROUTES } from '@/seo/hreflang';

const REGIONS = [
  { label: 'Global', lang: 'x-default', home: '/' },
  { label: 'US', lang: 'en-US', home: '/us' },
  { label: 'UK', lang: 'en-GB', home: '/uk' },
  { label: 'AU', lang: 'en-AU', home: '/au' },
];

// Links to the same page in another region when a hreflang cluster has one,
// otherwise to that region's home page.
export default function LocaleSwitcher({ className = '' }) {
  const pathname = usePathname() || '/';
  const cluster = Object.values(CLUSTER_ROUTES).find((routes) => Object.values(routes).includes(pathname));
  const current = REGIONS.slice(1).find((r) => pathname === r.home || pathname.startsWith(`${r.home}/`)) || REGIONS[0];

  return (
    <nav aria-label="Choose region" className={`flex flex-wrap items-center justify-center gap-1 text-xs tracking-wider uppercase ${className}`}>
      {REGIONS.map((r) => (
        <Link
          key={r.label}
          href={cluster?.[r.lang] || r.home}
          aria-current={r === current ? 'true' : undefined}
          className={`px-3 py-2 rounded-full border transition-opacity ${r === current ? 'border-current font-semibold' : 'border-transparent opacity-70 hover:opacity-100'}`}
        >
          {r.label}
        </Link>
      ))}
    </nav>
  );
}
