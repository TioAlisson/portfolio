import Link from "next/link";
import ArrowDown from "./icons/ArrowDown";
import Download from "./icons/Download";

interface ButtonProps {
    href?: string;
    name?: string;
    className?: string;
    icon?: React.ReactNode;
    shouldChangeButton?: boolean;
    useOptions?: boolean;
    smaller?: boolean;
}

const options = [
    { name: "Download CV", href: "/resume", icon: <Download /> },
    { name: "See My Works", href: "/works", icon: <ArrowDown /> },
];

export default function Button({ href = "", name, className, icon, shouldChangeButton = false, useOptions = false, smaller = false  }: ButtonProps) { 

    const baseButton = useOptions ? options[0] : { name, href, icon };

    const randomChance = Math.random() < 0.5;
    const buttonData = shouldChangeButton && randomChance
        ? options[Math.floor(Math.random() * options.length)]
        : baseButton;

    const isDownloadButton = buttonData.name === "Download CV";

    return (
        <Link
            href={buttonData.href}
            className={`${className} animate group border-2 rounded-sm px-8 font-semibold w-fit m-auto hover:bg-purple transition-colors ease-in-out duration-300 uppercase 
              ${isDownloadButton ? "block overflow-y-hidden py-0" : "flex items-center gap-4 py-4"} ${isDownloadButton && smaller ? 'max-h-[48px]' : 'max-h-[64px]'}`}
        >
            <div className={`${isDownloadButton ? "transform group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]" : "flex items-center gap-4"} ${isDownloadButton && smaller ? '-translate-y-[50px] ' : '-translate-y-[66px] '}`}>
                {buttonData.icon && (
                    <span className={`${isDownloadButton ? "flex items-center justify-center h-[64px] w-full m-auto"
                        : ''} ${isDownloadButton && smaller ? 'max-h-[48px]' : 'max-h-[64px]'}`}>
                        {buttonData.icon}
                    </span>
                )}
                <span className={`${isDownloadButton ? "flex items-center justify-center h-[64px]" : ""} ${isDownloadButton && smaller ? 'max-h-[48px]' : 'max-h-[64px]'}`}>
                    {buttonData.name}
                </span>
            </div>
        </Link>
    );
}