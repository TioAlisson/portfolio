interface AutonomyProps {
  className?: string;
  width?: number;
  height?: number;
  fillColor?: string;
}

export default function Autonomy({ className, width = 24, height = 24, fillColor = "currentColor" }: AutonomyProps) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 22 14"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.52854 10.7385C2.50949 10.6604 2.49992 10.5804 2.50004 10.5V1C2.50004 0.734784 2.60539 0.48043 2.79293 0.292893C2.98047 0.105357 3.23482 0 3.50004 0H18.5C18.7653 0 19.0196 0.105357 19.2071 0.292893C19.3947 0.48043 19.5 0.734784 19.5 1V10.5C19.5 10.622 19.478 10.7385 19.4385 10.8465L20.994 13.2265C21.0433 13.3019 21.0713 13.3893 21.075 13.4793C21.0788 13.5693 21.0581 13.6587 21.0152 13.7379C20.9724 13.8172 20.9089 13.8834 20.8315 13.9295C20.7541 13.9756 20.6656 14 20.5755 14H1.40004C1.31085 14.0001 1.22327 13.9763 1.14638 13.9311C1.06948 13.8859 1.00607 13.821 0.962715 13.7431C0.919359 13.6651 0.897639 13.577 0.899806 13.4879C0.901972 13.3987 0.927947 13.3117 0.975036 13.236L2.52854 10.7385ZM3.50004 1H18.5V10.5H3.50004V1Z"
        fill={fillColor}
      />
    </svg>
  );
}
