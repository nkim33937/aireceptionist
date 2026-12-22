# aireceptionist

AI phone receptionist and booking website for Salon Bona, a Korean hair salon in Fullerton, CA. What each file is and how to run the demo: README.md.

- `web/salon-data.js` is the one source of salon data. After editing it, run `node receptionist/build-prompt.js` to regenerate `receptionist/system-prompt.txt` and `receptionist/aireceptionist/salon-bona.yaml`. Never hand-edit the generated files. The open times are real dates, so the command changes them every day: commit regenerated files only when you mean to update the demo.
- `web/` holds the browser pages (open the HTML files directly, no server). `pitch/` holds the decks. `docs/plan.md` is the current plan; `docs/research/` holds the reports behind it.
- Prices, durations and stylist names in `web/salon-data.js` are samples until the owner confirms them.

## Working together

- `main` accepts changes only through squash-merged pull requests. Never push to `main`, never force-push it, never delete it.
- Work on a short-lived branch (`feat/…`, `fix/…`, `docs/…`, `chore/…`) and open a PR. The PR title and body become the commit on `main`, so write them for someone reading the history.
- Never commit secrets: API keys, Twilio or Vapi credentials, `.env` files. The repo is public.
- Never commit call recordings, transcripts or customer phone numbers.
- Repository settings live on GitHub and are recorded in `.github/settings/`. Change both in the same PR.
