# 01 — Online Booking: Buy vs Build (Salon Bona)

Research date: **December 2026**. All prices are in USD **as of Dec 2026** and marked `UNVERIFIED` when official pricing/feature pages could not be read directly.

> **Note on Salon Bona's current web presence:** `_common.md` states Salon Bona books only by phone. Search confirms [salonbona.com](https://salonbona.com) exists (Mon–Sat 9:30 AM–7:00 PM, closed Sun, `(714) 519-3161`, `salonbonainfo@gmail.com`, founded 2000 by Lucy Lee) and Fresha lists an unaffiliated directory page (`not currently affiliated with or partnered with Fresha`), with no online booking active. Source: [salonbona.com][s-bona], Fresha directory.

---

## 1. Platform Comparison (as of Dec 2026)

Salon Bona profile: **1 location, 3 stylists** (Mr. Lee / 이 원장님, Judy / 주디 선생님, Coco / 코코 선생님). All prices below show the 3-stylist total where applicable.

### 1A. Pricing, Deposits & SMS (as of Dec 2026)

| Platform | Monthly Price (1 loc / 3 stylists) | Processing Fees (in-person / online) | Deposits & No-Show Protection | SMS Reminders & Marketing |
|---|---|---|---|---|
| **Square Appointments** | **Free:** $0/mo<br>**Plus:** **$49/mo** per loc (30-day trial)<br>**Premium:** $149/mo per loc *(as of Dec 2026)* | Free: 2.6%+$0.15 / 3.3%+$0.30<br>Plus: 2.5%+$0.15 / 2.9%+$0.30<br>Premium: 2.4%+$0.15 / 2.9%+$0.30 | **Free:** full prepayment & partial deposits supported.<br>**Plus/Premium:** adds card-on-file no-show/cancellation fee holding. | Transactional SMS reminders + 2-way confirm/cancel replies **included free** on Free & Plus. Marketing texts: 500/mo on Plus, 2,500/mo on Premium (extra $0.03/text). |
| **Vagaro** | **$50/mo** ($30 base + 2 × $10/calendar; ~$23.99 promo first 6 mo) + add-ons *(as of Dec 2026)* | ~2.6%+$0.10 in-person; online/keyed higher *(UNVERIFIED on vagaro.com)* | Upfront deposits (via Online Shopping Cart) + automated no-show/cancel fees. **Requires Vagaro Merchant Services**. | Automated reminders included; Text Marketing / 2-way texting is a paid add-on (~$20/mo). Exact free reminder cap `UNVERIFIED`. |
| **Fresha** | **$44.85/mo** (Team plan: **$14.95/mo × 3** bookable staff). Independent solo: $19.95/mo *(as of Dec 2026)* | ~2.29%+$0.20 in-person / 2.79%+$0.20 online *(confirm regional US rate)* | Deposits & card-on-file policies supported (`UNVERIFIED` tier details on official page). **20% one-time fee (min $6)** on *new marketplace* clients; 0% on direct/returning clients. | ~100 free automated SMS/WhatsApp per mo (per plan/member, region-dependent), then ~$0.02/msg overage. Exact US quota `UNVERIFIED`. |
| **GlossGenius** | **Standard:** $28/mo ($24 annual)<br>**Gold (up to 9 staff):** **$56/mo** ($48 annual)<br>**Platinum (10+):** $168/mo ($148 annual) *(as of Dec 2026)* | 2.4%+$0.15 in-person<br>3.4%+$0.15 card-on-file/online/keyed | Upfront service deposits + card-on-file rules + no-show/cancel fee charging (day-of or after). | Automated reminders included free. Marketing SMS credits: **500/mo** on Gold, 2,500/mo on Platinum. |
| **Booksy** | **$69.99–$74.99/mo** ($29.99 base, rising to **$34.99/mo** + 2 × $20 extra staff) *(as of Dec 2026)* | Standard card processing applies; exact US rate `UNVERIFIED`. | Built-in deposits, card-on-file & no-show/cancel fees at no extra tier cost. | **Unlimited free** transactional SMS reminders + **2,000 free marketing SMS/mo** included. |
| **Boulevard** | **Essentials (max 5 staff):** **$143–$159/mo** (annual/monthly)<br>**Premier:** $234–$325/mo<br>**Prestige:** $328–$455/mo *(as of Dec 2026)* | Custom/integrated; exact rates `UNVERIFIED`. | Deposits unlock on **Premier** (not Essentials). | Essentials/Premier: **250 free SMS/mo**; Prestige: 2,500 free SMS/mo; overages billed per msg. |
| **Mangomint** | **$150/mo** ($120 base/loc + 3 × $10/user; old Essentials/Standard/Unlimited tiers **discontinued**) *(as of Dec 2026)* | Integrated POS; exact card rates `UNVERIFIED`. | Built-in card-on-file, cancel fees & deposits at no tier upgrade. | Automated SMS/email reminders included. Marketing starts $30/mo; Phone line add-on $70/mo. |
| **Acuity Scheduling** | **Starter (1 cal):** $16–$20/mo<br>**Standard (≤6 cal):** **$27–$34/mo**<br>**Premium (≤36 cal):** **$49–$69/mo** *(as of Dec 2026)* | Uses external Stripe, Square, or PayPal (their standard fees). | Deposits/prepayments supported via Stripe/Square/PayPal (`UNVERIFIED` card-on-file no-show auto-charge workflow). | **Not on Starter.** Automated SMS reminders start on **Standard**. |
| **Cal.com** (`cal.diy` self-host vs Cloud) | **Self-host `cal.diy` (MIT):** $0 software + ~$10–$30/mo VPS *(strictly non-production, Teams/Workflows stripped!)*<br>**Cloud Teams:** ~$12/user/mo annual (~$36/mo for 3) *(as of Dec 2026)* | External Stripe fees (2.9%+$0.30 online US). | Native Stripe integration takes payment/deposit at booking. Card-on-file no-show fee workflow requires custom code. | Cloud includes workflow SMS; **self-hosted requires your own Twilio + 10DLC**. |

*Important Square detail for salons:* Square Appointments natively supports **Processing Time** (initial active + processing gap + final styling) configured in Dashboard, and `SearchAvailability` automatically respects it.

---

### 1B. Korean UI, Google/Instagram Channels, API & Data Export

| Platform | Korean UI (Client / Staff) | Reserve with Google (Maps/Search) | Instagram "Book Now" | Public API (Availability + Create Booking) | Data Export |
|---|---|---|---|---|---|
| **Square Appointments** | **Client:** Manual Korean service text; full UI translation via browser/app settings or Weglot (`UNVERIFIED` native `ko-KR` booking UI).<br>**Staff:** No native Korean Dashboard (EN/FR/ES/JA). | **Yes (native)** — **caveat:** Google flow **drops prepayment, deposits, no-show fees & multi-service bookings**. | **Yes** — official Meta "Book Now" partner. | **Best in class.** Public REST `SearchAvailability` (`POST /v2/bookings/availability/search`) + `CreateBooking` (`POST /v2/bookings`), OAuth/token, no partner gate. **Seller-level write requires Plus/Premium ($49+/mo)**; buyer-level scopes work on Free. | Self-serve **CSV** for Customers & Appointment History. Also API export. |
| **Vagaro** | **No native Korean UI** (client or staff). English primary; can manually type Korean text in service names/spoken-language field. | **Yes (native)**. | **Yes** — native free integration. | **Yes, gated + paid.** Enterprise API V2 (`POST /merchants/generate-access-token`, availability + appointments); **$10/mo** add-on (5,000 webhook calls incl., $0.002 overage, max 10 webhooks). **Requires Vagaro payments, paid non-trial plan, 5–7 business day manual approval.** Write endpoint docs hidden until approved [vag-doc]. | Self-serve **Excel/CSV** client list & upcoming summary. **API/webhooks have NO bulk historical export** (forward-only). |
| **Fresha** | **Yes** — Korean (`한국어`) listed on Fresha platform/iOS app & team-member language preferences. *Verify exact completeness of Korean admin & SMS templates before commit (`UNVERIFIED`).* | **Yes (native)** — Google Search, Maps & Gemini. | **Yes** — official Meta partner + booking links. | **No public API & no webhooks**. Only direct links or unofficial session wrappers. Launched its own Claude/ChatGPT AI concierge (Sept 2026, per prior session). | Manual **CSV/Excel/PDF** exports from dashboard; paid Snowflake **Data Connector** (read-only). |
| **GlossGenius** | **No native Korean UI** (English only; US/PR). Manual Korean text in service names/templates only. | **Yes** — requires **Gold ($56/mo) or Platinum**. | **Yes** — official Meta partner. | **No public API & no webhooks** (closed walled garden). | Manual web **CSV** for clients (excludes client notes — email support) & past appointments; future bookings not bulk-exported. |
| **Booksy** | **No native Korean UI** (EN/ES/PL/UK/PT/FR/VI only). | **Yes (native)**, included in base plan. | **Yes** — official Meta partner. | **Partner-gated REST API** (RS256 JWT auth, `/token/`, appointment webhooks). **Not self-service**; requires formal partnership approval. | Appointments list self-serve download; **client list often requires emailing Booksy Support** (`info.us@booksy.com`). |
| **Boulevard** | **No verified native Korean UI** (`UNVERIFIED`). | **Available on higher/pro packages** (exact tier cost `UNVERIFIED`). | **Yes** — official Meta partner. | **GraphQL Admin & Client APIs** + `@boulevard/blvd-book-sdk`, but **gated to Enterprise / approved partners**. | Self-serve **CSV** basic client list; full reports/history via Reporting or Enterprise Recurring Report Export API. |
| **Mangomint** | **No native Korean UI** (English-primary). | **Link only** — Google Business Profile link (no native end-to-end Reserve with Google button confirmed). | **Yes** — official Meta partner. | **No public REST/GraphQL API** for booking/availability. Outbound webhooks exist but configured via support. | Manual **CSV/Excel** for clients, products & services. |
| **Acuity Scheduling** | **No native Korean UI** (EN/ES/FR/DE/IT/JA/PT/NL/SV/DA/FI/NO only). Manual text overrides for client page; admin stays English. | **Yes (native)** for eligible physical locations. | **Yes** (official partner list) + bio link. | **Yes — simple REST API.** HTTP Basic Auth (`User ID` + `API Key`). `GET /availability/dates`, `GET /availability/times`, `POST /appointments` (+`?admin=true`), dynamic webhooks (`HMAC-SHA256`, max 25). **Requires Premium ($49–$69/mo)**. | Self-serve **CSV** for appointments, intake forms & clients. |
| **Cal.com** (`cal.diy` / Cloud) | **Yes** — Korean (`ko`) i18n exists in repo. Quality/completeness `UNVERIFIED`. | **No native Reserve with Google** for self-host (`UNVERIFIED` on enterprise Cloud). | Bio link only (not a native Meta salon partner). | **Yes — API v2** (`/v2/availability`, `/v2/slots`, `/v2/bookings`, Bearer token, 120 req/min cloud; configurable self-host). **Warning:** `cal.diy` strips Teams/Workflows & is marked non-production. | Full Postgres DB ownership (self-host) or API/export (Cloud). |

**Bottom line for our voice agent:** Only **Square Appointments** (Plus $49/mo) and **Acuity Scheduling** (Premium $49–$69/mo) give open, self-service APIs to query live availability and create bookings right away. **Vagaro** works ($50+$10 API/mo) only if Salon Bona accepts Vagaro Payments and waits 5–7 business days for manual approval. **Fresha, GlossGenius, and Mangomint** block public write APIs. **Booksy and Boulevard** gate APIs to partners/Enterprise. **Cal.com** moved away from full open-source production self-hosting; its MIT `cal.diy` edition lacks Teams/Workflows.

---

## 2. How Korean-American Salons in SoCal Book Today

Real salons checked across LA Koreatown, Fullerton, Buena Park, and Irvine (checked Dec 2026):

| # | Salon | Area | Website / Listing URL | Booking Tool / Method Seen |
|---|---|---|---|---|
| 1 | **Jina Hair Salon** | Fullerton | square.site listing | **Square Appointments** + phone `(714) 397-8991` |
| 2 | **Salon de Freya** | Koreatown, LA | [salondefreya.com][sal-freya] | **Vagaro** online booking |
| 3 | **Kim Sun Young (KSY LA)** | Koreatown, LA | [ksyla.com][sal-ksy] | **Phone only** `(323) 462-4247` (unaffiliated Fresha directory exists) |
| 4 | **Sono Felice by Christine** | Koreatown, LA | [sonofelicebychristine.com][sal-sono] | **Website booking/contact form + phone** `(213) 322-2033` |
| 5 | **Theodora Hair Studio** | Koreatown, LA | [theodorahairstudio.com][sal-theo] | **Phone / walk-ins** (2 locations: `(213) 380-0008`, `(213) 908-7787`) |
| 6 | **Bonté Hair & Beauty** | Buena Park | [bontesalon.com][sal-bonte] | **KakaoTalk + phone/text + website** (Square used for shop/eGift cards) |
| 7 | **Stylette Hair Studio** | Buena Park | stylette.net / Fresha | **Fresha** + phone/text `(909) 253-8551` |
| 8 | **Mue Hair Studio** | Buena Park | [muehairstudio.com][sal-mue] | **Website online booking** + phone `(714) 523-0300` (makeup phone-only) |
| 9 | **Salon de J** | Buena Park | [ocsalondej.com][sal-sdj] | **Website / phone** `(714) 523-0300` *(shares plaza/suite & phone with Mue Hair Studio; third-party Fresha/Quilco links `UNVERIFIED`)* |
| 10 | **KD Hair Studio** | Irvine | square.site listing | **Square Appointments** + phone `(949) 244-8722` |
| 11 | **JIA Hair Salon** | Irvine | Fresha listing | **Fresha** (Sola Salon studio) |
| 12 | **K Vision Hair Salon** | Irvine | kvhairpro.com | **Vagaro** (Sola Salon studio) |
| 13 | **All That Hair** | Irvine | [allthathairoc.com][sal-ath] | **Square** online booking *(note: one search snippet also referenced WellnessLiving — `UNVERIFIED` whether legacy or active)* |
| 14 | **Jay Hairstylist** | Irvine | Booksy listing | **Booksy** (individual stylist) |

**Patterns observed:**
- **No Korean-American salon checked uses Naver 예약 (Naver Booking).** Naver Booking is tied to Korean SmartPlace / Npay and Korean phone verification.
- **No salon checked used GlossGenius** in this sample (`UNVERIFIED` across the broader market — GlossGenius is popular with solo US stylists, not multi-chair Korean salons).
- **Phone-heavy legacy salons** still dominate Koreatown (KSY LA, Theodora, Sono Felice) and Salon Bona itself.
- **North OC / Irvine Korean salons adopting online booking** split mainly across **Square** (Jina, KD, All That Hair), **Fresha** (Stylette, JIA), and **Vagaro** (K Vision, Salon de Freya in K-Town).
- **KakaoTalk** shows up as a consultation/messaging channel (e.g., Bonté) rather than a calendar tool.

---

## 3. Korean Booking UX Norms (Naver 예약 & Former Kakao Hair Shop)

### Current Status of Kakao Hair Shop (카카오헤어샵)
- **Discontinued under Kakao, rebranded as Mamedene (마메드네).**
- Kakao Investment sold all equity in operator Wyatt (와이어트) in 1H 2024; Wyatt exited Kakao's affiliate list in Aug 2024 amid "alleyway market encroachment" (골목상권 침해) criticism.
- Wyatt transferred the salon platform business to **Glity (글리티)**, a subsidiary of Fork Holdings. On **September 30, 2024**, the service officially rebranded from 카카오헤어샵 to **마메드네 (Mamedene)** (`mamedene.com`), adding AI hair simulation and broader beauty verticals.

### UX Norms Korean Customers Expect — What Salon Bona Should Copy

| Norm (Naver 예약 뷰티형 / Mamedene) | How It Works in Korea | What Salon Bona's Site Should Copy & Why |
|---|---|---|
| **Two entry paths: Designer (디자이너) first OR Service (시술) first** | Regulars tap their designer profile (원장/실장/디자이너) with photo, specialties, and reviews first, then see that designer's prices and slots. New clients pick a menu category first, then a designer. | **Copy both tabs** on our custom site: `"디자이너별 예약 / Book by Stylist"` (Mr. Lee / 이 원장님, Judy / 주디 선생님, Coco / 코코 선생님) and `"시술별 예약 / Book by Service"`. Korean regulars strongly bond to one stylist. |
| **Stylist rank pricing (직급별 가격)** | Director (원장) often charges more than Designer (선생님). | **Support optional per-stylist price overrides** if Mr. Lee charges more than Judy/Coco (confirm with owner). |
| **Length-based pricing (기장 추가)** | Big complaint is surprise in-chair surcharges. Naver/Mamedene show clear length tiers (숏 / 단발·어깨 위 / 미디움 / 가슴 아래 롱) with guides/photos and expected add-on cost before booking. | **Copy explicit length selector + price range.** Show visual hair-length icons (Short / Shoulder / Below Chest) and exact add-on estimates (e.g., `+$20–$40`). Keep the final disclaimer: *"Final price confirmed in chair based on length and hair condition."* |
| **Realistic 시술 duration + processing time** | Show total chair time including heat/neutralizing wait (e.g., *"Perm: ~2 hr 30 min incl. processing"*) to prevent schedule spillover. | **Display duration clearly on every card** (matches `salon-bona.yaml`: Cut 30–45 min, Color 120 min, Perm 150 min, Magic Straight 180 min) and model processing gaps in Square. |
| **Tiered deposits (예약금)** | Fast cuts = $0 deposit. Long chemical slots (perm/color/magic) = partial deposit (e.g., ₩10,000–₩20,000 via Npay), deducted at checkout, with clear refund/cancel policy shown *before* pay. | **Copy tiered deposits:** $0/card optional for cuts; **$30–$50 deposit or card-on-file for Perm / Color / Magic Straight** (2+ hr slots). Show clear 24-hr cancel policy in **Korean + English** right above the confirm button. |
| **Before/after portfolio + style tags** | Stylist photos link straight to the exact bookable service + designer (one-click "Book this style"). Reviews tag exact service + stylist. | **Copy clickable style gallery** (from Salon Bona's Instagram) with tags like `#매직스트레이트`, `#다운펌`, `#레이어드컷` that pre-select the matching service + stylist. |
| **First-visit discount (첫 방문 할인)** | Online-only first-visit badge (no surprise membership catch at the desk). | Optional launch promo (e.g., 10% off first online booking) if owner wants to migrate callers online. |
| **Prepaid packages / points (정액권 / 멤버십 / 포인트)** | Regulars pre-buy credit blocks (e.g., $500 credit → $550 value) and track remaining balance. | **Phase 2 (do not build v1 custom ledger).** Use Square loyalty/gift cards or ask if Salon Bona already tracks paper cards/credits. |
| **Bilingual KO/EN toggle + 알림톡-like SMS** | Koreans expect crisp instant confirmations/reminders (Kakao 알림톡 in Korea; SMS in US). | Prominent **`한국어 | English`** toggle (default browser lang), 존댓말 (해요체) Korean copy, and instant bilingual SMS confirmations/reminders. Optional KakaoTalk button for *photo consults only* (color corrections/damage check). |

---

## 4. Build-Our-Own Comparison: Next.js + Platform API vs Fully Custom Scheduler

| Dimension | Option A: Hosted UI Only (e.g., Square booking link) | Option B: Custom Next.js Frontend + **Square Plus API** *(Recommended)* | Option C: Fully Custom Scheduler (Next.js + Postgres + Stripe + Twilio) |
|---|---|---|---|
| **Architecture** | Link out to `squareup.com` page. | Next.js (KO/EN, Naver-style UX, portfolio, length estimator) → Square Bookings API (`SearchAvailability` / `CreateBooking`) + voice agent shares exact same API. Staff use Square Appointments app on iPad/phone. | Custom Postgres schema, availability solver, admin dashboard, auth, Stripe SetupIntent/PaymentIntent, Twilio SMS, cron reminders, webhooks, backups. |
| **Build Effort** | ~1 day setup | **~2–3 weeks** (bilingual site, designer-first flow, length estimator, API bridge, voice agent sync) | **~8–14 weeks** v1 + ongoing bugfixes |
| **Ongoing Fixed Cost (as of Dec 2026)** | **$49/mo** (Square Plus) | **$49/mo** (Square Plus) + $0–$20/mo web host (Vercel free/Pro) *(excl. voice agent Twilio/OpenAI)* | ~$25–$50/mo DB/hosting + **$21–$71 setup & $1.50–$10/mo** Twilio A2P 10DLC + $1.15/mo number + SMS usage + dev retainer |
| **Payment & No-Show Fees** | Square Plus: 2.5%+$0.15 in-person / 2.9%+$0.30 online | Same Square rates (no separate Stripe merchant account needed; in-chair POS stays unified) | Stripe online: **2.9%+$0.30** (+1.5% intl cards). Disputes: **$15 received (non-refundable even if won)** + **$15 counter fee** (refunded if won) |
| **Reserve with Google** | Native (caveat: no deposit/no-show via Google) | Same native Square channel (`UNVERIFIED` whether custom site link vs RwG button is better for deposits) | **Effectively blocked for 1 salon.** Needs Google **Actions Center** partner onboarding, direct merchant contracts, 3 feeds (Merchant/Services/Availability), HTTPS Booking Server (`HealthCheck`, `BatchAvailabilityLookup`, `CreateBooking`, `UpdateBooking`), 14-day checks, Sandbox & Prod certification |
| **Instagram "Book Now"** | Native Meta partner button | Same Square button (or custom site bio link for KO/EN UX) | **No native button** — bio link only |
| **Staff Adoption** | Easy — Square app + POS | Easy — staff stay in **Square Appointments app** for phone calls, walk-ins, checkouts & tips | **High failure risk** — staff must learn a bespoke web admin, no integrated physical card reader |
| **Double Booking (Phone + Walk-in + AI)** | Safe — single source of truth | **Safe** — front desk, website, voice agent, walk-ins & Google all read/write **one Square calendar** | **Breaks immediately** if staff forget to log a phone booking or keep a paper book, or race conditions occur on processing gaps |

### Specific Things That Break with a Fully Custom Scheduler
1. **Double booking with phone/walk-in bookings:** Stylists answer the phone while cutting hair. If they jot a booking on paper or use Google Calendar separately from the custom DB, both the website and voice agent double-book the chair.
2. **Staff adoption:** Korean salon owners and veteran stylists want one simple iPad/phone screen and tap-to-pay checkout. Custom admin panels fail within weeks if there is no native POS, receipt printer, tip prompt, or mobile push alerts.
3. **Processing gaps & variable durations:** Modeling `color (45 min) -> processing (45 min, stylist free for a men's cut) -> wash/blowout (30 min)` plus hair-length buffers (`+30 min` for long hair) and stylist skill matrices is surprisingly error-prone to build and test.
4. **US SMS & A2P 10DLC compliance:** You cannot just fire texts from Twilio. Must register Brand + Campaign with The Campaign Registry (~$4.50–$46 brand + $15 vetting + $1.50–$10/mo recurring, plus opt-in/STOP/HELP privacy pages and approval waits). Square includes transactional SMS reminders natively.
5. **Deposits, PCI, & chargebacks:** Storing cards off-session requires Stripe `SetupIntent`, consent language, refund workflows, and handling **$15 non-refundable dispute fees** even when the salon wins a no-show dispute. Plus staff have to manually reconcile online deposits against the in-chair final bill (which changes after length-based adjustments).
6. **Maintenance bus factor:** If we stop maintaining the server, upgrade breaks, or SSL/webhook fails at 9 AM Saturday, Salon Bona loses all bookings. On Square Plus, the salon keeps running even without our custom site.
7. **Google & Instagram discovery:** Building an Actions Center Booking Server and Meta booking integration for a single 3-stylist salon is not commercially viable.

---

## Recommendation for Salon Bona

- **Adopt Square Appointments Plus ($49/mo per location, as of Dec 2026) as the system of record — do NOT build a custom scheduler.** It is the cheapest multi-staff platform with an open, self-service API (`SearchAvailability` + `CreateBooking`), native processing-time gaps, included transactional SMS reminders, CSV exports, and no partner gate or payment-processor lock-in penalty beyond Square's standard POS.
- **Build Option B: a slim, bilingual (`한국어 | English`) Next.js booking frontend on top of Square's API.** Give clients Naver/Mamedene-style UX Square lacks natively: designer-first *and* service-first flows, visual hair-length estimator (`기장 추가`), clear duration + processing notes, clickable before/after portfolio tags, and 존댓말 Korean copy. Note: verify Square's exact deposit/card-on-file capture flow when creating bookings via API (may redirect final payment step to Square Web Payments SDK / hosted checkout link).
- **Use the exact same Square Bookings API for the voice agent.** One calendar prevents double-bookings across phone, walk-in, website, AI receptionist, and Google. Start by configuring Square processing gaps for Color/Perm/Magic Straight.
- **Be careful with Reserve with Google on Square.** Because Square's Reserve with Google flow blocks deposits, prepayments, no-show fees, and multi-service bookings, either (a) leave Reserve with Google **off** for chemical services and put the custom site URL as the Google Business Profile booking link, or (b) enable Reserve with Google *only* for Cuts/Scalp Treatment (`UNVERIFIED` whether Square lets you exclude specific services from RwG — check during trial).
- **Keep Salon Bona's existing domain (`salonbona.com`) and note the unaffiliated Fresha page.** Point `salonbona.com` to the new Next.js site; keep KakaoTalk strictly as a photo-consult link (color corrections / damaged hair), not a booking inbox.
- **Avoid Cal.com (`cal.diy`), Fresha, GlossGenius, and Boulevard for this project.** `cal.diy` is non-production without Teams; Fresha/GlossGenius have no public write API; Boulevard ($143–$325+/mo) is overkill and gates APIs to Enterprise.

---

## Open Questions for the Owner

1. **Existing POS & hardware:** Does Salon Bona already use Square, Clover, Toast, or another card terminal? How many iPads/phones are at the desk, and who updates the schedule during busy hours?
2. **Actual staff roster & Korean UI need:** Who are the real stylists (Mr. Lee / Lucy Lee, Judy, Coco — confirm exact names/titles), and do staff read English comfortably on an iPad app? (Square's staff dashboard has no native Korean UI.)
3. **Price tiers & length-based surcharges:** Do prices differ by stylist rank (`원장` vs `선생님`)? What are the exact `기장 추가` brackets (Short / Medium / Long / Extra-Long) and thickness surcharges for Perm, Color, and Magic Straight?
4. **Deposits & no-show policy:** Does the owner want $0 deposit for cuts and a $30–$50 deposit (or card-on-file fee) for 2+ hour chemical services? What is the cancellation window (24 hr vs 48 hr)?
5. **Prepaid packages & loyalty:** Do regular clients already hold prepaid credits (`정액권`), punch cards, or memberships we need to preserve or migrate?
6. **Current online accounts:** Who owns the login/DNS for `salonbona.com`, the Google Business Profile (`4.6★`), the Instagram account, and `salonbonainfo@gmail.com`? Is the unaffiliated Fresha listing causing confusion?
7. **KakaoTalk & SMS appetite:** Does the salon already get client texts or KakaoTalk messages (for photo consults on bleach/color correction)? Should the site offer a KakaoTalk channel button alongside online booking?
8. **Processing gaps:** Can stylists actually overlap clients (e.g., take a men's cut during a perm/color processing gap), or do they work 1-on-1 per client?

---

## Sources

[s-bona]: https://salonbona.com
[vag-doc]: https://docs.vagaro.com/
[sal-freya]: https://salondefreya.com
[sal-ksy]: https://www.ksyla.com
[sal-sono]: https://sonofelicebychristine.com/
[sal-theo]: https://theodorahairstudio.com/
[sal-bonte]: https://www.bontesalon.com/
[sal-mue]: https://muehairstudio.com/
[sal-sdj]: http://ocsalondej.com/
[sal-ath]: https://allthathairoc.com/
