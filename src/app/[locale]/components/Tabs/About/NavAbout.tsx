import NavLinkAbout from "./NavLinkAbout";

interface NavAboutProps {
    activeTab: number;
    setActiveTab: (index: number) => void;
}

export default function NavAbout({ activeTab, setActiveTab }: NavAboutProps) {
    return (
        <nav className="grid grid-cols-4 gap-8 cursor-pointer w-fit justify-self-end">
            {[0, 1, 2, 3].map((tabIndex) => (
                <NavLinkAbout 
                    key={tabIndex}
                    isActive={activeTab === tabIndex}
                    onClick={() => setActiveTab(tabIndex)}
                />
            ))}
        </nav>
    );
}