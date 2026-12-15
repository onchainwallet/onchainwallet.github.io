import type { ReactNode } from 'react';

interface IconProps {
  children: ReactNode;
  size?: number;
  strokeWidth?: number;
  className?: string;
  stroke?: string;
}

/** Stroke icon wrapper; children are the SVG shapes. Always decorative. */
export default function Icon({ children, size = 22, strokeWidth = 1.9, className, stroke = 'currentColor' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export const Check = ({ size = 18 }: { size?: number }) => (
  <Icon size={size} stroke="var(--ok)">
    <path d="M5 12l5 5 9-10" />
  </Icon>
);
