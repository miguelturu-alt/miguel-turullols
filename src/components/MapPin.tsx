"use client";

import { useTheme } from "@/context/ThemeContext";

interface MapPinProps {
  /** 0-1 position along the path (used for visibility threshold) */
  progress: number;
  /** Current global scroll progress 0-1 */
  scrollProgress: number;
  /** X position in SVG coords */
  x: number;
  /** Y position in SVG coords */
  y: number;
  /** Pin label */
  label: string;
  /** Section anchor link */
  href: string;
  /** Pin index for animation stagger */
  index: number;
}

export function MapPin({
  progress,
  scrollProgress,
  x,
  y,
  label,
  href,
  index,
}: MapPinProps) {
  const { theme } = useTheme();
  const isVisible = scrollProgress >= progress;

  // Placeholder pin SVG — replace with custom pin images per theme
  const lightPinColor = "#3D6AFF";
  const darkPinColor = "#A78BFA";
  const pinColor = theme === "dark" ? darkPinColor : lightPinColor;

  return (
    <g
      className="map-pin"
      data-visible={isVisible}
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
      }}
    >
      <a href={href} aria-label={`Ir a ${label}`}>
        {/* Pin shadow */}
        <ellipse
          cx={x}
          cy={y + 2}
          rx={8}
          ry={3}
          fill="rgba(0,0,0,0.15)"
          className="transition-opacity duration-300"
        />

        {/* Pin body — placeholder, replace with Image component or custom SVG */}
        <g transform={`translate(${x - 12}, ${y - 36})`}>
          <path
            d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24C24 5.4 18.6 0 12 0z"
            fill={pinColor}
            className="transition-colors duration-300"
          />
          <circle
            cx="12"
            cy="12"
            r="6"
            fill="white"
            className="dark:fill-night-950"
          />
          {/* Pin icon placeholder — number or icon */}
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontSize="10"
            fontWeight="bold"
            fill={pinColor}
            className="select-none"
          >
            {index + 1}
          </text>
        </g>

        {/* Label */}
        <text
          x={x}
          y={y + 16}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="currentColor"
          className="text-parchment-800 dark:text-night-200 select-none"
        >
          {label}
        </text>
      </a>
    </g>
  );
}
