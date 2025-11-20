import Link from "next/link";
import useScroll from "./UseScroll";

export interface NavLinkProps {
  className?: string;
  href: string;
  label: string;
  isActive?: boolean;
  desktop?: boolean;
}

export default function NavLink({ className, href, label, isActive, desktop = false}: NavLinkProps) {
  const isScrolled = useScroll();

  return (
    <Link
      rel="noopener noreferrer"
      href={href}
      className={`${className} font-semibold border-b-4 w-fit transition-[border] duration-300 ease-in-out text-primary ${
        isActive ? '' : 'border-transparent hover:border-primary'
      } ${isScrolled && desktop ? 'hover:border-reverse text-reverse' : ''}`}
    >
      {label}
    </Link>
  );
}