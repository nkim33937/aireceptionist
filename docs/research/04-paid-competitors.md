# 04 — Paid AI Receptionists for Salons: What to Copy

Research date: December 21, 2026. All prices are **as of Dec 2026**.
Source URLs are the exact references returned by web search during this session. Anything not directly confirmed from an official page or independent review is marked **UNVERIFIED**.

Salon Bona baseline (`receptionist/aireceptionist/salon-bona.yaml`): 3-stylist Korean hair salon in Fullerton, CA (Mr. Lee / 이 원장님, Judy / 주디 선생님, Coco / 코코 선생님), Mon–Sat 9:30 AM–7:00 PM (closed Sunday), phone-only today, bilingual primary Korean (`ko`, polite 존댓말) + English (`en`) + optional `es`, `vi`, `zh`, `ja`. Sample tickets: $35 men's cut, $45 women's cut, $60 scalp treatment, $120+ color, $150+ perm, $200+ straightening.

---

## Executive summary

- **Big gap in the market:** Most mainstream salon-native AI receptionists (Booksy, GlossGenius, Boulevard, Mangomint, Abby, Smith.ai, Ruby, AgentZap, Beside, Rosie, Zolie) support **English only** or **English + Spanish**. Almost none advertise native, polite Korean (존댓말) with mid-call Ko↔En switching.
- **Direct Korean-capable competitors DO exist**, split into two groups:
  1. Low-cost multilingual SMB tools: **CALLALL** ($49/mo, EN/ES/VI/ZH/KO), **AssistStaff** ($29/mo+, EN/ES/KO), **Safina AI** ($11.99–$49.99/mo), **Dialzara** ($29–$349/mo, 10+ langs incl. KO), and **My AI Front Desk / Frontdesk** ($79–$99/mo, 20+–45+ langs incl. KO).
  2. High-touch bilingual specialists: **Voxgard** ($249/mo, explicit polite Korean 존댓말 + mid-call EN switch, LA demo number `+1 (323) 218-8898`).
- **No dominant product built specifically by/for Korean-American hair salons.** Korea's domestic tools (Naver "Bird", telecom AI phones from SKT/KT/LG U+, ColavoSalon, MijA) target Korean rails (Naver Place/Pay, Korean carriers) rather than US phone-only Korean salons. **Pickle** (Korean-founded in SF) is *consumer-side* (calls *out* to salons on behalf of users), not an inbound receptionist.
- **Best patterns to copy:** Conditional forwarding (no porting needed), instant 24/7 pickup with exact price-list quoting, live slot checks + direct calendar writes, SMS confirmations + secure deposit links (never reading cards over the phone), instant SMS summary to owner, spam filtering (not billed), and Korean polite register (존댓말) + seamless Ko/En switching.

---

## Quick comparison table (14 core products, as of Dec 2026)

| Product | Monthly price (as of Dec 2026) | Setup fee | Minutes / calls & overage | Korean? | Booking mode | Missed-call text / SMS conf. | Deposit link | Demo |
|---|---|---|---|---|---|---|---|---|
| **AgentZap** | $109 / $295 / $899 | $499 (often waived on 6–12 mo terms) | 150 / 450 / 1,500 min; $0.85 / $0.75 / $0.70/min | No (EN/ES native) | Claims direct: Square, Vagaro, Boulevard, Fresha, Booksy, Google Cal | Yes (SMS conf. + summaries) | Yes (texts payment link) | Private test line during setup; demo booking on site |
| **My AI Front Desk** (Frontdesk) | $99/mo ($79/mo annual) | $0 | 200 min; $0.12/min (official snippet) vs $0.25/min (3rd-party) — verify | Yes (listed in 20+–45+ langs) | Direct: Google Cal; Square/Vagaro via API/Zapier or booking link | Yes (2-way SMS, missed-call text-back) | UNVERIFIED | "Book a Demo" + 7-day free trial |
| **Abby** (Abby Connect) | $164 / $329 / $599 / $1,380 | $0 | 50 / 100 / 200 / 500 "Abby min" (AI = 0.5 min) | No (EN/ES only) | Custom / link / human-assisted (Vagaro not native OOTB) | Yes (SMS/email/app summaries) | **No** (explicitly won't take card/payments) | 14-day / 500-min live trial |
| **Booksy AI Receptionist** | Beta: free 12 mo for first 500 providers (base $29.99 + $20/staff) | $0 (beta) | UNVERIFIED post-beta | No (EN/ES only) | Direct: Booksy calendar only | Yes (callback texts) | Yes (No Show Protection text link; beta limits) | UNVERIFIED |
| **Vagaro (Vera Receptionist)** | ~$10/mo add-on + ~$20/mo SMS + base $23.99–$30 (+$10/add'l cal) | $0 | Chat/SMS only (**no native voice AI**) | UNVERIFIED (chat/SMS) | Direct: Vagaro chat/SMS only (voice needs 3rd party) | Yes (SMS/chat hub) | Tied to Vagaro rules | UNVERIFIED |
| **Fresha AI Concierge** | $99.95/mo/loc (calls+msg); $29.95/mo (msg only) | $0 | 200 min; $0.60/min overage | UNVERIFIED (auto-detects multi-lang; KO not explicitly confirmed) | Direct: Fresha calendar only | Yes (Client Connect + transcripts) | Enforces cancellation/deposit policies | Audio/chat previews on fresha.com |
| **GlossGenius Reception AI** | $50/mo add-on (base $24–$168/mo) | $0 | 100 min + 200 SMS; $0.50/min, $0.05/SMS | No (English primary) | Direct: GlossGenius calendar only | Yes (24/7 calls + SMS + waitlist) | Yes (deposits & card-on-file rules) | UNVERIFIED |
| **Beside** (ex-M1) | $29/mo (30 AI calls); $99/mo (unlimited) | $0 | Call-based (30 or unlimited AI calls) | No (EN/ES/PT) | Calendar sync (details UNVERIFIED) | Yes (daily recaps, summaries) | UNVERIFIED | Live demo line on beside.com |
| **Dialzara** | $29 / $99 / $199 / $349 | $0 (Done-for-you $1,500+/mo) | 60 / 220 / 500 / 1,000 min; $0.48 / $0.45 / $0.40 / $0.35/min | **Yes** (10+ langs incl. KO) | Direct: Google Cal / Outlook (Pro $99+); Zapier/Make | Yes (SMS/email summaries; SMS auto add-on) | UNVERIFIED | 7-day free trial + sandbox demo line |
| **Smith.ai AI Receptionist** | $0 (25 calls) / $150 (75) / $270 (150) / $500 (300) | $0 | Per-call; $2.10–$3.00/extra call | No (EN/ES only) | Direct: Google Cal, Calendly, Acuity (+ human escalation) | Yes (summaries, transcripts, spam filter) | UNVERIFIED | YouTube demo ("Modern Cuts") + site |
| **Ruby Receptionists** | $250 / $395 / $720 / $1,725 | $0 | 50 / 100 / 200 / 500 live min; $3.30–$5.40/min overage | No (EN/ES only) | Human intake into calendar / Zapier | Summaries + transcripts | UNVERIFIED | YouTube 2026 online demos on ruby.com |
| **Voxgard** | $249 / $549 / $1,500+ | UNVERIFIED | 300 / 1,000 / custom min; $0.55 / $0.35/min; SMS $0.05 | **Yes** (explicit polite 존댓말 + mid-call EN switch) | Direct: Google Cal, Calendly | Yes (local-number SMS conf. + summaries) | UNVERIFIED | **Phone: +1 (323) 218-8898**; 5-day pilot |
| **CALLALL** | Starts at $49/mo | UNVERIFIED | UNVERIFIED | **Yes** (EN, ES, VI, ZH, KO auto-detect) | Direct: shared calendar (Google Cal mentioned; Square/Vagaro UNVERIFIED) | Yes (SMS conf. to client + owner) | No (relies on salon's POS) | Audio samples on callall.io |
| **Zolie** (ex-Callie) | $49 (10 calls) / $149 (flat) / $199 (growth) | $0 | Starter: $2.50/extra real call; spam free | No (English only at launch) | Direct: Square, Wix, GlossGenius, Boulevard, Vagaro, Booksy; link for Fresha/Goldie | Yes (SMS summaries + spam filter) | UNVERIFIED | Instant live web demo (no CC) |

---

## Detailed product profiles (as of Dec 2026)

### 1. AgentZap
- **Price & fees:** Starter $109/mo (150 min, $0.85/min overage), Pro $295/mo (450 min, $0.75/min), Business $899/mo (1,500 min, $0.70/min). Standard **$499 one-time setup fee** (waived on some 6- or 12-month terms). 30-day money-back guarantee. (agentzap.ai pricing, zinng.ai, agentzap.ai)
- **Languages:** Bilingual **English & Spanish** out of the box with mid-call switching. Korean is **not** listed on standard plans. (agentzap.ai)
- **Booking systems:** Claims direct API/webhook booking into **Square Appointments, Boulevard (GraphQL), Vagaro (requires paid Vagaro API/webhooks add-on), Fresha, Booksy, Mangomint**, plus Google Cal, Outlook, Calendly, Acuity, and Zapier. (agentzap.ai Boulevard, agentzap.ai Vagaro, agentzap.ai Square, agentzap.ai Fresha) Note: Fresha public write-API access is **UNVERIFIED** independently.
- **Core features:** 24/7 or after-hours mode, missed-call callbacks/texts, post-call staff summaries, SMS deposit/payment link delivery (no verbal card collection), free number porting or new local number, warm transfers. (agentzap.ai, agentzap.ai)
- **Onboarding & demo:** Done-for-you build in ~2–3 weeks; owner gets a **private test phone number** before launch. Public demo number: **UNVERIFIED**. (agentzap.ai)
- **Reviews:** Sparse G2/Capterra presence; Trustpilot shows ~4.3–4.5/5. Praise: fast pickup and done-for-you build. Complaints: $499 setup feels steep for tiny shops; minute overages add up. (Trustpilot)

### 2. My AI Front Desk (rebranded "Frontdesk")
- **Price & fees:** $99/mo ($79/mo billed annually), **$0 setup fee**, 7-day free trial. Includes 200 voice min, web chat, 2-way SMS, CRM. Overage discrepancy: official site snippet cites **$0.12/min** (myaifrontdesk.com), while 3rd-party reviews cite **$0.25/min** (aidispatchers.com). Verify before signing.
- **Languages:** Markets 20+ to 45+ languages, explicitly listing **Korean** in dashboard settings. Warning: some docs/reviews note callers may face an initial language-selection menu prompt (hurts conversion). (myaifrontdesk.com, juney.ai)
- **Booking systems:** Direct Google Calendar sync. For Square/Vagaro, official marketing mentions Square integration, while practical guides note it often **texts a booking link** when direct write APIs aren't wired. (myaifrontdesk.com, myaifrontdesk.com Square)
- **Core features:** 24/7 pickup, missed-call text-back, SMS price lists/links, call transcripts/summaries, live transfer. Deposit links: **UNVERIFIED**.
- **Onboarding & demo:** Self-serve in minutes via call forwarding. "Book a Demo" on site; YouTube demo video exists (youtube.com). Public demo phone number: **UNVERIFIED**.
- **Reviews:** High G2 (~4.8/5) for fast setup and spam filtering; weaker **Trustpilot (~3.3/5)** due to **trial-to-paid billing complaints and strict refund refusals**. (aidispatchers.com, Trustpilot)

### 3. Abby (Abby Connect)
- **Price & fees:** Starter $164/mo (50 Abby min), Essential $329/mo (100), Pro $599/mo (200), Growth $1,380/mo (500). **$0 setup fee**. AI minutes count as **0.5 Abby min**; human minutes = 1.0. (ansdale.com, abby.com)
- **Languages:** **English & Spanish** only (human and AI). **No Korean**. (usecarly.com)
- **Booking systems:** Not native for Vagaro out of the box; Abby states it builds custom integrations during onboarding or uses web/human entry. (abby.com)
- **Core features:** 24/7 after-hours/overflow coverage, AbbyGO portal/app, SMS/email/Slack summaries, transcripts, sentiment tags. **Explicitly does not take credit cards or payments** over the phone. (abby.com)
- **Onboarding & demo:** Dedicated Client Success Manager + Solutions Engineer; 14-day / 500-min live trial. Public demo number: **UNVERIFIED**.
- **Reviews:** Strong G2 & Trustpilot (~4.5/5) praising Las Vegas human team. Complaints: **high human-minute cost**, ring time billed (per 3rd-party breakdown; verify official billing), and **30-day cancellation notice**. (aidispatchers.com, g2.com)

### 4. Booksy AI Receptionist
- **Price & fees:** Currently in **beta** — **free for 12 months for first 500 providers** (softalon.com). Base Booksy Biz software: **$29.99/mo + $20/mo per extra staff** (+ 30% one-time Boost fee if opted in). Post-beta AI pricing: **UNVERIFIED**. (citaflow.com)
- **Languages:** **English & Spanish** only. No Korean. (booksy.com)
- **Booking systems:** Direct Booksy calendar only (checks live staff/service slots).
- **Core features:** Dedicated Booksy number + forwarding, 24/7 pickup, texts callback requests on complex questions, coordinates text payment links for No Show Protection deposits (rules still rolling out in beta). (booksy.com)
- **Onboarding & demo:** In-app beta activation; walkthroughs on `biz.booksy.com`. AI demo number/video: **UNVERIFIED**.
- **Reviews (platform-wide):** Praised for marketplace discovery & mobile app. **Trustpilot complaints:** expired cards slipping past No Show Protection, surprise "Boost" commissions on existing clients, occasional "ghost" bookings, slow support. (Trustpilot)

### 5. Vagaro — Vera Receptionist
- **Price & fees:** Vera AI Receptionist add-on **~$10/mo** (requires active text marketing plan **~$20/mo** + base Vagaro **$23.99–$30/mo** for 1 cal, +$10/mo per extra cal up to 7). (usecarly.com, pabau.com)
- **Important limitation:** **NO native live AI voice phone receptionist.** Vera only handles SMS, web chat, and Vagaro Marketplace messages inside *Connect by Vagaro*. Live phone AI requires a 3rd-party tool (e.g., AgentZap, CallPad) plus Vagaro's paid API/Webhooks add-on. (callpad.ai)
- **Languages:** Korean support for Vera: **UNVERIFIED**.
- **Core features:** 24/7 messaging, books/cancels/reschedules in chat, human handoff, "Vera Fill My Books" Daily Deals for slow hours. (vagaro.com)
- **Reviews (platform-wide):** ~4.6–4.7 on G2/Capterra. **Reddit/Trustpilot complaints:** surprise add-on fees, clunky AI updates, locked universal client profiles after acquisitions (e.g. Schedulicity), post-onboarding support drop-off. (Reddit, Trustpilot)

### 6. Fresha AI Concierge
- **Price & fees:** **$99.95/mo per location** (Calls + Messaging: unlimited messaging + **200 call min**, **$0.60/min overage**). **$29.95/mo per location** (Messaging only). Added on top of Fresha's paid per-team-member subscription. (fresha.com)
- **Languages:** Multi-language with auto-detection; configurable voice, accent, and gender. Whether **Korean** is included on live voice calls: **UNVERIFIED** (not explicitly listed in returned docs). (fresha.com)
- **Booking systems:** Native Fresha calendar only (phone features rolling out by region). Also launched conversational Claude/ChatGPT booking in Sept 2026 (`earlier research notes (not published)`).
- **Core features:** <2s pickup, concurrent calls, live book/reschedule/cancel, cancellation-fee awareness, backup transfer number, transcripts & optional recording, auto-replies to reviews. (callpad.ai)
- **Onboarding & demo:** In-dashboard add-on setup. Interactive audio/chat previews on `fresha.com`. Demo phone number: **UNVERIFIED**.
- **Reviews (platform-wide):** Users on Reddit (`r/BehindTheChair`), Trustpilot, and Capterra complain about **Fresha dropping its free model** for per-staff fees, **marketplace commissions even on disputes/no-shows**, and slow support loops. (Reddit, Trustpilot)

### 7. GlossGenius Reception AI
- **Price & fees:** **$50/mo add-on** (includes **100 min + 200 SMS**; overages **$0.50/min** and **$0.05/SMS**). Requires base GlossGenius plan (~$24–$168/mo). (workflowstackai.com)
- **Languages:** **English primary** (no Korean advertised). (callpad.ai)
- **Booking systems:** Direct GlossGenius calendar only (zero setup training — pulls menu/staff/hours automatically).
- **Core features:** 24/7 calls + SMS, live book/reschedule/cancel, **waitlist management**, enforces **deposits, card-on-file, and cancellation rules**, human escalation for complaints. (glossgenius.com)
- **Onboarding & demo:** Native toggle inside GlossGenius. Public demo number/video: **UNVERIFIED**.
- **Reviews:** Platform averages ~4.7/5 on G2/Capterra. **Reddit/Trustpilot complaints:** occasional missing recurring appointments / peak-hour app lag, slow phone callbacks, paywalled SMS/marketing limits, payout delays on holidays. (Reddit, Capterra)

### 8. Beside (formerly M1)
- **Price & fees:** Web plans: **Baseline $29/mo** (30 AI-answered calls, 1 line, up to 20 team seats, no free trial); **Unlimited $99/mo** (unlimited AI calls, 7-day trial). Separate "Beside Agent" plans: $99–$249.99/mo. **$0 setup**. (beside.com, beside.com)
- **Languages:** **English, Spanish, Portuguese** (core phone product). Korean **not** listed. (veradial.com, chargezen.com)
- **Booking systems:** Calendar sync advertised; exact salon integrations (Square/Vagaro) **UNVERIFIED**.
- **Core features:** Keep existing number (forward or port), voice cloning, daily recaps, transcripts/to-dos, spam filter, HubSpot/Salesforce sync. Deposit links: **UNVERIFIED**.
- **Onboarding & demo:** Self-serve app + website import. Live demo line advertised on [beside.com](https://www.beside.com) (exact phone number **UNVERIFIED**).
- **Reviews:** ~4.8/5 on US App Store. **Reddit/Trustpilot complaints:** aggressive robocall/SEO spam still cluttering action items; slower support response times. (Reddit, Trustpilot)

### 9. Dialzara
- **Price & fees:** Lite **$29/mo** (60 min, $0.48/min overage), Pro **$99/mo** (220 min, $0.45/min), Plus **$199/mo** (500 min, $0.40/min), Elite **$349/mo** (1,000 min, $0.35/min). Done-for-you starts at $1,500+/mo. **$0 setup fee**, 7-day free trial, billed to the second. SMS automation & chat are separate add-ons. (dialzara.com)
- **Languages:** **10+ languages including Korean** (plus EN, ES, FR, DE, PT, IT, NL, ZH, JA). Quality of Korean 존댓말/mid-call switching: **UNVERIFIED**. (morshedworx.com)
- **Booking systems:** Google Calendar & Outlook (starting at **Pro $99/mo**); Zapier/Make; API on Elite tier.
- **Core features:** 50+ voices, spam filter, SMS/email call summaries, ~15-min self-serve setup. Deposit links: **UNVERIFIED**.
- **Demo:** Live demo requests at [dialzara.com](https://dialzara.com); YouTube setup walkthroughs (youtube.com). Public demo number: **UNVERIFIED**.
- **Reviews:** ~4.0–4.6/5 on Trustpilot (sparse on G2/Capterra). Complaints: slow support responses, tight minute caps on Lite, complex logic needs higher tiers. (Trustpilot)

### 10. Smith.ai (AI Receptionist)
- **Price & fees:** Basic **$0/mo** (25 calls), Pro **$150/mo** (75 calls, ~$2.00/call), scaling to $270/mo (150 calls) & $500/mo (300 calls). Overages **$2.10–$3.00/extra call**. **$0 setup fee** on AI tiers. (Human-staffed tier starts ~$300/mo for 30 calls.) (smith.ai, imisofts.com)
- **Languages:** **English & Spanish** auto-switching. **No Korean**. (smith.ai)
- **Booking systems:** Google Cal, Calendly, Acuity, HubSpot, Salesforce, Clio. Salon POS (Square/Vagaro): **UNVERIFIED**.
- **Core features:** Per-call billing (long calls don't penalize), free spam filtering, transcripts/summaries, **live human escalation fallback**. Deposit links: **UNVERIFIED**.
- **Demo:** YouTube demo *"AI Receptionist Demo - Modern Cuts"* (youtube.com).
- **Reviews:** High G2/Capterra overall. Complaints: pure-AI config struggles on intricate routing, **steep per-call overages**, rigid billing terms on Trustpilot/Reddit. (Capterra, Reddit)

### 11. Ruby Receptionists (Human + AI-assisted benchmark)
- **Price & fees:** **$250/mo** (50 live min), **$395/mo** (100), **$720/mo** (200), **$1,725/mo** (500). Overages **$3.30–$5.40/min** (hold + wrap-up time billed, rounded up). **$0 setup fee**. (usecarly.com, insertchat.com)
- **Languages:** **English & Spanish** only (live humans). **No Korean**. (dael.ai)
- **Booking & features:** Live human booking via Zapier/CRM; AI-generated transcripts, summaries, sentiment, robocall filter.
- **Demo:** YouTube *"Online Demo: How Ruby Works for You [2026 Update]"* (youtube.com) and [ruby.com](https://www.ruby.com).
- **Reviews:** ~4.4/5 Trustpilot for warm human feel. Top complaints: **very expensive per minute**, surprise overage bills, inconsistent receptionist knowledge, app lag. (Capterra)

### 12. Voxgard (Best Korean-bilingual benchmark to call!)
- **Price & fees:** Basic **$249/mo** (300 min, $0.55/min overage, 1 concurrent call); Standard **$549/mo** (1,000 min, $0.35/min overage, 3 concurrent); Enterprise **$1,500+/mo**. SMS **$0.05**, MMS **$0.15**. Setup fee: **UNVERIFIED**. (voxgard.com)
- **Languages:** 30+ languages — **explicitly markets studio Korean voices in polite register (존댓말) with mid-sentence Korean↔English switching**! (voxgard.com)
- **Booking & features:** Google Calendar / Calendly live booking, custom price-list matching (declines to hallucinate unknown prices), local-number SMS confirmations, recording, transcripts, instant summaries. (voxgard.com)
- **Demo:** **Live Korean test line: +1 (323) 218-8898** (LA area code) + free 5-day live pilot (no CC). (voxgard.com)
- **Reviews:** Independent G2/Capterra/Trustpilot volume **UNVERIFIED** (newer niche vendor).

### 13. CALLALL (`callall.io`) — Closest budget match for multilingual salons
- **Price & fees:** Starts at **$49/mo**; setup fee, minute caps, and overages **UNVERIFIED**. (callall.io)
- **Languages:** Auto-detects **English, Spanish, Vietnamese, Chinese, and Korean** — almost identical to Salon Bona's target list! (callall.io)
- **Booking & features:** ~15-min setup (**snap a photo of your physical price menu!**), call forwarding to keep existing number, quotes exact menu prices/durations, books into shared calendar, texts booking confirmation to client and owner. No deposits mentioned.
- **Demo & reviews:** Audio booking samples on [callall.io](https://callall.io). Independent reviews on G2/Trustpilot/Reddit: **UNVERIFIED**.

### 14. Other notable players worth tracking (brief)

| Product | Price (as of Dec 2026) | Standout angle | Korean? | Source |
|---|---|---|---|---|
| **Zolie** (ex-Callie) | $49 (10 calls) / $149 flat / $199 growth | **Owner voice cloning** + free spam filtering + direct Square/Vagaro/Booksy/GlossGenius/Boulevard/Wix | No (EN only) | getzolie.com |
| **AssistStaff** | $29 (100 min) / $69 (250) / $129 (600) / $249 (1,200) | Low-cost EN/ES/KO phone answering + calendar booking | **Yes** (EN/ES/KO) | assiststaff.net |
| **Safina AI** | $11.99 (30 min) / $29.99 (100) / $49.99 (250) | Ultra-cheap salon phone app; multi-language | **Yes** (claimed) | safina.ai |
| **Nuteq AI** | $0 free / $49 Starter / $129 Pro / $299 Biz | Omnichannel (phone/SMS/WhatsApp/IG DMs) for salons & nail bars | Yes (referenced) | nuteqai.com, intelligenttools.co |
| **Goodcall** | $79 (100 unique callers) / $129 (500) / $299 (2,000) | Bills **per unique caller** (unlimited min) — great for repeat salon clients | No (US-centric) | goodcall.com |
| **Rosie AI** | $49 (250 min) / $149 (1,000 — **direct booking gated here**) / $299 | Budget SMB; $49 plan only texts a booking link | No (EN/ES only) | layer3labs.io |
| **CallPad** | ~$150/mo per location (flat) | Salon/medspa omnichannel + Square/Mindbody/Phorest/GlossGenius | Yes (multi-lang) | callpad.ai |
| **SalonAgent.ai** | ~$200+/mo (add-ons $99–$149/mo each) | Multi-stylist matching + **"whitespace filler"** + IG DM booking; 3-wk onboarding | No (EN primary) | salonagent.ai |
| **Boulevard (Beau)** / **Mangomint (Mira)** / **Zenoti** | Blvd $143–$455/mo; Mango $120+$10/user (~$300 Mira Plus); Zenoti custom | Enterprise/upscale native salon AI — overkill & pricey for 3-chair shop | EN primary | cal.id, mangomint.com, zenoti.com |

---

## Products built by/for Korean-American businesses or Korean salons

There is **no breakout US SaaS winner** built specifically for Korean-American hair salons' inbound phone calls. What exists falls into four buckets:

1. **Korea domestic salon ecosystems (not built for US phone/POS rails):**
   - **Naver AI Agent "Bird" (launched Dec 2026):** Consumer-side personal agent synced to Naver Place, Naver Maps, and Naver Pay for booking/deposits. Works only inside Korea's Naver ecosystem. (hankyung.com, mt.co.kr)
   - **Korean telecom AI phones (KT AI 통화비서, LG U+ AI 전화, SKT 에이닷):** Carrier add-ons (~₩3,000–₩20,000/mo in Korea) for Korean landlines/mobile numbers. Not usable on US carriers. (lguplus.com, inews24.com)
   - **ColavoSalon (콜라보살롱):** Korean-origin salon app active in the US ($0 Free, $15/mo Starter, $31/mo Standard for up to 3 staff, $47/mo Premium — annual billing). Offers mobile booking links, WhatsApp/SMS reminders, and *ManagerTalk* AI messaging credits — **no AI voice phone receptionist**. (colavosalon.com, koreadaily.com)
   - **MijA (`mija.ai.kr`):** Korean domestic salon AI tool; US availability and pricing **UNVERIFIED**. (mija.ai.kr)
2. **Korean-founded US *consumer* calling agents (the flip side):**
   - **Pickle:** Founded in SF by Korean entrepreneurs (CEO Park Chae-geun). Calls *out* to phone-only salons/restaurants on behalf of consumers. Shows Korean callers will interact with voice AI — and means salons may soon receive inbound calls *from* AI agents too. (koreaherald.com, ycombinator.com)
3. **US multilingual SMB receptionists targeting Korean enclaves:** **Voxgard** (explicit polite 존댓말, LA 323 demo line), **CALLALL** (EN/ES/VI/ZH/KO — built for hair/nail salons), **AssistStaff** (EN/ES/KO), **LiveLingo** (real-time translation phone number, $29.99/mo Pro+). (voxgard.com, callall.io, livelingo.io)
4. **Local agency / word-of-mouth setups:** Korean-American media note informal local IT resellers configuring generic US AI tools for LA/NY Korean shops — no standardized product or public pricing. (koreadaily.com)

**Remaining gaps for a Korean-American hair salon:**
- Natural, polite Korean (`해요체` / 존댓말) + **honorifics for stylists** (`이 원장님`, `주디 선생님`) + zero IVR "press 1 for Korean" menu.
- Accurate **Korean hair terminology** (`매직 스트레이트`, `펌`, `염색`, `뿌리염색`, `두피 케어`) and length/damage caveats (`$`+ pricing, consults for color correction).
- Seamless **Ko↔En code-switching** (very common for 1.5/2nd-gen clients in Fullerton/OC).
- **Direct booking into the salon's real calendar** (instead of pushing older callers onto a web link they may abandon) + **owner-friendly Korean SMS summaries**.

---

## Ranked feature checklist (what to copy)

Ordered by frequency across the 14+ products reviewed and how strongly salon owners value it (per G2/Capterra/Reddit `r/hairstylist` & `r/salonowners`):

| Rank | Feature | How common | Type | Why it matters for a small Korean salon |
|---|---|---|---|---|
| 1 | **24/7 instant pickup + after-hours & overflow mode** | Universal (14/14) | **Table Stakes** | Stylists can't answer mid-cut/perm; after-hours calls are lost otherwise. |
| 2 | **Keep existing phone number (conditional forwarding)** | Almost all (13/14) | **Table Stakes** | Regulars only know the salon's number. Note Reddit warning: some consumer cell carriers make conditional forwarding ("ring 3x then forward") painful — verify carrier early! |
| 3 | **Direct live calendar booking (per-stylist + variable duration)** | Common in paid tiers (11/14) | **Table Stakes** | Reddit owners strongly separate "message taker" vs "actually books". Cuts = 30–45 min; perms/straightening = 2.5–3 hr. |
| 4 | **SMS booking confirmation to client** | Very common (12/14) | **Table Stakes** | Locks in time, prevents misunderstandings (especially for dates/times read aloud), cuts no-shows. |
| 5 | **Owner call summary + transcript (via SMS/app)** | Very common (12/14) | **Table Stakes** | Lets Mr. Lee check missed calls between clients in 5 seconds — ideally **in Korean** even if the caller spoke English. |
| 6 | **Accurate menu/price/FAQ quoting without hallucinating** | Very common (11/14) | **Table Stakes** | Must say "$150+" depends on hair length (like Voxgard's "refuse to guess" rule). |
| 7 | **Human handoff / message capture for edge cases** | Very common (12/14) | **Table Stakes** | Color corrections, bridal/group requests, and complaints must go to the owner. |
| 8 | **Reschedule / cancel existing appointments** | Common (8/14) | **Table Stakes** | Saves front-desk callbacks; even message-capture-and-text-confirm (Salon Bona's current draft) is an acceptable v1. |
| 9 | **Spam/robocall filtering (not billed)** | Growing (~7/14) | **Differentiator** | Owners hate paying per-call/minute for SEO spam (Zolie, Smith.ai, Beside highlight this). |
| 10 | **Missed-call text-back (auto SMS if hang-up)** | Common (~7/14) | **Differentiator** | Catches callers who bail on AI (e.g., older clients who prefer texting or calling back). |
| 11 | **Native polite Korean (존댓말) + instant Ko↔En switching (no menu)** | Rare (2–3/14 done well) | **Differentiator** | **#1 moat for Salon Bona.** Eliminates friction for both 1st-gen Korean and English/OC callers. |
| 12 | **Deposit / card-on-file SMS link (never read card aloud)** | Uncommon in standalone AI (~5/14) | **Differentiator** | Big no-show reducer for 2.5–3 hr perms/straightening ($150–$200+ lost if client ghosts). |
| 13 | **Cancellation waitlist** | Rare (native: GlossGenius, Zenoti) | **Differentiator** | Valuable because Salon Bona says "usually booked a few weeks ahead." |
| 14 | **Photo-of-menu / 10-min setup onboarding** | Rare (CALLALL, GlossGenius) | **Differentiator** | Great UX to copy when onboarding non-technical Korean salon owners. |
| 15 | **Unique-caller or flat pricing (no surprise minute bills)** | Rare (Goodcall, Beside, Zolie) | **Differentiator** | Top Trustpilot/Reddit complaint is overage shock & cancellation friction. |
| 16 | **Owner voice cloning / whitespace filler / IG DM booking** | Rare (Zolie, SalonAgent) | **Differentiator (nice-to-have)** | Cool later, NOT needed for v1 on a 3-stylist phone-only salon. |

---

## Willingness to pay: what a 3-stylist Korean salon will actually pay

### Benchmark math (missed calls vs cost)
- Industry benchmarks report small service businesses/salons miss **30%–50% of peak calls** (some SMB studies cite up to ~62% unanswered), and **80%–85% of callers who hit voicemail hang up** without leaving a message. (pitchit.ai, adminif.ai)
- Using Salon Bona's sample prices (`receptionist/aireceptionist/salon-bona.yaml`):
  - **1 recovered men's cut** = $35 (women's cut = $45)
  - **1 recovered color / perm / straightening** = $120–$200+
  - **Blended average ticket** (typical salon industry benchmark): ~$89–$140+ (CallPad / Voksha / ConciergePilot search snippets; exact link UNVERIFIED). Salon Bona's sample menu spans $35–$200+, so recovering **2 cuts or 1 perm per month** clears $70–$150/mo.

### Realistic willingness-to-pay bands for a 3-stylist Korean salon
- **$0–$49/mo (easy yes):** Matches ColavoSalon ($31/mo for 3 staff), CALLALL ($49/mo), and GlossGenius Reception ($50/mo add-on). Feels like a utility bill.
- **$79–$150/mo (sweet spot IF proven):** Matches My AI Front Desk ($79–$99), Beside Unlimited ($99), Fresha AI Concierge ($99.95), AgentZap Starter ($109), Zolie Essential ($149). Owner needs to see **2–5 booked calls/month** in SMS summaries to renew happily.
- **$200–$350+/mo (hard sell / likely ignored):** Voxgard ($249+), SalonAgent ($200+), Ruby ($250–$395 for only 50–100 min), Mangomint Mira (~$300+), AgentZap $499 setup fee. Owners balk at upfront setup fees and per-minute anxiety before trusting the AI with Korean clients.
- **What they will IGNORE:** Enterprise CRMs, HubSpot/Salesforce sync, IG DM automation, whitespace-filler promo blasts, HIPAA BAAs, voice cloning (until trust is established).
- **What they WILL pay for:** "Never lose a Saturday call, speaks respectful Korean (and English) naturally, doesn't mess up my stylists' book, texts me who called, zero hassle to set up."

---

## Recommendation for Salon Bona

- **Do NOT buy a generic English/Spanish tool** (AgentZap, Abby, Smith.ai, Ruby, GlossGenius, Booksy, Beside, Zolie) — none guarantee polite Korean 존댓말 + Ko↔En switching, and several lock you into switching booking systems.
- **Benchmark two live competitors before building further:** Call **Voxgard's LA demo line `+1 (323) 218-8898`** in Korean and switch mid-sentence to English; listen to **CALLALL's audio demos** at `callall.io`. Copy what sounds natural and avoids "press 1" menus.
- **Build custom (your planned pipeline) around the top-value gaps competitors miss:** polite Korean 존댓말 with stylist honorifics (`이 원장님`, `주디 선생님`), variable-duration per-stylist booking (Square or Google Calendar per stylist as v1), SMS confirmations + bilingual owner summaries, spam filtering, and **conditional forwarding** tested early against Salon Bona's actual carrier.
- **Copy GlossGenius + AgentZap on no-shows (v1.5):** Add SMS Stripe deposit/card-on-file links for 2.5–3 hr perms and straightening — **never** ask callers for card numbers aloud.
- **Avoid competitor review traps:** Use predictable flat/low-cost pricing (no $499 setup fee or surprise minute overages), transparent billing, and a simple 10-minute menu-upload/form onboarding flow like CALLALL.
- **Price target if you ever productize this for other Korean salons:** Anchor at **$79–$129/mo all-in** (includes generous calls + Korean/English SMS confirmations, $0–$99 setup) — undercutting Voxgard ($249/mo) while beating generic tools on Korean fluency and direct booking.

## Open questions for the owner

1. **Phone carrier & forwarding:** What carrier and plan is `+17145193161` on (landline, VoIP, Verizon/T-Mobile/AT&T mobile)? Does it support conditional forwarding ("forward only if unanswered after 3–4 rings") without porting?
2. **Real call volume & language mix:** Roughly how many calls come in per week (and after hours/Sunday), and what % are Korean vs English vs Spanish/Vietnamese/Chinese?
3. **Current booking & no-show pain:** Are bookings kept on paper today, or in Google/Square/something else? How often do clients no-show on perms/color, and would they actually send a deposit link?
4. **Menu & stylist rules:** Confirm real prices, durations, processing gaps (can a stylist take a men's cut during color processing?), and which stylists take which services.
5. **Cancellation/reschedule policy & AI disclosure:** Should the agent auto-cancel/reschedule or only take a request for text confirmation? Is a brief Korean/English AI disclosure acceptable?
6. **Budget comfort:** What monthly price feels like a no-brainer to keep running after a pilot (e.g., $50 vs $100 vs $150/mo)?

## Addendum (2026-12-21): Mangomint Mira Plus

From https://www.mangomint.com/pricing/ (read directly): platform $120/mo per location + $10/mo per user. Mira AI comes with every account. **Mira Plus** (AI receptionist: calls and texts 24/7, books appointments) starts at **$300/mo** and requires the **Phone** add-on at **$70/mo per line**. Marketing from $30/mo (credit tiers to $300/mo). Payroll $50/mo + $8 per worker. No contracts, free onboarding and data transfer. Korean support and API not stated on the page. Books only into Mangomint.
