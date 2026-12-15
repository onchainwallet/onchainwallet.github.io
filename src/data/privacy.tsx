/**
 * Privacy policy content. Inline markup (see <Rich />):
 * [[placeholder]], **bold**, [label](url).
 */

export interface Table {
  head: string[];
  rows: string[][];
}

export const policyMeta = {
  version: '0.1.0',
  effective: '15 December 2026',
  updated: '15 December 2026',
};

export const summary = [
  {
    kicker: 'On your device',
    title: 'Encrypted under your password',
    body: 'Phrases, accounts, address book and settings never leave this browser unencrypted.',
  },
  {
    kicker: 'To Koios',
    title: 'Only what the chain needs',
    body: 'Your addresses, the items you look at and transactions you submit, so balances can show.',
  },
  {
    kicker: 'To us',
    title: 'Nothing at all',
    body: 'No account, analytics, telemetry or tracking. There is no data for us to sell or lose.',
  },
];

export const storageTable: Table = {
  head: ['Data', 'Where it is kept', 'Protection'],
  rows: [
    [
      'Recovery phrase of each wallet',
      'Extension storage, on disk',
      'Encrypted with a key made from your password (Argon2id, ChaCha20-Poly1305)',
    ],
    [
      'Accounts and public keys, settings (network, auto-lock, appearance, hidden amounts, optional Koios API token), address book, your transaction list, connected websites, shared (multi-signature) wallets',
      'Extension storage, on disk',
      'Encrypted (XChaCha20-Poly1305) with a data key that is itself sealed under your password',
    ],
    [
      'Number of wrong passwords in a row and the time of the last one',
      'Extension storage, on disk',
      'Not encrypted: it must be readable before you unlock',
    ],
    [
      'Your choice of which websites can see the wallet',
      'Extension storage, on disk',
      'Not encrypted: it must apply before you unlock',
    ],
    [
      'The data key while the wallet is unlocked, the list of connected websites, requests waiting for your approval, your appearance choice',
      'Browser session memory, never written to disk',
      "Readable only by the wallet's own pages, not by websites; erased when the browser closes, and the data key also when the wallet locks",
    ],
  ],
};

export const leavesTable: Table = {
  head: ['Recipient', 'What it receives', 'When'],
  rows: [
    [
      'Koios (api.koios.rest for Mainnet; preprod.koios.rest and preview.koios.rest for the test networks)',
      "Your payment and stake addresses; ids of transactions, tokens, stake pools, DReps and governance actions you view; transactions you submit; a dApp's unsigned transaction when its smart-contract costs must be measured; your Koios API token, if you added one",
      'Whenever the wallet shows balances, history, staking or governance, and when you send',
    ],
    [
      'A website you connect (dApp)',
      'Network; your addresses, balance and unspent outputs; collateral',
      'Only after you approve the connection, for the account you approved',
    ],
    [
      'A website you connect (dApp)',
      'A signature on a transaction or message, or a submitted transaction',
      'Only when you approve that request',
    ],
    [
      'The Cardano blockchain (everyone)',
      'Each transaction you submit, with any message you attach',
      'When you submit; this is public and permanent',
    ],
    [
      "A link's website, or the ipfs.io gateway for IPFS links",
      'Your visit, as with any page you open',
      "Only when you click a link, such as a stake pool's homepage or a DRep's metadata link",
    ],
  ],
};

export const leavesNotes = [
  'Like any web service, Koios also sees your IP address and browser type, and can tell that the addresses it is asked about belong together. Koios is run independently of us, under its own terms: [Koios terms](https://koios.rest/terms.html) and [privacy notice](https://koios.rest/privacy.html).',
  'Websites you have not connected learn only that the wallet is installed. With “Only sites I connected” on the DApps page, they cannot tell even that. When you click the wallet\'s toolbar button on a website, the wallet reads that site\'s address to offer showing the wallet to it; the address stays in session memory.',
  'The wallet reads your clipboard only when you click Paste, and empties it after you paste a recovery phrase.',
];

export const neverList = [
  'No account, sign-up or email address is needed.',
  'No analytics, telemetry, crash reports, advertising or tracking. The wallet can only connect to Koios; the browser blocks every other connection.',
  'We never receive your recovery phrase, keys, password, addresses, balances or the websites you visit.',
  "The scripts the wallet adds to websites only pass requests between the site and the wallet. They do not read the page's content.",
  "All of the wallet's code ships inside the extension. It cannot download and run code from the internet.",
];

export const permsTable: Table = {
  head: ['Permission', 'Why the wallet needs it'],
  rows: [
    ['Storage', 'Keep the encrypted wallet and its settings in this browser'],
    ['Alarms', 'Lock the wallet after the auto-lock delay you chose'],
    ['Idle', 'Lock the wallet when your computer or screen locks'],
    [
      'Scripting',
      'Add the Cardano dApp connector (CIP-30) to websites, so they can ask to connect. With “Only sites I connected”, only to those sites',
    ],
    [
      'Access to https websites, http://localhost and http://127.0.0.1',
      'Where the connector may run; localhost lets developers test their dApps',
    ],
    ['Access to the three Koios addresses', 'Read blockchain data and submit transactions'],
  ],
};

export const choicesList = [
  "**Hide amounts:** the eye button next to a page's title hides balances and amounts on screen.",
  '**Websites:** on the DApps page, choose whether every website or only connected ones can see the wallet, and disconnect any website. A disconnected website loses access at once.',
  '**Locking:** lock the wallet at any time, and set how soon it locks by itself in Settings.',
  '**Koios:** choose the network, and add your own Koios API token, in Settings.',
  '**Erase everything:** Settings → Remove wallet (or Remove all wallets) deletes every wallet, account and setting from this browser. Uninstalling the extension deletes its data too. Keep your recovery phrases: without them, funds cannot be restored.',
];

export const moreParagraphs = [
  '**Security.** The wallet encrypts its data at rest and asks for your password before every signature. After five wrong passwords, each further try has to wait, up to one hour. It locks itself after the delay you set and whenever your computer locks. No software can protect a device that malware controls, so keep your computer and browser up to date. Report security issues to [on-chain.io@proton.me](mailto:on-chain.io@proton.me).',
  '**Children.** The wallet is not directed at children under 13, or under 16 in the European Union. It collects no data from anyone.',
  '**Changes.** We will publish any change to this policy at [this page](/privacy) and update its effective date. A change to what data leaves your device will also appear in the release notes before it takes effect.',
];

export const toc = [
  { id: 'storage', label: 'What the wallet stores on your device' },
  { id: 'leaves', label: 'What leaves your device' },
  { id: 'never', label: 'What we never collect or do' },
  { id: 'perms', label: 'Browser permissions' },
  { id: 'choices', label: 'Your choices' },
  { id: 'more', label: 'Security, children, changes and contact' },
];
