'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { readWatchlist, WATCHLIST_EVENT } from '@/lib/watchlist';

const NAV = [
  { href: '/', label: 'الرئيسية' },
  { href: '/browse?type=arabic', label: 'أفلام عربية' },
  { href: '/browse?type=top-rated', label: 'الأعلى تقييماً' },
  { href: '/watchlist', label: 'قائمتي' },
];

export default function Header() {
  const [term, setTerm] = useState('');
  const [count, setCount] = useState(0);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const sync = () => setCount(readWatchlist().length);
    sync();
    window.addEventListener(WATCHLIST_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(WATCHLIST_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const q = term.trim();
    if (!q) return;
    router.push(`/search/${encodeURIComponent(q)}`);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Mo Movie">
          <span className="brand-mark">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5-11-6.5z" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-name">Mo Movie</span>
            <span className="brand-sub">دليل الأفلام بالعربي</span>
          </span>
        </Link>

        <nav className="nav">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? 'is-active' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-tools">
          <form className="search" onSubmit={submit} role="search">
            <input
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="دوّر على فيلم بالعربي أو بالإنجليزي..."
              aria-label="بحث عن فيلم"
            />
            <button type="submit" aria-label="ابحث">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.6-3.6" />
              </svg>
            </button>
          </form>
        </div>

        <Link href="/watchlist" className="wl-pill header-pill">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 3h12a1 1 0 011 1v17l-7-4.5L5 21V4a1 1 0 011-1z" />
            </svg>
            قائمتي
          <span className="wl-count">{count}</span>
        </Link>
      </div>
    </header>
  );
}
