interface DevelopmentProps {
    className?: string;
    width?: number;
    height?: number;
}

export default function Development({ className, width = 24, height = 24 }: DevelopmentProps) {
    return (
        <svg
            className={className}
            width={width}
            height={height}
            viewBox="0 0 20 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M5 5L1 9L5 13M15 5L19 9L15 13M12 1L8 17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
