import type { ReactNode } from 'react';

export interface Feature {
  title: string;
  body: string;
  icon: ReactNode;
}

export const mainFeatures: Feature[] = [
  {
    title: 'Send to many, in one go',
    body: 'Up to 20 recipients with ADA, native tokens and an optional on-chain message. See exactly what you will sign.',
    icon: <path d="M7 17L17 7M9 7h8v8" />,
  },
  {
    title: 'Coin control',
    body: 'Let the wallet pick coins, or choose which UTXOs to spend. Keep tokens and change the way you want.',
    icon: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" />,
  },
  {
    title: 'Staking and pools',
    body: 'Browse pools, delegate in a few taps and see rewards and the next payout at a glance.',
    icon: <path d="M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l9-9" />,
  },
  {
    title: 'Governance',
    body: 'Pick a DRep or vote yourself on Conway-era proposals, right from your wallet.',
    icon: <path d="M12 3l8 4v5c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V7zM9 12l2 2 4-4" />,
  },
  {
    title: 'Shared wallets',
    body: 'Native-script multi-signature for teams and families, with optional time locks. Propose, co-sign and submit together, with no server in the middle.',
    icon: <path d="M3 9h18M3 15h18M8 4l-2 16M18 4l-2 16" />,
  },
  {
    title: 'dApps, safely',
    body: 'A CIP-30 connector with clear approval windows. Nothing is signed without your say.',
    icon: <path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" />,
  },
];

export const moreFeatures: Feature[] = [
  {
    title: 'Be a DRep',
    body: 'Register your own DRep key, vote Yes, No or Abstain on open actions with an optional rationale, then update or retire whenever you like.',
    icon: <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" />,
  },
  {
    title: 'Smart contracts',
    body: 'Lock ADA at a Plutus validator with an inline datum, then spend it back with a redeemer. Execution units are checked before you sign.',
    icon: <path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />,
  },
  {
    title: 'Address book',
    body: 'Save names and notes for the people you pay. Send recognises them, and only offers the ones for the network you are on.',
    icon: <path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM9 9h6M9 13h6" />,
  },
  {
    title: 'Many wallets and accounts',
    body: 'Up to ten wallets under one password. Add named accounts to each, with their own balance and staking, and switch from any page.',
    icon: (
      <>
        <path d="M3 7h18M3 12h18M3 17h18" />
        <circle cx="8" cy="7" r="2" fill="currentColor" />
        <circle cx="16" cy="12" r="2" fill="currentColor" />
        <circle cx="10" cy="17" r="2" fill="currentColor" />
      </>
    ),
  },
  {
    title: 'Hide amounts',
    body: 'One tap on the eye masks balances, rewards, history and tokens on every page. What you are asked to sign always shows in full.',
    icon: (
      <>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    title: 'Live and readable',
    body: 'Balances refresh every 20 seconds. Transactions, pools and DReps open as detail pages inside the wallet, not on a third-party explorer.',
    icon: <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />,
  },
];

export const extensionPoints = [
  'Roomy dashboard with a floating, collapsible menu',
  'Light and dark themes',
  'Approval windows for every dApp connection and signature',
  'Manage wallets, accounts and shared wallets side by side',
];

export const mobilePoints = [
  'Floating tab bar for Home, Send, Receive and Staking',
  'Lock in one tap and unlock with biometrics',
  'Choose coins and review before you sign',
  'Import the same recovery phrase to get the same accounts',
];

export const securityPoints: Feature[] = [
  {
    title: 'Encrypted on your device',
    body: 'Recovery phrases are sealed with your password. Ten wallets share one password.',
    icon: <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" />,
  },
  {
    title: 'Keys wiped after signing',
    body: 'Keys are derived for one signature only, then wiped from memory.',
    icon: <path d="M12 3l8 4v5c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V7z" />,
  },
  {
    title: 'You see what you sign',
    body: 'The review screen is decoded from the final bytes, so it always matches what goes on chain.',
    icon: <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />,
  },
  {
    title: 'Auto-lock and slow retries',
    body: 'The wallet locks after 1 to 60 minutes. After five wrong passwords, every further try makes you wait longer.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: 'Only Koios is reachable',
    body: 'The wallet may connect to the three Koios hosts and nothing else. Only queries and signed transactions go out.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </>
    ),
  },
  {
    title: 'Tested against a reference',
    body: 'Our own Cardano library builds every transaction. Tests compare its bytes with cardano-serialization-lib, byte for byte.',
    icon: (
      <>
        <path d="M9 12l2 2 4-4" />
        <path d="M12 3l8 4v5c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V7z" />
      </>
    ),
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Do you ever hold my funds or my phrase?',
    a: 'No. The wallet is self-custodial. Your recovery phrase is encrypted on your device and only signed transactions leave it.',
  },
  {
    q: 'Which networks are supported?',
    a: 'Mainnet by default, plus Preprod and Preview for testing. The network is always shown at the top of each screen.',
  },
  {
    q: 'Can I use the same wallet on the extension and on my phone?',
    a: 'Yes. Import the same recovery phrase on both and you get the same accounts and addresses.',
  },
  {
    q: 'Can I connect to dApps?',
    a: 'Yes, through the CIP-30 connector in the extension. Every connection and signature opens an approval window first.',
  },
  {
    q: 'Can I use a hardware wallet?',
    a: 'Not yet. Keys live in the wallet itself, encrypted with your password.',
  },
  {
    q: 'What if I forget my password?',
    a: 'There is no password recovery. From the unlock screen you can remove everything and import your recovery phrases again. Your funds stay on chain the whole time.',
  },
  {
    q: 'Do I need a Koios API key?',
    a: 'No. Without one, Koios applies its public limit, which is enough for one wallet. For a higher limit, create a free key at koios.rest and paste it in Settings under Network. It is stored encrypted.',
  },
  {
    q: 'How do shared wallets work without a server?',
    a: 'Co-signers pass the transaction to each other as text, by any channel they trust. Each wallet checks it, adds its signature and merges the ones sent back. Anyone can submit once enough have signed.',
  },
  {
    q: 'What do staking and voting cost?',
    a: 'Staking registers your stake key with a 2 ₳ deposit, refunded when you stop staking. Registering as a DRep takes a 500 ₳ deposit on Mainnet and Preprod, refunded when you retire.',
  },
  {
    q: 'Which browsers are supported?',
    a: 'Chrome and Edge, version 116 or newer. The extension uses Manifest V3.',
  },
  {
    q: 'Can I try it without real money?',
    a: 'Yes. Pick Preprod or Preview at setup or in Settings, copy your address from Receive and ask the Cardano testnet faucet for test ADA.',
  },
  {
    q: 'When will the iOS and Android apps arrive?',
    a: 'They are coming soon. Use the same recovery phrase on your phone and you will get the same accounts and addresses.',
  },
];
