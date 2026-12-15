import Icon from './Icon';

/** "Coming soon" platform badges. Not links: the apps are not published yet. */
export default function StoreBadges({ variant }: { variant: 'dark' | 'light' }) {
  return (
    <>
      <span role="img" aria-label="iOS app, coming soon" className={`store-badge ${variant}`}>
        <Icon size={26} strokeWidth={1.8}>
          <rect x="6" y="2.5" width="12" height="19" rx="3" />
          <path d="M10 5.5h4M10.5 18.5h3" />
        </Icon>
        <span className="store-text">
          <span className="store-kicker">Coming soon</span>
          <span className="store-name">iOS app</span>
        </span>
      </span>
      <span role="img" aria-label="Android app, coming soon" className={`store-badge ${variant}`}>
        <Icon size={26} strokeWidth={1.8}>
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10 18.5h4" />
          <circle cx="12" cy="6.5" r=".6" fill="currentColor" />
        </Icon>
        <span className="store-text">
          <span className="store-kicker">Coming soon</span>
          <span className="store-name">Android app</span>
        </span>
      </span>
    </>
  );
}
