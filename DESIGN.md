# Co-op Order Book, design direction

Written before app code, 15 December 2026.

## The job

User: a farmer cooperative organiser pooling members' money for a bulk
input order (seed, fertiliser, feed) from one supplier.
Job: prove every member paid, hold the pool in escrow, release a deposit
to the supplier only when the target is met, release the rest only when
members confirm delivery, refund everyone if the deadline passes short.
Core flow: create order, members contribute, target met, deposit released,
delivery votes reach quorum, balance released. Every step is on the ledger.

## Art direction: the co-op ledger book

Family: ledger-paper. The subject's own artifacts are the ruled
contribution book, the stamped receipt, the sack label and the weighbridge
ticket. The screen is a ledger spread: ruled rows, tabular amounts, a
stamp for state changes, a torn-ticket summary rail. Not a SaaS dashboard,
not a crypto terminal. Boldness is spent in one place: the state stamp.

Reference anchors taken and refused: Wave and M-Pesa agent ledgers (taken:
amount-first rows, plain words; refused: phone-menu density), Discourse
trust levels (refused: forum chrome), Uniswap pool pages (refused: dark
terminal, gradient). Competitor realms seen on Onyx before choosing:
rotating savings (arisan, twice), bounty escrow, dice, cellar game,
competition chest. This build is group-purchase escrow with delivery
quorum, which none of those do.

## Colours, each with a job

- Ink teal #123f3a: headings, ledger rules, primary buttons.
- Paper #edf1e9: page ground, pale ledger green-grey, never pure white. Scanner flagged the first cream ground with the red stamp as a default cluster, so the ground moved cool.
- Ledger green #1d7a4f: paid, funded, released. Money that moved right.
- Stamp red #b23a2e: expired, refunded, short of target. The stamp ink.
- Marigold #d99a26: pending votes and the target marker. Waiting money.
- Slate text #2c2c28 on paper; muted #6b6a60 for secondary rows.

## Type

Display: Palatino, Iowan Old Style, Georgia serif, at least 2.5x body.
Body: Avenir Next, Segoe UI, Helvetica. Amounts and addresses:
ui-monospace, tabular. No Inter, no gradient text.

## Layout and signature

Desktop: left ticket rail (order summary, target bar, state stamp),
right ledger (member rows, contribution bars, vote row, action panel).
Mobile: ticket on top, sticky action bar at the bottom with the one next
action. Signature detail: the rotated state stamp (FUNDED, DELIVERED,
REFUNDED) struck across the ticket when state changes.

Spacing scale 4/8/12/16/24/32. Radius: 2px on ledger surfaces, 999px only
on the stamp ring and member chips. Most surfaces flat with hairlines.

## States

Empty (no orders, teach create), loading (skeleton rows), error (plain
words plus retry), success (stamp plus receipt line), disabled (action
named with its blocker), permission (only organiser, only paid members),
short-of-target, expired-refundable, delivered-closed. Focus visible,
AA contrast, reduced motion respected, 320px no overflow.

## Honesty labels

The web app is a labelled simulator mirroring the realm rules with demo
members and demo amounts. It never claims a live deployment. The realm
source, deploy commands and the exact faucet gate are in README.md.
