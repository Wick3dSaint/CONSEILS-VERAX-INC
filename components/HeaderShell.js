'use client';

import { usePathname } from 'next/navigation';

/** The header sits over the landing film on the home page, and above the content everywhere else. */
export default function HeaderShell({ lang, children }) {
  const home = usePathname() === `/${lang}`;
  return <header className={home ? 'site-header site-header--over' : 'site-header'}>{children}</header>;
}
