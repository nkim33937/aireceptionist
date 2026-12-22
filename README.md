# aireceptionist

Pitch materials for an AI phone receptionist and a redesigned booking website.

## Layout

| Path | What it is |
|---|---|
| `web/index.html` | **Live demo + pitch.** A phone you "call", an AI receptionist that books into the stylists' calendar, the owner's Korean call summary, the customer's text confirmation, and a Korean/English pitch with an ROI calculator. |
| `web/site.html` | **Website redesign concept.** Book in 4 taps: service → stylist → time → name. Korean/English toggle. |
| `web/salon-data.js` | **The one file to edit:** services, prices, durations, stylists, hours, pricing. The demo, the website, the decks and the receptionist prompt all read from it. |
| `pitch/` | **10-slide pitch deck** in Korean (`deck.html`, `Salon-Bona-AI-Pitch.pdf`) and English (`deck-en.html`, `Salon-Bona-AI-Pitch-EN.pdf`). Open the HTML to present (← → keys, F for full screen) or send the PDF. Images are in `pitch/img/`. |
| `receptionist/SETUP.md` | **Live AI receptionist** with a real phone number on Vapi's free tier. Start here (about 15 min). |
| `receptionist/AIRECEPTIONIST.md` | **Option B:** the open-source AIReceptionist (self-hosted), with a ready Salon Bona config and a Vapi-vs-AIReceptionist comparison. |
| `receptionist/build-prompt.js` | Generates the receptionist's instructions from `web/salon-data.js` → `receptionist/system-prompt.txt` (Vapi) and `receptionist/aireceptionist/salon-bona.yaml` (AIReceptionist). |
| `docs/plan.md` | **Where we are:** recommendations, open decisions, and the questions for the owner. |
| `docs/research/` | Six research reports: booking platforms, the salon and its competitors, voice tech, paid AI receptionists, booking flows, business and pricing. |

Open `web/index.html` in Chrome (double-click it). No install, no server.

## Running the demo in a pitch

1. Turn on **"Pretend it's after hours"** to show the missed-call case.
2. Press **Call**, then talk to it or tap the suggestions. Do it once in Korean and once in another language, like Spanish.
3. Point at the calendar (the booking turns gold) and the **Korean summary** the owner gets.
4. Open the **Pitch & ROI** tab (Korean by default). Type in the owner's own numbers.
5. Open **New website ↗** as the "next step" upsell.

**Scripted mode** works offline and costs nothing, so it's the safest for a live pitch. It handles Korean, English, Spanish, Vietnamese and Chinese.
**Claude AI mode** takes free-form speech in any language, but it needs an Anthropic API key. The key stays in the page, so use this only on your own laptop. (AI mode hasn't been tested end to end yet. Try it before you rely on it.)

Voice input needs Chrome, Edge or Safari. Spoken replies use the browser's built-in voices; on a Mac, Korean sounds best with the "Yuna" voice installed.

## Before showing it: make it real

- [ ] Replace the sample menu, prices and durations in `web/salon-data.js` with the salon's real ones.
- [ ] Confirm the stylist names. Mr. Lee, Judy and Coco come from public reviews.
- [ ] Count the missed calls. Ask how many calls go unanswered per day, or check their phone's call log. Put the **real** numbers into the ROI calculator instead of inflating them. Owners trust their own numbers.

## Going live (after they say yes)

`docs/plan.md` compares this stack with what the research recommends. The main open question is Cal.com versus Square Appointments as the calendar.

**Keep their number.** Their carrier's "forward when busy / no answer" setting sends unanswered calls to a Twilio number, and the AI answers that number. Staff still pick up when they can.

Recommended stack (all open source except the phone line and AI usage):

| Piece | Option | Cost |
|---|---|---|
| Phone line | Twilio (or Telnyx) number | ~$1/mo + ~$0.01/min |
| Voice agent | Fork **lobbystack/lobbystack** (MIT: calls, texts, booking, handoff) or **7XLabs/Aiva** (MIT: Claude + Twilio + Next.js, 8+ languages). Or build on **Pipecat** / **LiveKit Agents**. | free |
| Voice AI | A real-time speech model (OpenAI Realtime, Gemini Live, or speech-to-text + Claude + text-to-speech) | roughly $0.05–0.30/min |
| Calendar | **Cal.com** self-hosted: one calendar per stylist, one event type per service length. Stylists use its app. | free |
| Texts | Twilio SMS for confirmations, reminders and the waitlist | ~$0.01/text |

Realistic running cost: **$20–60/month** at a small salon's call volume. That leaves most of the $200/mo fee as margin for maintenance.

Things to handle in the real version: transfer to a human ("press 0"), taking a message for anything complex, and disclosing that callers are talking to an AI. California requires consent before recording calls, so don't record without saying so.
