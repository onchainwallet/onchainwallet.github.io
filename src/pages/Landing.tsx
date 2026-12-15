import { useState } from 'react';
import { Check } from '../components/Icon';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import HeroMockups from '../components/HeroMockups';
import StoreBadges from '../components/StoreBadges';
import { Footer, Nav, Page, type NavItem } from '../components/Layout';
import {
  extensionPoints,
  faqs,
  mainFeatures,
  mobilePoints,
  moreFeatures,
  securityPoints,
  type Feature,
} from '../data/landing';

/** TODO: replace with the Chrome Web Store listing once published. */
const EXTENSION_URL = '#';

const FAQ_PREVIEW = 5;

/** Served from public/media; BASE_URL keeps it working under a GitHub Pages sub-path. */
const INTRO_VIDEO = `${import.meta.env.BASE_URL}media/on-chain-wallet-intro.mp4`;

const navItems: NavItem[] = [
  { label: 'Features', to: '/#features' },
  { label: 'Extension & mobile', to: '/#platforms' },
  { label: 'Security', to: '/#security' },
  { label: 'FAQ', to: '/#faq' },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <Icon size={16} strokeWidth={2.2} className={open ? 'chev open' : 'chev'}>
      <path d="M6 9l6 6 6-6" />
    </Icon>
  );
}

function SectionHead({ kicker, title, id, light }: { kicker: string; title: string; id: string; light?: boolean }) {
  return (
    <div className="section-head">
      <span className={light ? 'kicker kicker-light' : 'kicker'}>{kicker}</span>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function FeatureCard({ f }: { f: Feature }) {
  return (
    <div className="card feature-card">
      <span className="feature-icon">
        <Icon>{f.icon}</Icon>
      </span>
      <h3>{f.title}</h3>
      <p>{f.body}</p>
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((t) => (
        <li key={t}>
          <Check />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Landing() {
  const [showMore, setShowMore] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const visibleFaqs = showAllFaqs ? faqs : faqs.slice(0, FAQ_PREVIEW);

  return (
    <Page>
      <Nav items={navItems} />

      <header id="top" className="hero">
        <svg className="hero-hex" width="760" height="760" viewBox="0 0 260 260" aria-hidden="true">
          <g fill="none" stroke="#2E5BFF" strokeWidth="0.8">
            <path d="M130 20l95 55v110l-95 55-95-55V75z" />
            <path d="M130 50l69 40v80l-69 40-69-40V90z" />
            <path d="M130 80l43 25v50l-43 25-43-25v-50z" />
          </g>
        </svg>
        <div className="hero-copy">
          <span className="chip">Browser extension · iOS · Android</span>
          <h1>Your Cardano keys, on your device.</h1>
          <p>
            Send, stake, vote and connect dApps from one self-custodial wallet. Use it in your browser and on your
            phone. Nothing leaves your device except signed transactions.
          </p>
          <div id="get" className="hero-actions">
            <a href={EXTENSION_URL} className="btn btn-hero">
              Add to browser
            </a>
            <StoreBadges variant="dark" />
          </div>
          <div className="hero-facts">
            <span>Self-custodial</span>
            <span>Mainnet, Preprod and Preview</span>
            <span>CIP-30 dApp connector</span>
          </div>
        </div>
        <HeroMockups />
      </header>

      <section id="intro" aria-labelledby="v-h" className="section">
        <SectionHead id="v-h" kicker="See it in action" title="Meet On-chain." />
        <div className="video-frame">
          <video controls preload="metadata" playsInline aria-labelledby="v-h">
            <source src={INTRO_VIDEO} type="video/mp4" />
            Your browser cannot play this video. <a href={INTRO_VIDEO}>Download the intro video</a>.
          </video>
        </div>
      </section>

      <section id="features" aria-labelledby="f-h" className="section">
        <SectionHead id="f-h" kicker="Everything in one wallet" title="Built for how Cardano is actually used." />
        <div className="card-grid">
          {mainFeatures.map((f) => (
            <FeatureCard key={f.title} f={f} />
          ))}
        </div>
        <button
          type="button"
          className="toggle-btn"
          aria-expanded={showMore}
          aria-controls="more-features"
          onClick={() => setShowMore((v) => !v)}
        >
          And more
          <Chevron open={showMore} />
        </button>
        {showMore && (
          <div id="more-features" className="card-grid">
            {moreFeatures.map((f) => (
              <FeatureCard key={f.title} f={f} />
            ))}
          </div>
        )}
      </section>

      <section id="platforms" aria-labelledby="p-h" className="section">
        <SectionHead id="p-h" kicker="One wallet, two places" title="At your desk and in your pocket." />
        <div className="platform-grid">
          <div className="card platform-card">
            <span className="tag tag-tint">Browser extension</span>
            <h3>A full dashboard in a tab</h3>
            <CheckList items={extensionPoints} />
          </div>
          <div className="card platform-card">
            <span className="tag tag-ok">iOS and Android · Coming soon</span>
            <h3>The same wallet, made for touch</h3>
            <CheckList items={mobilePoints} />
          </div>
        </div>
      </section>

      <section id="security" aria-labelledby="s-h" className="security">
        <SectionHead id="s-h" kicker="Security" title="Your keys never leave your hands." light />
        <div className="security-grid">
          {securityPoints.map((s) => (
            <div key={s.title} className="security-item">
              <span className="security-icon">
                <Icon>{s.icon}</Icon>
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" aria-labelledby="q-h" className="faq">
        <div className="faq-title">
          <h2 id="q-h">Questions, answered.</h2>
        </div>
        <div className="faq-list">
          {visibleFaqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          <button
            type="button"
            className="toggle-btn"
            aria-expanded={showAllFaqs}
            onClick={() => setShowAllFaqs((v) => !v)}
          >
            {showAllFaqs ? 'Fewer questions' : `More questions (${faqs.length - FAQ_PREVIEW})`}
            <Chevron open={showAllFaqs} />
          </button>
        </div>
      </section>

      <section aria-label="Get On-chain" className="cta">
        <div className="cta-copy">
          <Logo size={72} />
          <div>
            <h2>Take your keys with you.</h2>
            <p>Start in your browser today. The iOS and Android apps are coming soon.</p>
          </div>
        </div>
        <div className="cta-actions">
          <a href={EXTENSION_URL} className="btn btn-primary btn-lg">
            Add to browser
          </a>
          <StoreBadges variant="light" />
        </div>
      </section>

      <Footer />
    </Page>
  );
}
