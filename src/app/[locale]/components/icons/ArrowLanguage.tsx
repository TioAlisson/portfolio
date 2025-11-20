interface ArrowLanguageProps {
  className?: string;
  width?: number;
  height?: number;
  fillColor?: string;
}

export default function ArrowLanguage({ className, width = 24, height = 24, fillColor = "currentColor" }: ArrowLanguageProps) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 13 8"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.932 0.0418144L12.9935 1.10126L7.22503 6.88873C7.1326 6.98202 7.02263 7.05611 6.90146 7.10674C6.78028 7.15736 6.65029 7.18352 6.51896 7.18372C6.38764 7.18391 6.25757 7.15813 6.13625 7.10786C6.01492 7.05759 5.90474 6.98382 5.81203 6.8908L0.0235572 1.12029L1.082 0.0587393L6.51496 5.47477L11.932 0.0418144Z"
        fill={fillColor}
      />
    </svg>
  );
}
