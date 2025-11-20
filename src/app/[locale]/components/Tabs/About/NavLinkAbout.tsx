"use client";

import { useTheme } from "../../../hooks/useTheme";
import ListIcons from "../../Skills/ListIcons";

interface NavLinkAboutProps {
    name: string
    isActive: boolean;
    icon: string;
    onClick: () => void;
}

export default function NavLinkAbout({ name, isActive, icon, onClick }: NavLinkAboutProps) {
    const { theme } = useTheme();

    const activeClasses = "transition-colors ease-in-out bg-purple";
    const inactiveClasses = "bg-primary";
    const themeClasses = theme === "dark" ? "" : "";

    return (
        <div
            className={`text-reverse w-full rounded-xl flex flex-col p-2 items-center justify-center cursor-pointer transition-colors ease-in-out
                ${themeClasses} ${isActive ? activeClasses : inactiveClasses}`}
            onClick={onClick}
        >
           <div className={`${isActive ? "text-primary" : ""}`}>
                <ListIcons
                    icon={icon}
                    className="w-[28px] h-[28px] mx-auto my-1"
                />
                <p className="text-xs md:text-base mt-1">{name}</p>
            </div>
        </div>
    );
}
