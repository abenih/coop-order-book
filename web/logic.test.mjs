// Runs web/app.js under a minimal DOM stub and asserts the money rules
// that mirror realm/cooporder.gno. Run: node web/logic.test.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert";

const els = {};
const mk = () => ({ textContent: "", innerHTML: "", className: "", hidden: false,
  disabled: false, value: "Bekele", style: {}, dataset: {}, onclick: null });
const ctx = { document: {
  getElementById: id => (els[id] ??= mk()),
  querySelectorAll: () => [],
}, console };
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("./app.js", import.meta.url), "utf8") +
  "\n;globalThis.__api={get s(){return s},contribute,releaseDeposit,vote,expire,refund,reset};", ctx);
Object.assign(ctx, ctx.__api);
Object.defineProperty(ctx, "s", { get: () => ctx.__api.s });

// Seeded demo: 600/1000 open.
assert.equal(ctx.s.raised, 600);
assert.equal(ctx.s.state, "open");
// Overpay refused, deposit locked, vote locked.
assert.match(ctx.contribute("Dawit", 401), /passes the target/);
assert.match(ctx.releaseDeposit(), /only once/);
assert.match(ctx.vote("Bekele"), /funded/);
// Fund it, deposit 30%, quorum of 4 payers needs 3 votes.
assert.equal(ctx.contribute("Dawit", 400), null);
assert.equal(ctx.s.state, "funded");
assert.equal(ctx.releaseDeposit(), null);
assert.equal(ctx.s.released, 300);
assert.match(ctx.vote("Elsa"), /paid nothing/);
ctx.vote("Aster (organiser)"); ctx.vote("Bekele");
assert.equal(ctx.s.state, "funded");
ctx.vote("Chaltu");
assert.equal(ctx.s.state, "delivered");
assert.equal(ctx.s.released, 1000);
// Expiry refund path.
ctx.reset();
ctx.contribute("Bekele", 100);
assert.match(ctx.refund("Bekele"), /only after expiry/);
assert.equal(ctx.expire(), null);
assert.equal(ctx.refund("Bekele"), null);
assert.match(ctx.refund("Bekele"), /already refunded/);
console.log("logic.test.mjs: all assertions pass");
