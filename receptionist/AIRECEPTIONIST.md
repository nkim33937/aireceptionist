# Option B: open-source AIReceptionist (github.com/kirklandsig/AIReceptionist)

A self-hosted AI receptionist (AGPL-3.0). It uses OpenAI's speech-to-speech Realtime model, so it sounds more natural and responds faster than most hosted services. It also connects to Google Calendar, emails summaries, and can run several businesses from one install.

The Salon Bona config is ready: **`receptionist/aireceptionist/salon-bona.yaml`**. It's generated from `web/salon-data.js` by `node receptionist/build-prompt.js` and checked against the repo's own config validator. It's set to Korean first, plus English, Spanish, Vietnamese, Chinese and Japanese.

## Vapi or AIReceptionist?

| | **Vapi** (`SETUP.md`) | **AIReceptionist** (this guide) |
|---|---|---|
| Cost to demo | **Free**: free number + starter credit | ~$5–10. OpenAI API usage (~$0.20–0.30/min per the repo), Twilio number ~$1/mo, LiveKit Cloud free tier |
| Setup time | ~15 min, all in a web dashboard | ~1–2 hours: Python, LiveKit, SIP trunk |
| Runs where | Vapi's servers | Your laptop (for the demo) or a small server |
| Voice quality | Good (depends on the voice/model you pick) | Excellent, speech-to-speech, natural turn-taking |
| Real calendar booking | Not set up (offers times from the list) | Google Calendar built in, but one calendar and one fixed appointment length (see below) |
| Owner summaries | Call log summary in the dashboard | Emails, transcripts, messages |
| Owning it | Rented platform | You own the code. One install can serve many salons. |

**Recommendation**
- **For the pitch demo, use Vapi.** It's free, takes 15 minutes, and needs no server.
- **For the paid install, use AIReceptionist.** You own it with no platform fee, it does real calendar booking and owner emails, and once it's set up for Salon Bona you can add the next salon with just another config file.

## The one real gap for a salon
The repo's booking gives **every appointment the same length** (e.g. 30 minutes) on **one calendar**. A salon needs:
- a different length per service (cut 30 min, perm 2.5 hours), and
- one calendar per stylist ("Judy on Friday").

For the **demo**, leave the calendar off. The receptionist offers times from the open-times list in the config, just like the Vapi version.
For the **real install**, the booking tools need a change so they take a service and a stylist. That's the main custom work in the $1,000 setup, and I can build it when you get there.

## Setup (for when you want to run it)
You'll need Python 3.11+, plus accounts with:
- **OpenAI**: an API key (`sk-…`) with a few dollars of credit.
- **LiveKit Cloud**: free tier. Gives you `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`.
- **Twilio**: a phone number with an Elastic SIP trunk. The trial credit usually covers a demo.

```bash
git clone https://github.com/kirklandsig/AIReceptionist.git
cd AIReceptionist
pip install -e .
cp .env.example .env        # fill in the LiveKit keys and OPENAI_API_KEY
cp /path/to/salon-receptionist/receptionist/aireceptionist/salon-bona.yaml config/businesses/
```

**Try it without a phone number first:** run `RECEPTIONIST_AGENT_NAME="" python -m receptionist.agent dev` and talk to it from the LiveKit Agents Playground in your browser. That's enough for a laptop demo.

**Then connect a real number:** follow the repo's `documentation/telephony-setup.md`. In short:
1. Point the Twilio SIP trunk's Origination URI at your LiveKit SIP endpoint.
2. Create a LiveKit inbound trunk and a dispatch rule to the `receptionist` agent, with metadata `{"config": "salon-bona"}`.
3. Run `python -m receptionist.agent dev` and call the number.

**Owner summaries:** in `salon-bona.yaml`, uncomment the `email:` section and set `on_call_end: true` to email the owner after every call.

## Before going live
- **Recording:** California requires everyone on the call to consent. If you turn on recording, keep the repo's `consent_preamble` turned on.
- **License (AGPL-3.0):** using it as-is for a client is fine. If you modify it and run it as a service that other people interact with, you have to make your modified source available to them. Plan to publish your changes (for example, a public fork), or get advice before building a closed product on it.
- **Pin the version:** the repo says it's in active development with breaking changes. Note the commit you tested (Sep 16, 2026 was the latest when I checked) and don't update a live salon without testing first.
