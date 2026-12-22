# Plan

Where the Salon Bona project stands. Details and sources are in [research/](research/README.md).

## Recommendations

1. **One schedule first.** Phone, walk-in, web and AI bookings must all land in one calendar before anything books on its own. Otherwise we double-book chairs.
2. **Start with a callback pilot.** Forward busy, unanswered and after-hours calls to a bilingual agent that takes requests and texts the owner a summary. Recording stays off. Offered as a $99, 30-day pilot.
3. **Then the booking site,** built on the same calendar's API, with stylist-first and service-first paths, a hair-length price picker and deposits for long services.
4. **Then real AI booking,** after a 30-call Korean, English and mixed-language acceptance test with no false confirmations.

## Decisions still open

| Decision | What we have now | What the research says |
|---|---|---|
| Calendar | `README.md` proposes self-hosted Cal.com | Square Appointments Plus: open booking API, processing gaps, text reminders, card reader staff already know. Free self-hosted Cal.com is not meant for production and needs custom code for deposits ([01](research/01-booking-platforms.md)) |
| Voice platform | Vapi (`receptionist/SETUP.md`), AIReceptionist as option B | Compare Gemini Live with a Vapi chain (Deepgram or Soniox) on Korean calls. Don't fork AIReceptionist as the product: AGPL, one fixed appointment length, no stylists ([03](research/03-voice-agent-tech.md)) |
| Price | `README.md` assumes $200/mo | $99 pilot, then $599 setup + $199/mo only if recovered visits cover it ([06](research/06-business-and-pricing.md)) |

## Sample data to fix before any demo to the owner

- **Stylists:** `web/salon-data.js` has Mr. Lee, Judy and Coco. Public sources show Mr. Lee, Lucy Lee and Kaylee. Coco Hair Studio is a separate salon next door ([02](research/02-salon-bona-recon.md)).
- **Prices:** nearby Korean salons charge $50–90 for cuts and $300–400+ for digital perm or magic straight. The sample prices are likely too low.
- **Website footer:** salonbona.com shows a stray 456-789-1234 next to the real number ([06](research/06-business-and-pricing.md)).

## Questions for the owner

- [ ] Where are appointments written today: paper, phone calendar, or a system? Would every stylist use one shared book?
- [ ] Which phone carrier and plan? Voicemail, second line or ring group? How long should it ring before the AI answers?
- [ ] Who are the current stylists, with Korean names and titles, and what does each do?
- [ ] Can we photograph the price board? How long does each service take, including processing time?
- [ ] How many calls are missed a week, and when?
- [ ] What share of callers speak Korean, English or other languages?
- [ ] Cancellation, no-show and deposit policy? Card on file for long services?
- [ ] Who handles complaints, color corrections and bridal requests?
- [ ] May we text customers? Does the business have an EIN for text registration?
- [ ] Instagram, KakaoTalk or Naver accounts? Did you know Fresha shows an unclaimed listing for the salon?
