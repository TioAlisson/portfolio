
import ThemeToggle from "../ThemeToggle";
import LanguageSelector from "../ButtonLanguage";

export default function HeaderActions() {
    return (
        <div className="absolute right-4 top-4 flex gap-4">
            <ThemeToggle />
            <LanguageSelector />
        </div>
    );
}