import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import Logo from './Logo';
import { useTheme } from '../theme';

export interface NavItem {
  label: string;
  to: string;
}

export function Nav({ items }: { items: NavItem[] }) {
  const { theme, toggle } = useTheme();
  return (
    <nav className="nav" aria-label="Primary">
      <Link to="/" className="brand">
        <Logo />
        <span>On-chain</span>
      </Link>
      <span className="spacer" />
      <div className="nav-links">
        {items.map((i) => (
          <Link key={i.to} to={i.to}>
            {i.label}
          </Link>
        ))}
      </div>
      <button
        type="button"
        className="icon-btn"
        onClick={toggle}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? (
          <Icon size={18} strokeWidth={2}>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </Icon>
        ) : (
          <Icon size={18} strokeWidth={2}>
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </Icon>
        )}
      </button>
      <Link to="/#top" className="btn btn-primary btn-sm">
        Get On-chain
      </Link>
    </nav>
  );
}

export function Footer({ current }: { current?: 'privacy' }) {
  return (
    <footer className="footer">
      <span className="footer-brand">
        <Logo size={26} />
        On-chain
      </span>
      <span className="spacer" />
      <Link to="/#features">Features</Link>
      <Link to="/#security">Security</Link>
      <Link to="/#faq">FAQ</Link>
      <Link to="/privacy" className={current === 'privacy' ? 'current' : undefined} aria-current={current === 'privacy' ? 'page' : undefined}>
        {current === 'privacy' ? 'Privacy' : 'Privacy policy'}
      </Link>
      <a className="footer-icon" href="https://x.com/onchainwalletio" aria-label="On-chain on X" target="_blank" rel="noopener noreferrer">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
        @onchainwalletio
      </a>
      <a className="footer-icon" href="mailto:on-chain.io@proton.me" aria-label="Email On-chain">
        <Icon size={16}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3.5 7l8.5 6 8.5-6" />
        </Icon>
        on-chain.io@proton.me
      </a>
      <span>Self-custodial Cardano wallet</span>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}
