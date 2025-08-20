'use client';

import { useTranslations } from 'next-intl';
import { navItems } from '../../../../../data/navItems';
import NavLink from './NavLink';
import HamburgerButton from './HamburgerButton';
import useActiveSection from '../../hooks/useActiveSection';

export default function Menu() {
  const t = useTranslations();
  const sectionIds = navItems.map(item => item.href.replace(/^[#/]*/, '')).filter(Boolean);
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="relative font-semibold">
      <ul className='hidden lg:flex gap-10'>
        {navItems.map((item, index) => {
          const sectionId = item.href.replace(/^[#/]*/, '');
          const isActive = sectionId ? activeSection === sectionId : activeSection === 'home';

          return (
            <li key={index}>
              <NavLink
                label={t(item.labelKey)}
                isActive={isActive}
                href={item.href}
              />
            </li>
          );
        })}
      </ul>
      <div className='relative flex lg:hidden'>
        <HamburgerButton />
      </div>
    </div>
  );
}