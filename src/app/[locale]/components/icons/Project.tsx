interface ProjectProps {
    className?: string;
    width?: number;
    height?: number;
    fillColor?: string;
}

export default function Project({ className, width = 24, height = 24, fillColor = "currentColor" }: ProjectProps) {
    return (
        <svg
            className={className}
            width={width}
            height={height}
            viewBox="0 0 16 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M6.95 16L12.6 10.35L11.15 8.9L6.925 13.125L4.825 11.025L3.4 12.45L6.95 16ZM2 20C1.45 20 0.979333 19.8043 0.588 19.413C0.196666 19.0217 0.000666667 18.5507 0 18V2C0 1.45 0.196 0.979333 0.588 0.588C0.98 0.196667 1.45067 0.000666667 2 0H10L16 6V18C16 18.55 15.8043 19.021 15.413 19.413C15.0217 19.805 14.5507 20.0007 14 20H2ZM9 7V2H2V18H14V7H9Z"
                fill={fillColor}
            />
        </svg>
    );
}
