'use client';

import { MenuProvider } from '@/contexts/MenuContext';
import Nav from './Nav';
import HeaderActions from './HeaderActions';
import MenuContent from './MenuContent';

export default function Header() {
  return (
    <MenuProvider>
      <header className="fixed top-0 left-0 right-0 z-50 px-2">
        <Nav />
        <HeaderActions />
        <MenuContent />
      </header>
    </MenuProvider>
  );
}