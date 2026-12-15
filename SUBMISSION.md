# Gnome Tavern submission pack

Event: https://dorahacks.io/hackathon/gnome-tavern
Deadline: 18 December 2026 01:00 UTC = 04:00 EAT.
Registered account on file: dorahacks@satiralabs.com (13 December).
Prize: $40,000 in GNOT total, $10,000 upfront (1st $2,000, 2nd $1,000,
14 Builder Awards of $500), up to $30,000 conditional retention.
Judging: technical 40, user appeal 20, creativity 20, docs and demo 20.
Winners complete KYC 21-22 December before payout.

## Verified requirements (official page + organiser summaries, 15 Dec)

- Live deployment on the Gno.land testnet (Onyx) with the link.
- Public code repository with a genuine Gno realm or package.
- README and a demo video of the working project.
- Short project description. Project name must not start with the
  platform name; "Co-op Order Book" is safe.
- Mainnet is NOT a submission requirement. It only gates the
  conditional retention prizes (live on mainnet, monthly releases,
  user and transaction thresholds). Mainnet GNOT costs real money and
  has no faucet, so no mainnet deploy is attempted.

## Exact remaining steps, in order

1. Approve running the Gno toolchain against its source tree, then run
   `gno fmt`, `gno lint`, `gno test` in realm/ on satira-twin. Fix any
   compile errors (address literals in tests are the known risk).
2. Create deployer key with gnokey on satira-twin, mnemonic to
   1Password by pipe, never printed or committed.
3. Live browser: faucet.gno.land hCaptcha for the deployer g1 address
   on Onyx. This is the one human/browser gate. No card, no identity.
4. addpkg deploy per README, create one demo order, one contribution,
   capture the live Render URL and a screenshot.
5. Publish this folder as a public GitHub repo (flagged public
   commitment), MIT licence already in place.
6. Record the demo video from VIDEO-SCRIPT.md, upload unlisted/public
   per DoraHacks field, paste link.
7. Live browser: DoraHacks submission form on the registered
   dorahacks@satiralabs.com account: name, description below, repo
   link, testnet link, video link. Submit by 17 December evening EAT,
   not at the 04:00 deadline.

## Description for the form

Co-op Order Book is group-purchase escrow for cooperatives pooling
member money for one bulk order. Members contribute ugnot to a Gno
realm; the supplier receives a deposit share only when the target is
met, the balance only after a quorum of paying members confirms
delivery, and everyone is refunded if the deadline passes short. A
labelled demo ledger mirrors the realm rules so the full flow runs in
a browser without a wallet.
