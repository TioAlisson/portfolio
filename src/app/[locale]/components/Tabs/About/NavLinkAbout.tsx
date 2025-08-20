"use client";

import Image from "next/image";
import { useTheme } from "../../../hooks/useTheme";
import Teste from "../../../../../../public/Teste.jpg";

interface NavLinkAboutProps {
    isActive: boolean;
    onClick: () => void;
}

export default function NavLinkAbout({ isActive, onClick }: NavLinkAboutProps) {
    const { theme } = useTheme();

    const activeClasses = "transition-colors ease-in-out bg-purple";
    const inactiveClasses = "bg-primary";
    const themeClasses = theme === "dark" ? "" : "";

    return (
        <div
            className={`text-reverse w-full rounded-xl flex flex-col p-2 px-4 items-center justify-center cursor-pointer
                ${themeClasses} ${isActive ? activeClasses : inactiveClasses}`}
            onClick={onClick}
        >
            <Image src={Teste} alt="Icon" width={40} />
            <p>Name</p>
        </div>
    );
}
