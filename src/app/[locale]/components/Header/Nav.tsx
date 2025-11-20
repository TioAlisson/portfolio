'use client';

import Link from "next/link";
import { useTheme } from "../../hooks/useTheme";
import Menu from "./Menu"; 
import useScroll from "./UseScroll";

export default function Nav() {
  const isScrolled = useScroll();
  const { theme } = useTheme();

  return (
    <nav className={`
      mt-12 lg:mt-14 container mx-auto flex justify-between items-center 
      lg:rounded-xl text-primary 
      transition-all ease-linear duration-300 border border-transparent
      ${isScrolled ? "rounded-md py-4 px-6 max-w-[1380px]" : "py-4"}
      ${isScrolled ? (theme === 'dark' ? "bg-primary/90 !border-reverse/30 text-reverse" : "bg-primary/90 !border-reverse/30 text-reverse") : ""}
    `}>
      <Link href="/" 
        rel="noopener noreferrer" 
        className={`${isScrolled ? 'text-2xl lg:text-3xl font-semibold' : 'text-3xl lg:text-4xl font-bold'}`}>
        ALISSON ASSIS
      </Link>
      <Menu />
    </nav>
  );
}