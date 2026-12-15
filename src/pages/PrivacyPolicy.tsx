import { useEffect, useState, type ReactNode } from 'react';
import Rich from '../components/Rich';
import { Footer, Nav, Page, type NavItem } from '../components/Layout';
import {
  choicesList,
  leavesNotes,
  leavesTable,
  moreParagraphs,
  neverList,
  permsTable,
  policyMeta,
  storageTable,
  summary,
  toc,
  type Table,
} from '../data/privacy';

const navItems: NavItem[] = [
  { label: 'Features', to: '/#features' },
  { label: 'Security', to: '/#security' },
  { label: 'FAQ', to: '/#faq' },
];

function DataTable({ table, caption }: { table: Table; caption: string }) {
  return (
    <div className="table-wrap">
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {table.head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c} className={c === 0 ? 'first' : undefined}>
                  <Rich text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Heading({ id, n, children }: { id: string; n: string; children: ReactNode }) {
  return (
    <h2 id={id} className="policy-h">
      <span>{n}</span>
      {children}
    </h2>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="bullet-list">
      {items.map((t) => (
        <li key={t}>
          <span className="bullet" aria-hidden="true" />
          <span>
            <Rich text={t} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Highlights the table-of-contents entry of the section currently in view. */
function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '0px 0px -70% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const tocIds = toc.map((t) => t.id);

export default function PrivacyPolicy() {
  const active = useActiveSection(tocIds);

  return (
    <Page>
      <Nav items={navItems} />

      <header className="hero hero-legal">
        <span className="hero-glow" aria-hidden="true" />
        <span className="chip">Legal · Privacy</span>
        <h1>Privacy policy</h1>
        <p>
          Your recovery phrase, keys and wallet data stay on your device, encrypted. We run no servers for the wallet
          and receive none of your data.
        </p>
        <div className="hero-facts">
          <span>
            Covers the browser extension, version <b><Rich text={policyMeta.version} /></b> and later
          </span>
          <span>
            Effective <b><Rich text={policyMeta.effective} /></b>
          </span>
          <span>Last updated {policyMeta.updated}</span>
        </div>
      </header>

      <section aria-label="Summary" className="card-grid summary">
        {summary.map((s) => (
          <div key={s.kicker} className="card summary-card">
            <span className="kicker">{s.kicker}</span>
            <span className="summary-title">{s.title}</span>
            <span className="summary-body">{s.body}</span>
          </div>
        ))}
      </section>

      <div className="policy-layout">
        <aside aria-label="On this page" className="toc">
          <span className="toc-title">On this page</span>
          {toc.map((t, i) => (
            <a key={t.id} href={`#${t.id}`} className={active === t.id ? 'active' : undefined}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {t.label}
            </a>
          ))}
        </aside>

        <article className="policy">
          <Heading id="storage" n="01">What the wallet stores on your device</Heading>
          <p>
            Everything the wallet keeps stays in this browser's extension storage on your device. Almost all of it is
            encrypted under your password; two small values are not.
          </p>
          <DataTable table={storageTable} caption="Data the wallet stores on your device" />
          <p>Your password is never stored. Without it, the encrypted data cannot be read, by us or anyone else.</p>

          <Heading id="leaves" n="02">What leaves your device</Heading>
          <p>The wallet sends data to Koios to work at all, and to other parties only when you act. None of it goes to us.</p>
          <DataTable table={leavesTable} caption="Data that leaves your device" />
          {leavesNotes.map((n) => (
            <p key={n}>
              <Rich text={n} />
            </p>
          ))}

          <Heading id="never" n="03">What we never collect or do</Heading>
          <p>We collect no data at all, so there is none for us to sell, share or lose.</p>
          <BulletList items={neverList} />
          <p>
            The use of information received by the extension adheres to the Chrome Web Store User Data Policy, part of
            the{' '}
            <a href="https://developer.chrome.com/docs/webstore/program-policies/policies">
              Chrome Web Store Program Policies
            </a>
            , including the Limited Use requirements.
          </p>

          <Heading id="perms" n="04">Browser permissions</Heading>
          <p>The wallet asks for six permissions, each for one job.</p>
          <DataTable table={permsTable} caption="Browser permissions the wallet asks for" />
          <p>The wallet does not ask for your tabs, browsing history, cookies or downloads.</p>

          <Heading id="choices" n="05">Your choices</Heading>
          <p>You control all of the wallet's data from the wallet itself, and can erase it at any time.</p>
          <BulletList items={choicesList} />
          <p>
            We hold no data about you, so there is nothing for us to show, correct or delete on request. Transactions
            on the blockchain cannot be deleted by anyone. For data Koios may log, contact Koios.
          </p>

          <Heading id="more" n="06">Security, children, changes and contact</Heading>
          {moreParagraphs.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
          <p>
            <b>Contact.</b> <a href="mailto:on-chain.io@proton.me">on-chain.io@proton.me</a>.
          </p>
        </article>
      </div>

      <Footer current="privacy" />
    </Page>
  );
}
