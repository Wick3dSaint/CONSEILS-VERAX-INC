import Link from 'next/link';
import { localePath, serviceMap } from '@/lib/i18n';
import { Wordmark } from './Logo';
import NavLinks from './NavLinks';
import LanguageSwitcher from './LanguageSwitcher';
import HeaderShell from './HeaderShell';

export default function Header({ dict, lang }) {
  const { ui, navigation } = dict;
  const links = navigation.links.map((l) => ({ ...l, href: localePath(lang, l.href) }));
  // The Services item becomes a dropdown of grouped services (only those switched on in the admin portal).
  const byId = serviceMap(dict);
  const servicesMenu = {
    match: localePath(lang, navigation.allServices.href),
    all: { href: localePath(lang, navigation.allServices.href), label: navigation.allServices.label },
    groups: dict.serviceGroups
      .map((g) => ({
        id: g.id,
        title: g.title,
        items: g.serviceIds.filter((id) => byId[id]).map((id) => ({ id, href: localePath(lang, `/services#${id}`), label: byId[id].title })),
      }))
      .filter((g) => g.items.length),
  };

  return (
    <HeaderShell lang={lang}>
      <Link href={localePath(lang, '/')} className="logo" aria-label={ui.homeLabel}>
        <span>Conseils</span>
        <Wordmark />
      </Link>
      <div className="site-header__nav">
        <NavLinks links={links} label={ui.mainNavLabel} servicesMenu={servicesMenu} />
        <LanguageSwitcher current={lang} target={ui.otherLanguage} />
        <Link href={localePath(lang, navigation.cta.href)} className="btn btn--small nav-cta">
          {navigation.cta.label}
        </Link>
      </div>
    </HeaderShell>
  );
}
