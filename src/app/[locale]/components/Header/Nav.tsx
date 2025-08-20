'use client';

import { useTheme } from "../../hooks/useTheme";
import Menu from "./Menu"; 
import useScroll from "./UseScroll";

export default function Nav() {
  const isScrolled = useScroll();
  const { theme } = useTheme();

  return (
    <nav className={`
      mt-10 lg:mt-14 container mx-auto flex justify-between items-center 
      transition-all duration-300 lg:rounded-xl text-primary 
      ${isScrolled ? "rounded-md py-4 px-6 max-w-[1380px] border border-reverse/10" : "py-4 !border-transparent"}
      ${isScrolled ? (theme === 'dark' ? "bg-primary/90 text-reverse" : "bg-primary/90 text-reverse") : ""}
    `}>
      <h2 className={`
        transition-all duration-300 
        ${isScrolled ? 'text-2xl lg:text-3xl font-semibold' : 'text-3xl lg:text-4xl font-bold'}
      `}>
        ALISSON ASSIS
      </h2>
      <Menu />
    </nav>
  );
}