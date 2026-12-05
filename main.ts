import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Tomorrow: one exact call for the Binance BTC/USDT daily
// close at 00:00 UTC on 7 December 2026 (the Sunday candle close).
// Data snapshot: 2026-12-05 19:43:38 UTC, BTC/USDT 42,905.38 (Binance via
// Finnhub); Dec 5 low 40,832.87; Dec 4 close 45,500; Saturday rebound high
// 44,833 (17:43 UTC snapshot). Level math (computed, not asserted):
//   flush leg Dec 2 close 58,934.83 -> Dec 5 low 40,832.87 (18,101.96 pts);
//   23.6% retracement = 40,832.87 + 0.236 * 18,101.96 = 45,105.
//   Bracket: floor = 40,833 flush wick ($3.79B longs liquidated, forced
//   selling exhausted), ceiling = 45,105 retracement under Friday's 45,500
//   close (Saturday's rebound already died at 44,833 below both).
//   Call = bracket midpoint (40,833 + 45,105) / 2 = 42,969, where spot
//   already sits (42,905, -0.15% from the midpoint) heading into Sunday's
//   thin book with ETF desks shut until Monday.
const entry =
  "$42,969 — Binance BTC/USDT close at 00:00 UTC on 7 December. Saturday's rebound died at $44,833 under Friday's $45,500 close, and with $3.79B of longs flushed at the $40,833 wick, Sunday's thin book pins the close at $42,969, midpoint of that wick and the $45,105 retracement.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
