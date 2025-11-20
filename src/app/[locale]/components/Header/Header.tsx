'use client';

import { MenuProvider } from '@/contexts/MenuContext';
import Nav from './Nav';
import HeaderActions from './HeaderActions';
import MenuMobile from './MenuMobile';

export default function Header() {
  return (
    <MenuProvider>
      <header className="fixed top-0 left-0 right-0 z-50 px-2">
        <Nav />
        <HeaderActions breakpoint={1024} operator='min' className="absolute right-8 top-4 flex gap-2" />
        <MenuMobile />
      </header>
    </MenuProvider>
  );
}