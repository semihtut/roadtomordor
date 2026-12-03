'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from './AppProvider.js';

const icons = {
  journey: <path d="M12 3 4 21l8-4 8 4z" />,
  map: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14" />,
  journal: <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6" />,
  settings: <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm8 3-2-1-.5-1.5 1-2-1.5-1.5-2 1L13.5 6 12 4l-1.5 2L9 6.5l-2-1L5.5 7l1 2L6 10.5 4 12l2 1.5.5 1.5-1 2L7 18.5l2-1 1.5.5L12 20l1.5-2 1.5-.5 2 1 1.5-1.5-1-2 .5-1.5z" />,
};

const TABS = [
  { href: '/', id: 'journey', label: 'tabJourney' },
  { href: '/map', id: 'map', label: 'tabMap' },
  { href: '/journal', id: 'journal', label: 'tabJournal' },
  { href: '/settings', id: 'settings', label: 'tabSettings' },
];

export default function TabBar() {
  const path = usePathname();
  const { t } = useApp();
  if (path.startsWith('/guide')) return null;
  return (
    <nav className="tabbar">
      {TABS.map((tab) => {
        const active = tab.href === '/' ? path === '/' : path.startsWith(tab.href);
        return (
          <Link key={tab.id} href={tab.href} className={active ? 'active' : ''}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{icons[tab.id]}</svg>
            <span>{t(tab.label)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
