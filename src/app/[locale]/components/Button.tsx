import Link from "next/link";
import ArrowDown from "./icons/ArrowDown";
import Download from "./icons/Download";
import { useTranslations } from 'next-intl';

interface ButtonProps {
    href?: string;
    name?: string;
    className?: string;
    icon?: React.ReactNode;
    shouldChangeButton?: boolean;
    useOptions?: boolean;
    smaller?: boolean;
}
interface StandardButtonProps {
    href: string;
    name?: string;
    icon?: React.ReactNode;
    baseClasses: string;
}
interface AnimatedDownloadButtonProps {
    href: string;
    name?: string;
    icon?: React.ReactNode;
    smaller: boolean;
    baseClasses: string;
}


export default function Button({ href = "", name, className, icon, shouldChangeButton = false, useOptions = false, smaller = false }: ButtonProps) {

    const t = useTranslations('Hero');
    const options = [
        { id: "download", name: t('btnDownload'), href: "AlissonAssis.pdf", icon: <Download /> },
        { id: "works", name: t('btnWorks'), href: "/#projects", icon: <ArrowDown /> }
    ];

    const baseButton = useOptions ? options[0] : { id: 'custom', name, href, icon };
    const randomChance = Math.random() < 0.5;
    const buttonData = shouldChangeButton && randomChance
        ? options[Math.floor(Math.random() * options.length)]
        : baseButton;

    const isDownloadButton = buttonData.id === "download";

    const baseClasses = `
        animate group border-2 rounded-sm px-8 font-semibold w-fit m-auto 
        hover:bg-purple transition-colors ease-in-out duration-300 uppercase 
        ${className || ''}
    `;

    if (isDownloadButton) {
        return (
            <AnimatedDownloadButton
                href={buttonData.href}
                name={buttonData.name}
                icon={buttonData.icon}
                smaller={smaller}
                baseClasses={baseClasses}
            />
        );
    }

    return (
        <StandardButton
            href={buttonData.href}
            name={buttonData.name}
            icon={buttonData.icon}
            baseClasses={baseClasses}
        />
    );
}


function StandardButton({ href, name, icon, baseClasses }: StandardButtonProps) {
    return (
        <Link
            rel="noopener noreferrer"
            href={href}
            className={`${baseClasses} flex items-center gap-4 py-4`}
        >
            {icon && <span>{icon}</span>}
            <span>{name}</span>
        </Link>
    );
}


function AnimatedDownloadButton({ href, name, icon, smaller, baseClasses }: AnimatedDownloadButtonProps) {
    
    const containerHeightClass = smaller ? 'h-[48px]' : 'h-[64px]';
    const contentHeightClass = smaller ? 'h-[44px]' : 'h-[60px]';
    const translateClass = smaller ? '-translatey-[44px]' : '-translate-y-[60px]';

    return (
        <Link
            rel="noopener noreferrer"
            download
            href={href}
            className={`${baseClasses} block overflow-y-hidden py-0 ${containerHeightClass}`}
        >
            <div
                className={`
                    transform transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
                    ${translateClass} 
                    group-hover:translate-y-0
                `}
            >
                <span className={`flex items-center justify-center w-full m-auto ${contentHeightClass}`}>
                    {icon}
                </span>
                <span className={`flex items-center justify-center ${contentHeightClass}`}>
                    {name}
                </span>
            </div>
        </Link>
    );
}