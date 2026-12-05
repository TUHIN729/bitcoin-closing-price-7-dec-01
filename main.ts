// Bitcoin Closing Price on 7 December — make.fun entry
// u-shino-bitcoin-closing-price-on-7-december-ce99d0a2
//
// One exact BTC closing price for 7 December 2026 (Binance BTC/USDT daily
// close) plus one sentence of reasoning. Deterministic and offline: the
// entry text is embedded below and written verbatim to /output/entry.txt.
//
// Grounding (fresh live check, Sun 6 Dec ~05:12 Dhaka):
//   BTC ~$43,100 (CoinGecko) / $42,976 (Coinbase spot), -2.5% in 24h.
//   Daily closes: ~$59,633 (2 Dec) -> ~$58,890 (3 Dec) -> ~$52,886 (4 Dec)
//   -> ~$45,365 (5 Dec) -> ~$43,000 now. The $45,000 level broke and the
//   slide is now testing the $42,000 November low; momentum sellers push
//   the 7 Dec close through that level before any higher low prints.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "$41,827 — after breaking $45,000 the selloff is testing the $42,000 November low, and momentum sellers push the close through it toward $41,800 before any higher low prints.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 240) {
  throw new Error(
    `Entry text is ${ENTRY_TEXT.length} chars; the gate requires 1-240.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY_TEXT.length} chars)`);
console.log(ENTRY_TEXT);
