import ThemeToggle from "../ThemeToggle";
import LanguageSelector from "../ButtonLanguage";
import useBreakpointMatch from "../../hooks/useScreen";

interface HeaderActionsProps {
    className?: string;
    breakpoint?: number;
    operator?: 'min' | 'max';
}

export default function HeaderActions({ className, breakpoint, operator = 'max' }: HeaderActionsProps) {
    const matches = useBreakpointMatch(breakpoint ?? 0, operator);
    const shouldShow = breakpoint ? matches : true;

    if (!shouldShow) return null;

    return (
        <div className={`${className} z-50 flex items-center`}>
            <ThemeToggle />
            <LanguageSelector />
        </div>
    );
}
