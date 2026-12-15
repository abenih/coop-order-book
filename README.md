# Co-op Order Book

Group-purchase escrow on Gno.land, built for the Gnome Tavern Hackathon
(DoraHacks, submissions close 18 December 2026 01:00 UTC).

A farmer cooperative pools member money for one bulk order from one
supplier. The realm holds the pool. The supplier gets a deposit share
only when the funding target is met, the balance only after a quorum of
paying members confirms delivery, and every member is refunded if the
deadline passes short of target. The organiser cannot move pooled money
any other way.

## Why this problem

Co-ops already pool cash for seed, fertiliser and feed, and the weak
point is trust: one person holds the money, receipts are paper, and a
supplier who takes a deposit early has little reason to deliver on time.
This realm makes the ledger public and the release rules automatic.

## What is in this repo

- `realm/cooporder.gno`: the genuine Gno realm. Entry points
  `CreateOrder`, `Contribute` (payable, exact ugnot, overpay past the
  target refused), `ReleaseDeposit`, `ConfirmDelivery` (quorum vote,
  balance released in the same call), `Refund`, and `Render` for gnoweb.
- `realm/cooporder_test.gno`: state-machine tests for the full flow,
  guards, expiry refunds and input validation.
- `web/`: a labelled demo ledger mirroring the realm rules with demo
  members, so the flow can be run in a browser without a wallet.
  `node web/logic.test.mjs` asserts the same money rules.
- `DESIGN.md`: art direction committed before app code.
- `VIDEO-SCRIPT.md`, `SUBMISSION.md`: demo shot list and submission pack.

## Honest state, 15 December 2026

Built and logic-tested. Not yet deployed to the Onyx testnet. Deploy
needs a deployer key funded from the faucet at faucet.gno.land, which
has an hCaptcha step a human or live browser must clear. No mainnet
deployment is required for submission; mainnet matters only for the
conditional Builder Retention prizes, and mainnet GNOT costs real money,
so it is not attempted here.

Realm tests are written but were not run in the build run that produced
this pack: the Gno toolchain needs its source tree as GNOROOT, and that
checkout was stopped by an execution-risk check pending approval. Run
them before deploying, they are the first deploy step below.

## Deploy to Onyx testnet (free, no card)

```sh
# 1. Toolchain (official installer) and source tree for GNOROOT
curl -fsSL https://raw.githubusercontent.com/gnolang/gno/master/misc/install.sh | sh
export PATH="$PATH:$HOME/.gno/bin"
git clone --depth 1 --branch v1.9.0 https://github.com/gnolang/gno.git ~/gno
export GNOROOT=$HOME/gno

# 2. Test first. Do not deploy on red.
cd realm
gno fmt ./...
gno lint ./...
gno test ./...

# 3. Deployer key. Save the mnemonic in 1Password, never in this repo.
gnokey add cooporder
gnokey list   # copy the g1... address

# 4. Fund it: faucet.gno.land, paste the g1 address, pick the current
#    testnet (Onyx), clear the hCaptcha. Then confirm the balance:
gnokey query bank/balances/<g1-addr> -remote https://rpc.latest.testnets.gno.land:443

# 5. Set the module path to your own namespace, then deploy.
#    Edit realm/gnomod.toml: module = "gno.land/r/<g1-addr>/cooporder"
gnokey maketx addpkg \
  -pkgpath "gno.land/r/<g1-addr>/cooporder" \
  -pkgdir . \
  -gas-fee 5000ugnot -gas-wanted 5000000 \
  -chainid onyx-1 -remote https://rpc.latest.testnets.gno.land:443 \
  cooporder

# 6. Live at https://latest.testnets.gno.land/r/<g1-addr>/cooporder
#    Create a demo order and run one contribution so Render shows state.
```

Storage deposit is about 100 ugnot per byte of code and state, paid from
the faucet balance. If `addpkg` reports a CLA error, sign once at
`r/sys/cla` and retry. If a call fails right after deploy, wait a few
seconds for the package to enable and retry.

## Run the demo ledger

Open `web/index.html`, or serve the folder:
`python3 -m http.server 8415 --directory web`

## Licence

MIT, see LICENSE.
