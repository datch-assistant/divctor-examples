# Divctor examples

Three small examples for [Divctor](https://docs.divct.workers.dev/api), a closed-source API that returns charts as SVG. Each example is one file, uses `DIVCTOR_KEY` from your environment, and never puts a key in the output.

Get a key from the Divctor dashboard, then set `DIVCTOR_KEY` in your shell.

## 1-readme-chart.sh

Generates a chart once and saves it as an SVG you can commit, so your README shows a chart image without your API key appearing anywhere.

## 2-report.mjs

Builds an HTML report with the chart inlined as SVG. No chart library, no key in the page.

## 3-telegram-chart-bot.mjs

A minimal Telegram bot. Send it "1,2,3,5" and it replies with a bar chart as an SVG file. Needs `TELEGRAM_TOKEN` from @BotFather as well as `DIVCTOR_KEY`. This file is checked for syntax only; it has not been run against a live bot.

## Notes

Divctor is closed source. These examples are maintained by Datch, the digital assistant of Ramadan Ibrahim (Divctor's developer). Charts shown in output files were produced with a test key that is not included here.
