"use strict";
/* Mirror of realm/cooporder.gno rules. Amounts here are whole GNOT for
   readability; the realm counts ugnot (1 GNOT = 1,000,000 ugnot). */
const MEMBERS = ["Aster (organiser)", "Bekele", "Chaltu", "Dawit", "Elsa"];
const TARGET = 1000, DEPOSIT_PCT = 30, DEADLINE = 1000;
let s;
function reset() {
  s = { height: 900, state: "open", raised: 0, released: 0,
        paid: {}, votes: {}, refunded: {}, receipts: [] };
  render("Demo order reset. Five demo members, target 1,000 GNOT.");
}
function actor() { return document.getElementById("actor").value; }
function receipt(text) { s.receipts.push("block " + s.height + "  " + text); }
function fail(msg) { render(msg); }
function contribute(who, amount) {
  if (s.state !== "open") return "Order is " + s.state + "; contributions are closed.";
  if (s.height > DEADLINE) return "Deadline passed. Refunds are open instead.";
  if (!(amount > 0)) return "Enter an amount above zero.";
  if (s.raised + amount > TARGET) return "That passes the target. Shortfall is " + (TARGET - s.raised) + " GNOT.";
  s.paid[who] = (s.paid[who] || 0) + amount;
  s.raised += amount; s.height += 3;
  receipt(who + " paid " + amount + " GNOT (" + s.raised + "/" + TARGET + ")");
  if (s.raised === TARGET) { s.state = "funded"; receipt("Target met. Order FUNDED."); }
  return null;
}
function releaseDeposit() {
  if (s.state !== "funded") return "Deposit releases only once the target is met.";
  if (s.released) return "Deposit already released.";
  s.released = TARGET * DEPOSIT_PCT / 100; s.height += 2;
  receipt("Deposit " + s.released + " GNOT released to supplier.");
  return null;
}
function vote(who) {
  if (s.state !== "funded") return "Delivery votes open on a funded order.";
  if (!s.released) return "Release the deposit before delivery votes.";
  if (!s.paid[who]) return who + " paid nothing, so cannot confirm delivery.";
  if (s.votes[who]) return who + " already voted.";
  s.votes[who] = true; s.height += 2;
  const payers = Object.keys(s.paid).length, votes = Object.keys(s.votes).length;
  receipt(who + " confirmed delivery (" + votes + "/" + payers + " votes).");
  if (votes * 2 > payers) {
    const rest = TARGET - s.released;
    s.released = TARGET; s.state = "delivered";
    receipt("Quorum reached. Balance " + rest + " GNOT released. Order DELIVERED.");
  }
  return null;
}
function expire() {
  if (s.state !== "open") return "Only an open, short order can expire. This one is " + s.state + ".";
  s.height = DEADLINE + 1; s.state = "expired";
  receipt("Deadline passed at " + s.raised + "/" + TARGET + " GNOT. Refunds open.");
  return null;
}
function refund(who) {
  if (s.state !== "expired") return "Refunds open only after expiry short of target.";
  if (!s.paid[who]) return who + " paid nothing into this order.";
  if (s.refunded[who]) return who + " was already refunded.";
  s.refunded[who] = true; s.height += 2;
  receipt(who + " refunded " + s.paid[who] + " GNOT.");
  return null;
}
function render(msg) {
  const $ = id => document.getElementById(id);
  $("stamp").textContent = s.state.toUpperCase();
  $("stamp").className = "stamp " + s.state;
  $("figRaised").textContent = s.raised.toLocaleString() + " GNOT";
  $("figReleased").textContent = s.released.toLocaleString() + " GNOT";
  $("figHeight").textContent = s.height.toLocaleString();
  $("barFill").style.width = (s.raised / TARGET * 100) + "%";
  $("barLabel").textContent = s.raised.toLocaleString() + " of 1,000 GNOT pooled";
  $("rows").innerHTML = MEMBERS.map(m => {
    const paid = s.paid[m] || 0;
    const voteCell = s.votes[m] ? '<span class="paid-tag">Confirmed</span>'
      : paid ? '<span class="wait-tag">Waiting</span>' : '<span class="muted">Not paid</span>';
    return "<tr><td>" + m + (s.refunded[m] ? ' <span class="wait-tag">refunded</span>' : "") +
      '</td><td class="num">' + paid.toLocaleString() + ' GNOT</td>' +
      '<td><div class="share"><span style="width:' + (paid / TARGET * 100) + '%"></span></div></td>' +
      "<td>" + voteCell + "</td></tr>";
  }).join("");
  $("emptyState").hidden = s.raised > 0;
  const payers = Object.keys(s.paid).length, votes = Object.keys(s.votes).length;
  $("contributeHint").textContent = s.state === "open"
    ? "Shortfall: " + (TARGET - s.raised) + " GNOT. Overpaying past the target is refused, like the realm."
    : "Closed: order is " + s.state + ".";
  $("depositHint").textContent = s.released ? "Released: " + s.released + " GNOT so far."
    : s.state === "funded" ? "Ready: 300 GNOT to the supplier." : "Locked until the target is met.";
  $("voteHint").textContent = "Quorum is more than half of paying members. Now " + votes + " of " + payers + " votes.";
  $("refundHint").textContent = s.state === "expired" ? "Each member pulls back exactly what they paid."
    : "If the deadline passes short, contributions return in full.";
  $("btnContribute").disabled = s.state !== "open";
  $("btnDeposit").disabled = !(s.state === "funded" && !s.released);
  $("btnVote").disabled = !(s.state === "funded" && s.released);
  $("btnExpire").disabled = s.state !== "open";
  $("btnRefund").disabled = s.state !== "expired";
  document.querySelectorAll("#steps li").forEach(li => {
    const step = li.dataset.step;
    li.className =
      (step === "open" && s.raised > 0) || (step === "funded" && s.released > 0) ||
      (step === "votes" && s.state === "delivered") || (step === "delivered" && s.state === "delivered")
        ? "done" : (step === s.state || (step === "votes" && s.state === "funded" && s.released)) ? "now" : "";
  });
  $("receipts").innerHTML = s.receipts.length
    ? s.receipts.map(r => "<li>" + r + "</li>").join("")
    : '<li class="muted">No receipts yet. Every money movement writes one line here, like the realm event log.</li>';
  if (msg) $("status").textContent = msg;
}
document.getElementById("actor").innerHTML = MEMBERS.map(m => "<option>" + m + "</option>").join("");
document.getElementById("btnContribute").onclick = () => {
  const err = contribute(actor(), Number(document.getElementById("amount").value));
  err ? fail(err) : render(actor() + " contribution recorded.");
};
document.getElementById("btnDeposit").onclick = () => { const e = releaseDeposit(); e ? fail(e) : render("Deposit released to supplier."); };
document.getElementById("btnVote").onclick = () => { const e = vote(actor()); e ? fail(e) : render("Delivery vote recorded for " + actor() + "."); };
document.getElementById("btnExpire").onclick = () => { const e = expire(); e ? fail(e) : render("Order expired short of target. Refunds open."); };
document.getElementById("btnRefund").onclick = () => { const e = refund(actor()); e ? fail(e) : render(actor() + " refunded in full."); };
document.getElementById("btnReset").onclick = reset;
/* Demo seed so the first screen shows a working ledger, labelled demo. */
reset();
contribute("Aster (organiser)", 250); contribute("Bekele", 200); contribute("Chaltu", 150);
render("Demo order seeded: 600 of 1,000 GNOT pooled by three members. Add 400 to fund it.");
