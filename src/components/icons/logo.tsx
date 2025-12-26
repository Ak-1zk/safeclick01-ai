import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 50"
    className={cn("h-auto", className)}
    width={160}
    {...props}
  >
    <title>SafeClick AI Logo</title>
    <defs>
      <linearGradient id="logo-gradient" x1="0" y1="0.5" x2="1" y2="0.5">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--accent))" />
      </linearGradient>
    </defs>

    {/* Icon */}
    <g>
      <rect x="0" y="0" width="50" height="50" rx="8" fill="url(#logo-gradient)" />
      <text
        x="25"
        y="25"
        fontFamily="Orbitron, sans-serif"
        fontSize="28"
        fontWeight="bold"
        fill="hsl(var(--primary-foreground))"
        textAnchor="middle"
        dy=".38em"
      >
        S
      </text>
    </g>
    
    {/* Text */}
    <g transform="translate(65, 0)">
      <text
        x="0"
        y="20"
        fontFamily="Orbitron, sans-serif"
        fontSize="22"
        fontWeight="bold"
        fill="hsl(var(--foreground))"
        letterSpacing="0.5"
      >
        SafeClick AI
      </text>
      <text
        x="0"
        y="40"
        fontFamily="Inter, sans-serif"
        fontSize="12"
        fill="hsl(var(--muted-foreground))"
        letterSpacing="0.25"
      >
        URL ANALYZER
      </text>
    </g>
  </svg>
);
