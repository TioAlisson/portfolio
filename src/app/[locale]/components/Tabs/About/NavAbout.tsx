import { useTranslations } from "next-intl";
import NavLinkAbout from "./NavLinkAbout";

interface NavAboutProps {
    activeTab: number;
    setActiveTab: (index: number) => void;
}

export default function NavAbout({ activeTab, setActiveTab }: NavAboutProps) {

    const t = useTranslations('About');
    const namesData = t.raw('tabs');

    return (
        <nav className="grid grid-cols-4 gap-4 lg:gap-8 cursor-pointer w-fit justify-self-end">
            {[0, 1, 2, 3].map((tabIndex) => (
                <NavLinkAbout
                    name={namesData[tabIndex].name}
                    icon={namesData[tabIndex].icon}
                    key={tabIndex}
                    isActive={activeTab === tabIndex}
                    onClick={() => setActiveTab(tabIndex)}
                />
            ))}
        </nav>
    );
}