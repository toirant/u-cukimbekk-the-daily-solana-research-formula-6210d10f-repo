// The Daily Solana Research Formula — make.fun entry.
// Deterministic, self-contained: writes the formula text to /output/entry.txt.
// No network, no secrets, no files read outside this repo.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The formula: an ordered daily loop — data in, signals computed, scored,
// alerted with dedupe, guarded against real-world failure. 596 chars.
const ENTRY =
  "1) 06:00 UTC cron pulls CoinGecko + Binance SOL/USDT, Helius tx counts/active wallets, Birdeye DEX volume, LunarCrush sentiment, Coinglass funding. " +
  "2) Compute 24h %chg, volume vs 30d median, new launches, whales >$100k, funding >0.05% flag. " +
  "3) GPT-5 scores 0-10 vs yesterday; act only if score >=7 AND 2+ independent signals agree. " +
  "4) Alerts: Telegram bot, PagerDuty if score >=9; dedupe 6h/signal, mute <3% moves, repeat sentiment. " +
  "5) Guardrails: Helius 10 RPS + 3 retries with backoff, cache CoinGecko 60s, missing feed -> last-good + Slack warning, $5/day cost cap, 2 missed runs page on-call.";

// Fail loudly, before writing, if the text ever drifts outside the gate.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt would be ${ENTRY.length} chars — outside the 1-600 gate`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify: what landed on disk is exactly what we wrote.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch on /output/entry.txt");
}
console.log(`Wrote ${ENTRY.length} chars to ${outPath} (verified)`);
