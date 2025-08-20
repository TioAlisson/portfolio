import Link from "next/link";
import useScroll from "./UseScroll";

export interface NavLinkProps {
  href: string;
  label: string;
  isActive?: boolean;
}

export default function NavLink({ href, label, isActive }: NavLinkProps) {

  const isScrolled = useScroll();

  return (
    <Link
      rel="noopener noreferrer"
      href={href}
      className={`font-semibold border-b-4 transition-[border] duration-300 ease-in-out ${isActive ? '' : 'border-transparent hover:border-primary'} ${isScrolled ? 'hover:border-reverse' : ''}`}>
      {label}
    </Link>
  );
}