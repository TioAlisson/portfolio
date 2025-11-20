'use client';

import { useTranslations } from 'next-intl';
import { navItems } from '../../../../../data/navItems';
import NavLink from './NavLink';
import HamburgerButton from './HamburgerButton';
import useActiveSection from '../../hooks/useActiveSection';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import useScroll from './UseScroll';

export default function Menu() {
  const isScrolled = useScroll();
  const t = useTranslations();
  const tp = useTranslations('PageProject');
  const pathname = usePathname();

  const sectionIds = navItems.map(item =>
    item.href.replace(/^[#/]*/, '') || 'home'
  );

  const activeSection = useActiveSection(sectionIds);
  const isHome =
    pathname === '/' || pathname === '/pt' || pathname === '/en';

  if (!isHome) {
    return (
      <Link
        href="/"
        rel="noopener noreferrer"
        className={`font-semibold ${isScrolled ? "text-reverse" : ""}`}>
        <span className="hidden lg:inline">{tp('returnHome')}</span>
        <span className="inline lg:hidden uppercase">{tp('returnHomeM')}</span>
      </Link>

    );
  }


  return (
    <div className="relative font-semibold">
      <ul className="hidden lg:flex gap-10">
        {navItems.map(item => {
          const sectionId = item.href.replace(/^[#/]*/, '') || 'home';
          const isActive = activeSection === sectionId;

          return (
            <li key={item.href}>
              <NavLink
                label={t(item.labelKey)}
                isActive={isActive}
                href={item.href}
                desktop={true}
              />
            </li>
          );
        })}
      </ul>

      <div className="relative flex lg:hidden">
        <HamburgerButton />
      </div>
    </div>
  );
}
