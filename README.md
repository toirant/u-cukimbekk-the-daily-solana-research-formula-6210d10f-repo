# The Daily Solana Research Formula

make.fun bounty entry — a practical AI workflow formula for automating daily Solana market research and alerting.

[![make.fun badge](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/toirant/u-cukimbekk-the-daily-solana-research-formula-6210d10f-repo/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/toirant/u-cukimbekk-the-daily-solana-research-formula-6210d10f-repo/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

## Entry

`main.ts` (Node 22) writes the formula text to `/output/entry.txt` — deterministic, self-contained, no network, no secrets.

Run it:

```sh
node main.ts
```

## Formula

1. 06:00 UTC cron pulls CoinGecko + Binance SOL/USDT, Helius tx counts/active wallets, Birdeye DEX volume, LunarCrush sentiment, Coinglass funding.
2. Compute 24h %chg, volume vs 30d median, new launches, whales >$100k, funding >0.05% flag.
3. GPT-5 scores 0-10 vs yesterday; act only if score >=7 AND 2+ independent signals agree.
4. Alerts: Telegram bot, PagerDuty if score >=9; dedupe 6h/signal, mute <3% moves, repeat sentiment.
5. Guardrails: Helius 10 RPS + 3 retries with backoff, cache CoinGecko 60s, missing feed -> last-good + Slack warning, $5/day cost cap, 2 missed runs page on-call.
