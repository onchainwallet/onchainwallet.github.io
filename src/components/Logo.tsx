import { useId } from 'react';

export default function Logo({ size = 38 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2E5BFF" />
          <stop offset="1" stopColor="#0A1640" />
        </linearGradient>
      </defs>
      <rect width="30" height="30" rx="7" fill={`url(#${id})`} stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
      <path d="M15 6l7.8 4.5v9L15 24l-7.8-4.5v-9z" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="15" cy="15" r="2.6" fill="#FFFFFF" />
    </svg>
  );
}
