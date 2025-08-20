'use client';

import { useMenu } from '@/contexts/MenuContext';

const commonSpanClasses = 'h-1 bg-primary transition-all duration-300 ease-in-out rounded-xl';
const commonContainerClasses = 'relative w-8 h-6 flex flex-col justify-between items-end cursor-pointer transition-all duration-300 ease-in-out';

export default function HamburgerButton() {
  const { isOpen, toggleMenu } = useMenu(); 

  return (
    <button
      className="bg-transparent hover:bg-transparent z-50 shadow-none lg:hidden"
      onClick={toggleMenu}
      aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
    >
      <div className={`${commonContainerClasses} ${isOpen ? 'open' : ''}`}>
        <span className={`w-full transform ${commonSpanClasses} ${isOpen ? '-rotate-45 translate-y-[10px] !bg-white' : ''}`}></span>
        <span className={`${commonSpanClasses} ${isOpen ? 'opacity-0 w-full' : 'w-3/4'}`}></span>
        <span className={`transform ${commonSpanClasses} ${isOpen ? 'rotate-45 translate-y-[-10px] w-full !bg-white' : 'w-2/4'}`}></span>
      </div>
    </button>
  );
}