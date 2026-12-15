# Co-op Order Book

Group-purchase escrow on Gno.land, built for the Gnome Tavern Hackathon
(DoraHacks, submissions close 18 December 2026 01:00 UTC).

Live on the Onyx testnet:
https://latest.testnets.gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder
Public repo: https://github.com/abenih/coop-order-book
Demo video: `coop-demo.mp4` in this repo (84 seconds, captioned).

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

Built, formatted, linted and realm-tested on satira-twin with the
official Gno toolchain (v1.9.0 source tree as GNOROOT):

```
gno fmt -diff ./...   # clean, no diff
gno lint ./...        # clean, exit 0
gno test -v ./...     # TestFullFlow, TestGuards, TestRefundAfterExpiry,
                      # TestCreateValidation: all PASS (re-run 15 Dec
                      # evening on satira-twin, ok 1.55s)
node web/logic.test.mjs  # all assertions pass
```

Deployer key: `g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x`
(mnemonic and keybase passphrase in 1Password, never in this repo).
Realm path: `gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder`.

Deployed live on the Onyx testnet (chain `onyx-1`), 15 December 2026:
https://latest.testnets.gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder

The live Render page shows real state: Order 1, Bale seed order,
120 bags certified wheat seed, state open, raised 0.4 GNOT of 1 GNOT,
1 member paid, 0 released to supplier, deadline height 1979503.
Demo video `coop-demo.mp4` (84 seconds, captioned) walks the labelled
demo ledger, then cuts to this live Render page at 1:00.

No mainnet deployment is required for submission; mainnet matters
only for the conditional Builder Retention prizes, and mainnet GNOT
costs real money, so it is not attempted here.

## Screenshots

Live Onyx Render page, Order 1 raised 0.4 of 1 GNOT:

![Co-op Order Book live on Onyx testnet](coop-live.png)

Labelled demo ledger:

![Co-op Order Book demo ledger, desktop](coop-desktop.png)

![Co-op Order Book demo ledger, mobile](coop-mobile.png)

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

# 5. Module path is already set in realm/gnomod.toml to the deployer
#    namespace. Deploy (keybase passphrase via stdin pipe from
#    1Password, never typed into a file or screenshot):
gnokey maketx addpkg \
  -pkgpath "gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder" \
  -pkgdir . \
  -gas-fee 5000ugnot -gas-wanted 5000000 \
  -chainid onyx-1 -remote https://rpc.latest.testnets.gno.land:443 \
  -broadcast -insecure-password-stdin \
  cooporder

# 6. Live at https://latest.testnets.gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder
#    Then create one demo order and one contribution so Render shows
#    real state, for example:
#    gnokey maketx call -pkgpath "gno.land/r/g1rnelmur4yhnnr6p2my7dnv5rnajk232wagtd7x/cooporder" \
#      -func CreateOrder -args "Bale seed order" \
#      -args "120 bags certified wheat seed" -args "<supplier-g1>" \
#      -args 1000000 -args 30 -args 100000 \
#      -gas-fee 5000ugnot -gas-wanted 3000000 -chainid onyx-1 \
#      -remote https://rpc.latest.testnets.gno.land:443 \
#      -broadcast -insecure-password-stdin cooporder
#    Contribute: same form, -func Contribute -args 1 -send 400000ugnot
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
