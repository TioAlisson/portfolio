'use client';

import { useMenu } from '@/contexts/MenuContext';
import { useTranslations } from 'next-intl';
import NavLink from "./NavLink";
import { navItems } from '../../../../../data/navItems';
import HeaderActions from './HeaderActions';
import { useEffect } from 'react';

export default function MenuMobile() {
  const { isOpen, toggleMenu } = useMenu();
  const t = useTranslations();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isOpen) {
        toggleMenu();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen, toggleMenu]);

  return (
    <div
      className={`absolute top-0 right-0 ${isOpen ? 'bg-zinc-600/80 w-full h-dvh' : ''}`}
      onClick={() => toggleMenu()}
    >
      <div
        className={`absolute top-0 right-0 !bg-reverse/95 p-6 shadow-lg rounded-md z-40 h-dvh transition-all duration-500 ${isOpen ? 'menu menuOpen' : 'menu menuClosed'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex flex-col gap-4 mt-10 pb-12">
            {navItems.map((item, index) => (
              <NavLink key={index} href={item.href} label={t(item.labelKey)} />
            ))}
          </div>
          <div>
            <HeaderActions />
          </div>
        </div>
      </div>
    </div>
  );
}