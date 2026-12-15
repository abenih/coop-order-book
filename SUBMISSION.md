# Gnome Tavern submission pack, Co-op Order Book

Event: https://dorahacks.io/hackathon/gnome-tavern
Deadline: 18 December 2026 01:00 UTC = 04:00 EAT.
File target: 17 December evening EAT, not at the deadline.
Registered account on file: dorahacks@satiralabs.com (13 December).
Prize: $40,000 in GNOT total, $10,000 upfront (1st $2,000, 2nd $1,000,
14 Builder Awards of $500), up to $30,000 conditional retention.
Judging: technical 40, user appeal 20, creativity 20, docs and demo 20.
Winners complete KYC 21-22 December before payout.

## Verified state, 15 December 2026 evening EAT (lane A re-check)

- Live realm on Onyx (onyx-1), Render page read back 15 Dec:
  https://latest.testnets.gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder
  Order 1: Bale seed order, 120 bags certified wheat seed, state open,
  raised 0.4 GNOT of 1 GNOT, released 0, members paid 1, delivery
  votes 0, deadline height 1979503.
- Public repo, read back 15 Dec, MIT, default branch master:
  https://github.com/abenih/coop-order-book
  Commit at read-back: 46afd69fc51130057932a6384a4a0ed081a5b1f0.
  The 15 Dec evening edits in this pack (web live links, fresh
  screenshots, this file, VIDEO-SCRIPT.md) still need one push to
  that repo before filing, so judges see the same text.
- Realm tests re-run on satira-twin, GNOROOT v1.9.0 tree:
  gno fmt -diff clean, gno lint clean, gno test -v 4/4 PASS
  (TestFullFlow, TestGuards, TestRefundAfterExpiry,
  TestCreateValidation), ok 1.55s. Realm files on satira-twin are
  byte-identical to this folder (md5 checked).
  node web/logic.test.mjs: all assertions pass.
- Demo video coop-demo.mp4: 84.0s, 1280x720, h264, 25fps,
  683,156 bytes, md5 3d9a2d0211a007a976f2889fe913265c.
  Frames checked at 0:02, 0:15, 0:35, 0:59, 1:07, 1:20, 1:23:
  captioned demo flow, live Onyx page with URL at about 1:00-1:14,
  close naming public repo and MIT. No blank or broken frames.
- Screenshots fresh 15 Dec evening on satira-twin (Chrome headless):
  coop-desktop.png 1440x1100 md5 78e9c763ccec3288134dc825ed8da93a,
  coop-mobile.png 390x844 md5 2f55cfe7e63c642f54dbe16d20902938,
  coop-live.png 1280x900 (live Render page, unchanged).
  Demo ledger now links the live realm and the repo in its header;
  the old "not a live deployment" line is gone.
- Anti-slop scan of web/: avoid-ai-design detect, 4 files,
  0 findings (P0 0, P1 0, P2 0). Ledger-paper direction in DESIGN.md.
- Mainnet is NOT a submission requirement. It only gates the
  conditional retention prizes. Mainnet GNOT costs real money and
  has no faucet, so no mainnet deploy is attempted.

## Remaining browser gates for the parent lane, in order

1. Push the 15 Dec evening edits to https://github.com/abenih/coop-order-book
   (gh auth route on the Arch PC, account abenih), then read the
   public README back and confirm the new screenshots render.
2. Upload coop-demo.mp4 to YouTube unlisted with the exact metadata
   below. Copy the watch URL back into the DoraHacks video field.
3. DoraHacks form as dorahacks@satiralabs.com, paste the fields
   below exactly, attach coop-live.png, coop-desktop.png and
   coop-mobile.png if the form takes images, submit by
   17 December evening EAT. Screenshot the submitted BUIDL page
   and record its URL.

## DoraHacks fields, paste exactly

Project name / title:
Co-op Order Book

Short description (one line):
Group-purchase escrow on Gno.land: co-op members pool GNOT for one bulk order, the supplier is paid a deposit at full funding and the balance only after members confirm delivery.

Tags (pick these if offered, in this order):
Gno.land, Gno, Go, Smart Contracts, DeFi, dApps, Blockchain, Social

Team:
Abenezer Habtamu (solo builder)

GitHub / code link:
https://github.com/abenih/coop-order-book

Live demo / testnet link:
https://latest.testnets.gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder

Demo video link:
PASTE YOUTUBE UNLISTED URL HERE (upload coop-demo.mp4, metadata below)

Long description:
Co-op Order Book is group-purchase escrow for cooperatives pooling member money for one bulk order from one supplier.

Co-ops already pool cash for seed, fertiliser and feed, and the weak point is trust: one person holds the money, receipts are paper, and a supplier who takes a deposit early has little reason to deliver on time. This realm makes the ledger public and the release rules automatic. The organiser cannot move pooled money any other way.

How it works:
1. The organiser creates an order with a supplier, a target in ugnot, a deposit percent and a deadline height.
2. Members contribute with Contribute, attaching exact ugnot. Overpaying past the target is refused, so nobody can overshoot the pool.
3. At full funding the order flips to funded and the organiser can release the deposit share to the supplier, once.
4. Paying members confirm delivery with ConfirmDelivery. When votes pass half of paying members, the remaining balance releases to the supplier in the same call.
5. If the deadline height passes short of target, every member pulls back exactly what they paid with Refund. No organiser discretion.

Money safety follows the Gno pattern used by live Onyx realms: payable entry points require a direct user call before reading the attached coins, non-payable entry points reject attached coins so nothing is stranded, and state changes happen before any banker send.

Live proof: the realm is deployed on the Onyx testnet (chain onyx-1) at https://latest.testnets.gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder with Order 1 (Bale seed order, 120 bags certified wheat seed) open, raised 0.4 of 1 GNOT, 1 member paid, 0 released, deadline height 1979503. The Render page shows that real state to anyone, no wallet needed.

The repo also carries a labelled demo ledger (web/) that mirrors the realm rules with demo members, so judges can run the full flow in a browser without a wallet: contribute to funded, release the 30 percent deposit, vote to quorum, or expire and refund. The demo data is labelled as demo on the page, and the page links the live realm.

Tests: gno fmt and gno lint clean, gno test 4/4 PASS (full flow, guards, refund after expiry, create validation) on the official v1.9.0 toolchain, plus node web/logic.test.mjs asserting the same money rules in the demo ledger. Public repo, MIT licence: https://github.com/abenih/coop-order-book

## YouTube unlisted upload, exact metadata

File: coop-demo.mp4 (84 seconds, 1280x720)
Visibility: Unlisted
Title:
Co-op Order Book: group-purchase escrow on Gno.land (Gnome Tavern demo)

Description:
Co-op Order Book is group-purchase escrow for cooperatives pooling member money for one bulk order. Members contribute ugnot to a Gno realm; the supplier receives a deposit share only when the target is met, the balance only after a quorum of paying members confirms delivery, and everyone is refunded if the deadline passes short.

0:00 The problem and the demo ledger (demo members, demo GNOT)
0:14 Contribute to full funding, overpay refused
0:26 Release the 30 percent deposit
0:38 Delivery votes reach quorum, balance releases
0:50 Short at the deadline, full refunds
1:00 Live on the Onyx testnet, Order 1 raised 0.4 of 1 GNOT
1:14 Close

Live realm: https://latest.testnets.gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder
Public repo (MIT): https://github.com/abenih/coop-order-book
Built for the Gnome Tavern Hackathon on DoraHacks.

Tags:
Gno.land, Gno, Gnome Tavern, hackathon, smart contracts, escrow, cooperative, DeFi, Go, testnet

Thumbnail: coop-live.png if the uploader accepts it, else the
default frame near 1:07 (live Onyx page). Audience: not made for
kids. No paid promotion. Comments on is fine.
