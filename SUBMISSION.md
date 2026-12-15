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

## Status, 15 December 2026 lane 2 run (satira-twin)

Done:
1. `gno fmt -diff` clean, `gno lint` clean, `gno test -v` 4/4 PASS
   (TestFullFlow, TestGuards, TestRefundAfterExpiry,
   TestCreateValidation) with GNOROOT v1.9.0 source tree on
   satira-twin. Address literals in tests were fine, no fix needed.
   The only compile blocker was the placeholder module path; gnomod
   now carries the real deployer namespace.
2. Deployer key `cooporder` created on satira-twin:
   g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x. Mnemonic (24 words) and
   keybase passphrase saved to 1Password agents vault by pipe only,
   item "Gno Onyx deployer - cooporder (Gnome Tavern)", read-back
   verified by field lengths. Staged mode-600 files shredded and
   verified gone. Keybase passphrase pipe from 1Password proven in a
   simulate-only addpkg: chain reached, sole error "account does not
   exist" because the faucet has not funded it yet.
3. Faucet funded and realm deployed live on Onyx (onyx-1),
   15 December 2026. Render URL:
   https://latest.testnets.gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder
   Order 1 Bale seed order created, 0.4 GNOT contributed of the
   1 GNOT target, state open, 1 member paid, deadline height
   1979503. Screenshot in repo as coop-live.png.
6a. Demo video re-cut with the live Render page: coop-demo.mp4,
   84s, 1280x720, captioned, scene 6 (1:00-1:14) shows the live
   Onyx page and URL, frame-checked at 0:59, 1:07 and 1:23.

Remaining, live-browser gates for the parent lane:
5. Publish this folder as a public GitHub repo (flagged public
   commitment). gh auth exists on the Arch PC route (account
   abenih), not on the VM or satira-twin. MIT licence in place,
   README has live screenshot, setup and testnet path.
6b. Upload coop-demo.mp4 to YouTube unlisted, get link.
7. DoraHacks form on dorahacks@satiralabs.com: name, description
   below, repo link, testnet link, video link. Submit by
   17 December evening EAT, not at the 04:00 deadline.

## Description for the form

Co-op Order Book is group-purchase escrow for cooperatives pooling
member money for one bulk order. Members contribute ugnot to a Gno
realm; the supplier receives a deposit share only when the target is
met, the balance only after a quorum of paying members confirms
delivery, and everyone is refunded if the deadline passes short. A
labelled demo ledger mirrors the realm rules so the full flow runs in
a browser without a wallet. Live on the Onyx testnet with Order 1
(Bale seed order) raised 0.4 of 1 GNOT:
https://latest.testnets.gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder
