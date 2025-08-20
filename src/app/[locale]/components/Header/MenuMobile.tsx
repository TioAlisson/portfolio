'use client';

import { useTranslations } from 'next-intl';
import { useState } from "react";
import Nav from "./NavLink";
import { navItems } from '../../../../../data/navItems';

const commonSpanClasses = 'h-1 bg-primary transition-all duration-300 ease-in-out rounded-xl';
const commonContainerClasses = 'relative w-8 h-6 flex flex-col justify-between items-end cursor-pointer transition-all duration-300 ease-in-out';

export default function MenuMobile() {

    const t = useTranslations();
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <div className="flex lg:hidden">
            <button
                className="bg-transparent hover:bg-transparent z-50 shadow-none"
                onClick={toggleMenu}
            >
                <div className={`${commonContainerClasses} ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
                    <span className={`w-full transform ${commonSpanClasses} ${isOpen ? '-rotate-45 translate-y-[10px] !bg-white' : ''}`}></span>
                    <span className={`${commonSpanClasses} ${isOpen ? 'opacity-0 w-full' : 'w-3/4'}`}></span>
                    <span className={`transform ${commonSpanClasses} ${isOpen ? 'rotate-45 translate-y-[-10px] w-full !bg-white' : 'w-2/4'}`}></span>
                </div>

            </button>

            <div className={`absolute top-0 right-0 ${isOpen ? 'bg-zinc-600/80 w-full h-dvh' : ''}`}
                onClick={() => setIsOpen(false)}
            >
                <div className={`absolute top-0 right-0 !bg-[#171616]/95 p-6 shadow-lg rounded-md z-40 h-dvh transition-all duration-500 ${isOpen ? 'menu menuOpen' : 'menu menuClosed'}`}
                    onClick={(e) => e.stopPropagation()}>
                    <div>
                        <div className="flex flex-col gap-4 mt-10 pb-12">
                            {navItems.map((item, index) => (
                                <Nav key={index} href={item.href} label={t(item.labelKey)} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}