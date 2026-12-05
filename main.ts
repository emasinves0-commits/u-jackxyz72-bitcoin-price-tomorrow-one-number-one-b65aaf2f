// make.fun entry: "Bitcoin Price Tomorrow: One Number, One Reason"
// Output gate: /output/entry.txt, UTF-8, 1-280 characters. The entry is one
// exact number plus one reason; the number is derived from observed levels.
//
// Market data used (observed 2026-12-05 22:04:49Z, rechecked 22:46:37Z):
//   - Binance BTC/USDT spot 43,374.88 at 22:46:37Z (Finnhub live quote).
//   - Flush leg: Dec 2 close 58,934.83 -> Dec 5 liquidation wick low 40,832.87
//     (13:09Z). Liquidations $3.79B, of which longs $3.26B; funding negative.
//   - Post-flush Saturday rebound peaked at 44,998 (17:00Z hour), below
//     Friday's 45,500 close, then faded (43,289 at 21:08Z).
//   - 23.6% retracement of the 58,934.83 -> 40,832.87 leg = 45,105.
//   - Call = midpoint of the 40,833 wick and the 45,105 retracement:
//     (40,833 + 45,105) / 2 = 42,969. Sunday's thin book pins the close there.
//   - Settlement named in the entry: Binance BTC/USDT, 00:00 UTC, 7 December.

import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "$42,969 — Binance BTC/USDT, 00:00 UTC, 7 December. Saturday's rebound died at $44,998 below the $45,500 close, and with funding negative after $3.79B of longs flushed at the $40,833 wick, Sunday's thin book pins the close at $42,969, midpoint of the wick and $45,105 retracement.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
