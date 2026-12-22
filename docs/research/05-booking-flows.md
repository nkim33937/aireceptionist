# Salon Bona booking flows

21 December 2026 · Fullerton, California · 살롱 보나

**One appointment book should serve the front desk, website and phone agent.** Start the mobile flow with the service. Let regulars enter from a stylist’s profile. Both paths must answer the same question before showing a time. Can one qualified stylist finish everything the client selected before closing?

The [project brief](briefs/_common.md) describes phone-only booking. The [salon research](02-salon-bona-recon.md) flags discrepancies in the [sample roster and menu](../../receptionist/aireceptionist/salon-bona.yaml). The [voice review](03-voice-agent-tech.md) found that the draft promises confirmations without writing a booking. Treat all Bona staff names, prices, durations, availability and policies as **UNVERIFIED** until the owner supplies them. Never import sample openings.

## Seven booking experiences

These are reconstructions from public walkthroughs, screenshots and live menus. No account was created and no checkout was submitted. Numbers show the order of decisions. Some screens combine decisions. Examples belong to the named business. **UNVERIFIED** means the cited material did not establish the behavior. Any prices are as of Dec 2026.

| Product | First decision after finding the shop | Pattern worth borrowing |
|---|---|---|
| [Vagaro](https://support.vagaro.com/hc/en-us/articles/360007887174-Book-Multiple-Services-for-Customers-of-a-Vagaro-Business) | Service | Fit consecutive services before offering a start. |
| [Fresha](https://www.fresha.com/help-center/knowledge-base/online-presence/102398-learn-how-clients-book-appointments-online) | One or more treatments | Show the total, team and time together before submission. |
| [Square Appointments](https://www.corpcuts.salon/setting-up-a-new-square-account) | Service or staff filter in this salon example | [Any Available](https://js.squareup.com/help/us/en/article/5351-manage-your-square-appointments-account-settings) shows pooled availability. |
| [Booksy widget](https://biz.booksy.com/blog/a-new-booksy-widget-will-help-you-attract-clients) | Service, then time before staff | Let a flexible client prioritize the date. |
| [GlossGenius](https://glossgenius.help/articles/how-clients-book-an-appointment-through-the-online-booking-site) | Service for an individual, professional or category for teams | Ask about add-ons before the calendar. |
| [Naver 예약](https://parkjun-seongsu.com/ko/blog/book-a-designer-on-naver) | Designer first at ParkJun Seongsu | Give returning clients a direct path to their 디자이너. |
| [Kakao Hair Shop, now 마메드네](https://apps.apple.com/kr/app/%EB%A7%88%EB%A9%94%EB%93%9C%EB%84%A4-ai-%ED%97%A4%EC%96%B4-%EC%8B%9C%EB%AE%AC%EB%A0%88%EC%9D%B4%EC%85%98-%EB%B0%8F-%EB%AF%B8%EC%9A%A9%EC%8B%A4-%EC%98%88%EC%95%BD/id1173776109?platform=ipad) | Style, shop or designer | Show [cut inclusion and length bands](https://mamedene.com/shops/2816/products/518789/infos?stylerId=90024) on the service itself. |

### Vagaro

1. **Services.** Expand a category. The action can be Book Now, Request or Add to Cart for prepayment. Choose offered extras. [App screenshots](https://support.vagaro.com/hc/en-us/articles/360007887174-Book-Multiple-Services-for-Customers-of-a-Vagaro-Business) · [Transformations Salon](https://mysite.vagaro.com/transformationssalon1/services) explains length, thickness and product use in the description. Automatic length calculation is UNVERIFIED.
2. **Build the visit.** Choose Change, then Add Service. Add the cut and perm separately if both are needed. Choose any employee or a named one. Search for a same-day sequence of up to six consecutive services. The providers can differ. [Multiple services](https://support.vagaro.com/hc/en-us/articles/360007887174-Book-Multiple-Services-for-Customers-of-a-Vagaro-Business)
3. **Time and review.** Swipe weeks, pick a day and start, or join an enabled waitlist. Choose who is coming, add notes, accept the policy and provide a card or deposit if required. Submit Book or Request. [Booking steps](https://support.vagaro.com/hc/en-us/articles/360007887174-Book-Multiple-Services-for-Customers-of-a-Vagaro-Business)
4. **Identity.** Marketplace booking requires login. The illustrated signup verifies email and mobile with six-digit codes. A fresh phone code on every booking is UNVERIFIED. [Account setup](https://support.vagaro.com/hc/en-us/articles/115003685133-Create-a-Vagaro-Account-for-Customers-of-a-Vagaro-Business)

**Afterward.** [Notification examples](https://support.vagaro.com/hc/en-us/articles/360000393854-Examples-of-Appointment-Notifications-and-Reminders) distinguish push details for a self-booked online visit from staff-entered booking notices, confirmation requests and reminders. Clients use [Cancel or Reschedule](https://support.vagaro.com/hc/en-us/articles/4852515855643-Cancel-or-Reschedule-Services-and-Classes-for-Customers-of-a-Vagaro-Business) in the app or website when enabled. They may need to acknowledge fees or deposit loss. Staff [accept or deny requests on the calendar](https://support.vagaro.com/hc/en-us/articles/360003362014-Accept-Confirm-or-Deny-Appointments-on-the-Calendar). A client confirming attendance is a separate action.

### Fresha

1. **Treatments.** Add one or more services to a single visit. For a perm plus cut, select both only if the menu sells them separately. [Short and long hair variants](https://www.fresha.com/en-GB/help-center/knowledge-base/catalog/75-create-service-variants) can each carry a price and duration.
2. **Professional.** Choose a specialist when enabled. Different services can have different professionals. With Any professional, [Fresha assigns eligible staff](https://www.fresha.com/en-GB/help-center/knowledge-base/calendar/101221-create-appointments-1) by service, location, availability and online status. A heart on the calendar marks an explicit preference.
3. **Date and time.** Browse availability based on shifts and the calendar. **Review** lists treatments, assigned staff, total, business information and a notes field. Card capture or upfront payment can be required. [Client screenshots](https://www.fresha.com/help-center/knowledge-base/online-presence/102398-learn-how-clients-book-appointments-online)
4. **Confirm.** Browsing is open. Online booking requires a verified Fresha account. Staff can book a client manually with name and mobile. The exact client phone-code sequence is UNVERIFIED. [Account and confirmation](https://www.fresha.com/en-GB/help-center/knowledge-base/online-presence/102398-learn-how-clients-book-appointments-online)

**Afterward.** The client gets booking details and can manage the visit in their account. [Reminders](https://www.fresha.com/en-GB/help-center/knowledge-base/calendar/167-send-appointment-reminders) and [change notices](https://www.fresha.com/blog/making-the-most-of-freshas-notifications) support follow-up. The business sets the online change deadline and can email staff on creation, moves or cancellation. [Online settings](https://www.fresha.com/en-GB/help-center/knowledge-base/calendar/101218-manage-online-bookings-settings)

### Square Appointments

1. **Location and menu.** [Corporate Cuts’ walkthrough](https://www.corpcuts.salon/setting-up-a-new-square-account) shows a staff filter and a service path. Choose Book Now, add services and check the stylist. This illustrates one seller’s configuration.
2. **Staff and time.** With [multiple services enabled](https://js.squareup.com/help/us/en/article/5351-manage-your-square-appointments-account-settings), a cut and perm can share one appointment. Multiple staff is a separate paid-plan setting. Any Available pools times and assigns automatically. [Service variations](https://squareup.com/help/us/en/article/6487-create-a-service-from-the-square-appointments-app) can change price and duration by hair length. Processing time can be entered separately.
3. **Client details.** Square collects first name, last name, phone and email by default. [Profile fields](https://squareup.com/help/us/en/article/8271-collect-customer-profile-fields-in-online-booking) · [Profile sign-in](https://squareup.com/help/us/en/article/6439-manage-your-client-profile-with-square-appointments) uses a phone security code and supports saved cards. Mandatory sign-in at every first booking is UNVERIFIED.
4. **Review and submit.** A seller can require [prepayment or a card for no-show protection](https://squareup.com/help/us/en/article/5493-set-a-custom-cancellation-policy-with-square-appointments). [Partial deposits](https://squareup.com/help/us/en/article/8096-deposits-on-square-appointments) can apply per service. The seller can auto-accept or [review pending requests](https://squareup.com/help/us/en/article/8444-accept-or-decline-appointments).

**Afterward.** [Confirmations and reminders](https://squareup.com/help/us/en/article/6729-customer-confirmations-with-square-appointments) can use text, email or Square Go push. Staff see confirmation indicators. A [Square community walkthrough](https://community.squareup.com/t5/Archived-Discussions-Read-Only/How-do-clients-cancel-their-own-appointments/m-p/62384/highlight/true) shows the Reschedule or Cancel link. Check the [current restrictions](https://squareup.com/help/us/en/article/5493-set-a-custom-cancellation-policy-with-square-appointments) first. Accepted prepaid requests can require staff help.

### Booksy

1. **Search and profile.** Search by service or business, inspect portfolio and reviews, then select a service. [Client app guide](https://help.booksy.com/hc/en-us/articles/21615958266770-How-can-I-book-an-appointment) · [Blondies’ perm listing](https://booksy.com/en-us/1088499_blondies-hair-salon-inc_hair-salon_16013_lakeland) warns about a long-hair surcharge in prose. Its exact increment is UNVERIFIED.
2. **Appointment details.** Use [Add another service](https://cf.booksy.com/booking-us/) for a separate cut. The [widget walkthrough](https://biz.booksy.com/blog/a-new-booksy-widget-will-help-you-attract-clients) orders the choices as service, date and time, then named or any staff member. “Any” exposes collective availability. The native app guide does not promise this exact order.
3. **Account and payment.** [Registration](https://help.booksy.com/hc/en-us/articles/21595664947474-How-do-I-create-a-Booksy-account) takes email and personal details, then an SMS code. Universal guest availability is UNVERIFIED. [Deposits](https://support.booksy.com/hc/en-us/articles/16487431553810-What-is-the-difference-between-Deposits-and-Cancellation-Fees) collect part or all upfront. A cancellation-fee policy instead asks for a card on file.
4. **Confirm.** [Automatic confirmation](https://support.booksy.com/hc/en-gb/articles/16463923827986-Do-I-have-to-confirm-bookings-made-by-my-clients) is the documented default. Staff can require review and open a [calendar tile](https://biz.booksy.com/en-gb/features/calendar-scheduling) to edit, view the client or check out.

**Afterward.** [US reminders](https://support.booksy.com/hc/en-us/articles/16463854228114-Does-Booksy-send-clients-reminders-of-their-upcoming-appointments) go out 24 hours ahead by text or qualifying app push. Under Appointments, check the provider’s policy before [cancelling](https://help.booksy.com/hc/en-us/articles/21616184097170-How-can-I-cancel-my-appointment) or [moving](https://help.booksy.com/hc/en-gb/articles/21616159780242-How-can-I-reschedule-an-appointment). The UK change guide says moving cancels the original appointment. Exact US handling of that replacement is UNVERIFIED.

### GlossGenius

1. **Book Now.** Select a service on a solo site. On a team site, choose a professional or category. Any Professional is the default and pools times. Simultaneous matches are assigned randomly. The waitlist requires a specific professional. [Booking walkthrough](https://glossgenius.help/articles/how-clients-book-an-appointment-through-the-online-booking-site)
2. **Services and extras.** Add the services. Pick one option per add-on group before choosing time. A required group can enforce a length choice. [Refine Salon](https://refinesalon.glossgenius.com/services) asks clients to add an extra for long or thick hair. [Multiple deposits](https://glossgenius.com/blog/does-glossgenius-let-you-take-deposits-yes) are combined.
3. **Date, time, details.** Select a day, then a time. Enter first and last name, phone and email. No app or account is required. Add a card, deposit or policy acknowledgement if configured. A universal phone code is UNVERIFIED. [Client screenshots](https://glossgenius.help/articles/clients-how-to-book-with-a-glossgenius-professional)
4. **Review.** Submit and look for the scheduled or pending status. Staff can [manually review all or just new clients](https://glossgenius.help/articles/how-to-manually-approve-or-deny-client-online-booking-requests). Pending requests appear on the calendar and expire after 48 hours without action.

**Afterward.** [Notification settings](https://glossgenius.help/articles/how-to-enable-or-disable-client-notifications) control confirmations and reminders. Direct appointment links support [moving](https://glossgenius.help/articles/how-clients-can-reschedule-their-appointments-online) or [cancelling](https://glossgenius.help/articles/how-clients-can-cancel-their-appointments) when enabled and outside the cutoff. Cancellation removes the calendar entry and alerts the business.

### Naver 예약 · 네이버 예약

1. **Search and sign in.** Log in to Naver, find the salon and open 예약. Check the booking contact information. [Naver user guide](https://help.naver.com/service/11713/contents/3751) A separate OTP per visit is UNVERIFIED.
2. **디자이너 and 시술.** [ParkJun Seongsu](https://parkjun-seongsu.com/ko/blog/book-a-designer-on-naver) directs clients to choose a designer, treatment and remaining time. A [different branch listing](https://hairsin.kr/hair-salon/1057955491/%EB%B0%95%EC%A4%80%EB%B7%B0%ED%8B%B0%EB%9E%A9-%EC%9B%90%EC%A3%BC%ED%98%81%EC%8B%A0%EC%A0%90) warns that 미지정 can mean a wait or time change. Platform-wide automatic assignment is UNVERIFIED.
3. **Menu and duration.** [Naver’s beauty setup](https://help.naver.com/service/11712/contents/10292?lang=ko) can disable starts with insufficient treatment time. A [salon advertising Naver booking](https://daejeon.ferrorium.com/p/hair/1175476974) lists a combined cut and down perm and advertises no length surcharge. This is merchant copy. An unrestricted multi-select cart and standard 기장 추가 selector are UNVERIFIED.
4. **Payment and status.** Depending on setup, reserve without payment, pay via Npay or settle after treatment. [Hair and nail settings](https://help.naver.com/service/11712/contents/10753?lang=ko&osType=COMMONOS) support a product-level 예약금 and edits to the final services. A mandatory stored card is UNVERIFIED. [Immediate or manual confirmation](https://help.naver.com/service/11712/contents/7605?lang=ko&osType=COMMONOS) affects inventory. In manual mode another client can request the same time before approval.

**Afterward.** [Naver Map updates](https://help.naver.com/service/11713/contents/11519?lang=ko&osType=COMMONOS) and [beauty reminders](https://help.naver.com/service/11712/contents/22237?lang=ko&osType=COMMONOS) use app notifications. Administrator-entered bookings get SMS updates. In MY플레이스, open 다가오는 일정, then 예약 내역. Choose [예약변경](https://help.naver.com/service/11713/contents/3752?lang=ko) if offered or [예약취소](https://help.naver.com/service/11713/bookmark/18815). Npay and planned in-store Npay can disable direct changes. Check fees before cancelling to rebook. Staff [review requests in 예약/주문](https://help.naver.com/service/11712/contents/7574?lang=ko).

### Kakao Hair Shop · 카카오헤어샵, now 마메드네

1. **Discover.** [Kakao’s historical flow](https://www.kakaocorp.com/page/detail/8084) offered salon and style search, designer portfolios, real-time slots and prepayment. The [current client app](https://apps.apple.com/kr/app/%EB%A7%88%EB%A9%94%EB%93%9C%EB%84%A4-ai-%ED%97%A4%EC%96%B4-%EC%8B%9C%EB%AE%AC%EB%A0%88%EC%9D%B4%EC%85%98-%EB%B0%8F-%EB%AF%B8%EC%9A%A9%EC%8B%A4-%EC%98%88%EC%95%BD/id1173776109?platform=ipad) identifies itself as the successor. It offers a style preview linked to a designer’s work.
2. **Designer or menu.** A [live shop page](https://mamedene.com/shops/10841) shows packages and designer booking buttons. [Le Blossom](https://mamedene.com/shops/15312/stylers/94443) presents 미지정 as its own designer profile with suggested menus. Its staff allocation algorithm is UNVERIFIED.
3. **Product detail.** [I Am Hair Jeongja](https://mamedene.com/shops/2816/products/518789/infos?stylerId=90024) lists a 90-minute perm including cut and treatment. It shows a base and separate additions below chin, shoulder, chest and waist. The shoulder tier adds ₩20,000 to ₩130,000, or ₩150,000 as of Dec 2026. This is one package. Arbitrary stacking of services is UNVERIFIED.
4. **Time and payment.** [Product terms](https://mamedene.com/shops/3251/products/118408/infos?stylerId=81465) document reservation payment and changes. [Membership](https://mamedene.com/shops/15955) is promoted. The exact current order of time selection and login, required account, phone OTP, card storage and partial-deposit choice are UNVERIFIED. Do not infer those screens from the historical release.

**Afterward.** The [same terms](https://mamedene.com/shops/3251/products/118408/infos?stylerId=81465) say payment, changes and cancellation trigger KakaoTalk messages with booking details. Use 예약 before the visit or contact support after the scheduled time. A separate advance reminder is UNVERIFIED. The [designer app](https://apps.apple.com/kr/app/%EB%A7%88%EB%A9%94%EB%93%9C%EB%84%A4-for-%EB%94%94%EC%9E%90%EC%9D%B4%EB%84%88/id1461018374) supports booking alerts, offline entries and blocking time.

### What travels well to Fullerton

In these examples, [Naver](https://parkjun-seongsu.com/ko/blog/book-a-designer-on-naver) makes loyalty to a designer visible and [마메드네](https://mamedene.com/shops/2816/products/518789/infos?stylerId=90024) spells out what the perm includes. [Fresha](https://www.fresha.com/help-center/knowledge-base/online-presence/102398-learn-how-clients-book-appointments-online) makes it easier to compare a whole visit before choosing staff. [GlossGenius](https://glossgenius.help/articles/clients-how-to-book-with-a-glossgenius-professional) shows how to finish without opening an account. These are product choices, not regional rules. None of the documented paths requires starting with a bare calendar.

A nearby example matters more than translating Korean prices. [Mue Hair Studio in Buena Park](https://muehairstudio.com/our-services/perm/mens-perm/) describes a perm with a cut, a starting price and a final quote based on length, density and technique. Borrow that explanation. Use only Bona’s approved amounts.

## Proposed flows for Salon Bona

Everything below is a proposal. The linked products are precedents. Timing, approval, privacy and pricing choices need owner sign-off. All channels use Fullerton local time and the same service rules.

### A. Mobile web booking

```mermaid
flowchart TD
    Land["Home · 한국어 / English · Book 예약하기"] --> Menu["Choose service or package"]
    Land -->|Returning client| Profile["Pick a stylist profile"]
    Profile --> Menu
    Menu --> Bundle{"Add a cut to a perm?"}
    Bundle -->|Included| Once["Show 커트 포함 · count once"]
    Bundle -->|Separate| Pair["Add compatible cut and recalculate"]
    Bundle -->|No| Length
    Once --> Length
    Pair --> Length
    Length["Choose length if needed · see estimate and duration"] --> Known{"Can we size the visit?"}
    Known -->|No| Consult["Ask staff for a quote and callback"]
    Known -->|Yes| Stylist["Confirm eligible stylist or Any · 미지정"]
    Stylist --> Time{"Full visit fits?"}
    Time -->|No| Other["Try another day or join waitlist"]
    Other -->|Try again| Stylist
    Time -->|Yes| Slot["Choose local date and time"]
    Slot --> Details["Name, phone, language, optional SMS choices"]
    Details --> Review["Review stylist, services, total, finish and policy"]
    Review --> Save{"Submit once and recheck schedule"}
    Save -->|Taken| Time
    Save -->|Timeout| Lookup["Check submission ID before retry"]
    Lookup -->|Resolved| Notice
    Save -->|Review needed| Pending["Request received · 예약 신청 접수"]
    Save -->|Booked with ID| Done["Confirmed · 예약 확정"]
    Pending --> Notice["Show status and reference on screen"]
    Done --> Notice
    Notice -->|If authorized| SMS["Send matching status and manage link"]
```

**Why this order.** Use [Fresha’s service-first sequence](https://www.fresha.com/help-center/knowledge-base/online-presence/102398-learn-how-clients-book-appointments-online) with a [Naver designer shortcut](https://parkjun-seongsu.com/ko/blog/book-a-designer-on-naver). Preserve selections when switching languages. A profile preselects the stylist and filters the menu. Never silently replace that person. For Any, offer the earliest eligible openings. Name the assigned stylist and show any price difference before submission.

**Pricing.** Borrow [마메드네’s inclusion labels](https://mamedene.com/shops/2816/products/518789/infos?stylerId=90024) and [GlossGenius add-on groups](https://glossgenius.help/articles/how-clients-book-an-appointment-through-the-online-booking-site). Offer “Not sure / 잘 모르겠어요.” If the answer changes required time beyond a safe upper bound, collect a consultation request. Otherwise show the approved range and reserve the longest plausible duration.

| Mobile review line | What to display |
|---|---|
| Perm + cut · 펌 + 커트 | “Cut included / 커트 포함” or a separate cut line. Suppress duplicate cost and time. |
| Hair length · 기장 | Selected landmark and one surcharge. “Price varies by length / 기장에 따라 금액이 달라져요.” |
| Estimated total · 예상 금액 | Base range plus separate services and applicable extras. Show time in chair and amount due today separately. Confirm the final price before starting. |
| Final action | “Request appointment / 예약 신청” for review. “Book appointment / 예약 확정하기” for immediate booking. Show the expected response time if pending. |

Start with [guest checkout](https://glossgenius.help/articles/clients-how-to-book-with-a-glossgenius-professional) and no card or deposit. Separate booking updates from optional reminders. If the save times out, look up the original submission ID. Show “Checking status” until resolved. Never ask the client to submit again blindly.

### B. Move or cancel from a text

```mermaid
flowchart TD
    Link["Open appointment link"] --> Valid{"Current link and verified phone?"}
    Valid -->|No| Recover["Verify by code or ask staff for help"]
    Recover -->|Verified| Read
    Valid -->|Yes| Read["Read current visit and policy"]
    Read --> Allowed{"Active and within change rules?"}
    Allowed -->|No| Help["Show current status and staff contact"]
    Allowed -->|Yes| Choice{"Choose action"}
    Choice -->|Cancel| Warn["Review consequences and confirm cancellation"]
    Warn -->|Yes| Cancel["Cancel once and release time"]
    Choice -->|Move| Pick["Find a new full slot while keeping old time"]
    Pick -->|No fit| Keep
    Pick -->|Time selected| Compare["Compare old and new details and confirm"]
    Compare --> Swap{"Can both changes commit together?"}
    Swap -->|Conflict| Pick
    Swap -->|Needs staff| Keep["Keep old booking and request help"]
    Swap -->|Yes| Moved["Close old visit as rescheduled and link new visit"]
    Cancel --> Sync["Stop old reminders and invalidate old link"]
    Moved --> Sync
    Sync --> Receipt["Show receipt and send allowed update"]
```

**Why.** Borrow [GlossGenius appointment links](https://glossgenius.help/articles/how-clients-can-reschedule-their-appointments-online) and [Vagaro fee acknowledgement](https://support.vagaro.com/hc/en-us/articles/4852515855643-Cancel-or-Reschedule-Services-and-Classes-for-Customers-of-a-Vagaro-Business). Opening a link only displays a page. Require a separate confirmation for either change. Scope access to one visit and version. Verify on a new device before showing details. If the client cannot receive texts or shares a number, ask staff to verify the appointment.

Keep the original if the client backs out, no replacement fits or saving fails. A successful move creates one linked confirmed visit and schedules its reminders. If the provider cannot guarantee a safe swap, send the move to staff. Reopen a stale link to a neutral recovery screen. Let pending clients withdraw a request without implying a confirmed visit.

### C. Staff first, then the voice agent

```mermaid
flowchart TD
    Call["Public salon number"] --> Open{"Open now in Fullerton?"}
    Open -->|Yes| Ring{"Staff answer?"}
    Ring -->|Yes| Staff["Staff use shared schedule · flow D"]
    Ring -->|Busy or unanswered| AI
    Open -->|No| AI["AI introduction · Korean or English"]
    AI --> Intent{"Caller needs"}
    Intent -->|Person| Transfer{"Open and private extension answers?"}
    Transfer -->|Yes| Staff
    Transfer -->|No| Msg
    Intent -->|Message or agent unsure| Msg["Confirm callback number and save staff task"]
    Intent -->|Book| Ask["Service, included cut, length, stylist and day"]
    Ask -->|Complex or unclear| Msg
    Ask -->|Clear| Find{"Shared availability"}
    Find -->|Unavailable system| Msg
    Find -->|No fit| Wait{"Join waitlist?"}
    Wait -->|Yes| List["Save preferences only · no appointment"]
    Wait -->|Wants callback| Msg
    Wait -->|Declines both| Exit["End without booking"]
    Find -->|Fits| Offer["Offer two times and read back choice"]
    Offer -->|Correction| Ask
    Offer -->|Caller agrees| Write{"Submit to shared schedule"}
    Write -->|Conflict| Find
    Write -->|Unknown result| Check["Check submission ID before retry"]
    Check -->|Unresolved| Msg
    Check -->|Known| Status
    Write -->|Saved| Status["Read actual status · requested or confirmed"]
    Status -->|Opted in| Text["Send matching update"]
```

**Why.** Use the [staff-first routing plan](03-voice-agent-tech.md) and [Twilio’s unanswered-call result](https://www.twilio.com/docs/voice/twiml/dial). Follow the [brief’s hours](briefs/_common.md), Monday through Saturday 9:30 a.m. to 7 p.m., with holiday overrides. Use a private transfer destination to avoid forwarding back to the agent. If the agent cannot answer, play a bilingual message with the website and callback hours.

Borrow [Vagaro’s waitlist](https://support.vagaro.com/hc/en-us/articles/360007887174-Book-Multiple-Services-for-Customers-of-a-Vagaro-Business). An opening prompts an invitation and a fresh availability check. For uncertain results, assign reconciliation to staff before creating anything else. Read back phone digits, local date, stylist and estimate. If the caller corrects a detail, search again. Record no audio by default. Follow the [consent and messaging checklist](03-voice-agent-tech.md).

| Outcome | Spoken response |
|---|---|
| Requested | “Staff will call to confirm. / 예약 신청을 받았어요. 매장에서 전화로 확정해 드릴게요.” |
| Confirmed, after a saved ID | “You’re booked for [date and time]. / [날짜와 시간]으로 예약이 확정됐어요.” |
| Waitlisted | “You’re on the waitlist. No time is booked yet. / 대기 명단에 올렸어요. 아직 예약이 확정된 건 아니에요.” |

### D. Staff calendar and closing summary

```mermaid
flowchart TD
    Desk["Staff phone call or walk-in"] --> Enter["Find client by phone or create guest"]
    Enter --> Plan["Choose services, stylist and start in calendar"]
    Plan --> Check{"Shared fit and conflict check"}
    Web["Web submission"] --> Check
    Voice["AI submission"] --> Check
    Check -->|Conflict| Retry["Return alternatives to original channel"]
    Check -->|Eligible for immediate booking| Commit
    Check -->|Approval required| Queue["Pending hold with source, deadline and assignee"]
    Queue --> Receipt["Send request receipt if authorized"]
    Queue --> Review{"Staff review service, price and timing"}
    Review -->|Approve| Commit{"Recheck and save once"}
    Review -->|Needs change| Talk["Call client and get agreement"]
    Talk -->|Agreed| Plan
    Review -->|Decline or expire| Free["Release hold and notify client"]
    Commit -->|Conflict| Retry
    Commit -->|Saved| Calendar["Confirmed block in stylist column"]
    Calendar --> Notify["Receipt and allowed reminders"]
    Notify -->|Delivery failed| Task["Staff follow-up · keep appointment"]
    Calendar --> Visit["Record completion, no-show or change"]
    Visit --> Close["Owner closing summary"]
    Queue -->|Still open at close| Close
    Task --> Close
    Inbox["Callbacks and waitlist"] --> Close
```

**Why.** Borrow [Square’s calendar entry](https://squareup.com/help/us/en/article/5349-schedule-and-accept-appointments) and [pending review](https://squareup.com/help/us/en/article/8444-accept-or-decline-appointments), [마메드네’s offline bookings](https://apps.apple.com/kr/app/%EB%A7%88%EB%A9%94%EB%93%9C%EB%84%A4-for-%EB%94%94%EC%9E%90%EC%9D%B4%EB%84%88/id1461018374) and [GlossGenius request expiry](https://glossgenius.help/articles/how-to-manually-approve-or-deny-client-online-booking-requests). At first, review every web and AI request. Staff can confirm directly while the client is on the line. Mark each block with source, status, service segments and stylist. Show callback details only to authorized staff.

A dated request temporarily blocks its full interval. This differs from [Naver’s manual mode](https://help.naver.com/service/11712/contents/7605?lang=ko&osType=COMMONOS), where another request can still arrive. Set an owner-approved deadline that allows for overnight closure. Escalate before expiry. Keep the original deadline during negotiation. Release or replace the hold in the same operation. If the schedule cannot enforce holds, collect undated callbacks instead.

Flows A, C and D show different views of the same save and notification. Send one receipt per appointment, status and version.

**Owner summary at close.** Proposed internal report, separate from client messages. Count today’s visits by outcome and today’s new confirmations by original source. Show moves separately. List tomorrow’s first visits, long chemical services, unassigned callbacks, expiring holds and failed notices with an owner and due time. Link to staff records instead of copying phone numbers. Review no-shows manually.

### E. Appointment history

```mermaid
stateDiagram-v2
    [*] --> Requested
    Requested --> Confirmed: staff or automatic approval
    Requested --> Declined: staff declines
    Requested --> Expired: hold lapses
    Requested --> Cancelled: client withdraws
    Confirmed --> Reminded: reminder sent
    Confirmed --> Completed: served without reminder
    Confirmed --> NoShow: staff verifies absence
    Confirmed --> Cancelled: cancellation saved
    Confirmed --> Rescheduled: replacement saved
    Reminded --> Completed: service complete
    Reminded --> NoShow: staff verifies absence
    Reminded --> Cancelled: cancellation saved
    Reminded --> Rescheduled: replacement saved
    Declined --> [*]
    Expired --> [*]
    Cancelled --> [*]
    Rescheduled --> [*]
    Completed --> [*]
    NoShow --> [*]
```

**Why.** [Square separates pending requests](https://squareup.com/help/us/en/article/8444-accept-or-decline-appointments) from [attendance confirmations and reminders](https://squareup.com/help/us/en/article/6729-customer-confirmations-with-square-appointments). Use the same distinction here. Reminded is a display label for a confirmed visit with a sent reminder. Store delivery and attendance replies separately. A failed message never cancels a booking. A same-day visit can finish without a reminder. Rescheduled ends the old record. The replacement has its own ID and links back. A waitlist entry or callback has no appointment state.

## Draft entities and data by flow

Letters refer to the five diagrams. These are proposed records for one schedule. An existing booking platform may already own some of them.

| Record | Fields and rules | Flows |
|---|---|---|
| Location and policy | Time zone, weekly hours, closures, booking horizon, lead time, approval rules, hold expiry, change cutoff, policy version, private transfer number | A to D |
| Service and package | ID, Korean and English names, aliases, included service IDs, compatible extras, order, price range, consultation flag | A, C, D |
| Length option | Landmark, bilingual label, price and time adjustment, applicable services, unknown-length rule | A, C, D |
| Service segment | Ordered phase, active minutes, processing gap, finish and cleanup minutes, stylist and chair requirements | A to D |
| Stylist and skill | ID, display names and titles, service eligibility, duration and price overrides, shifts, breaks and leave | A to D |
| Client and contact | Client ID, name, normalized phone for lookup, verification time, shared-number flag, language, optional email | A to D |
| Consent and access | Phone, consent purpose and version, channel, grant or withdrawal time, appointment link expiry, verification and revocation | A to D |
| Offer and hold | Selected service versions, resource intervals, quoted range, expiry, owner, request ID and revision | A to D |
| Appointment and items | ID, external booking ID, submission ID, client, source, assigned stylist, local date and absolute start/end, quoted items, final amount, status, replacement ID | A to E |
| History and delivery | Actor, timestamp, prior and new status, reason, attendance reply, reminder due time, delivery result and retry key | B to E |
| Waitlist and callback | Client, desired service, acceptable stylists and windows, issue, owner, due time, outreach permission and disposition | A, C, D |
| Closing summary | Local reporting date, events by source, visit outcomes, unresolved task IDs and next-day schedule. Derive from the records above. | D, E |

Use phone as the everyday lookup key. Keep a separate client ID for family members who share a number. Never disclose another appointment based on caller ID alone. Default to reserving the stylist for the full visit, including processing. Release a processing gap only if the owner permits overlap and the chair remains reserved.

### Checks before accepting real bookings

| Scenario | Expected result |
|---|---|
| Staff and website submit the same last slot | Exactly one hold or confirmation wins. The other channel offers alternatives. |
| The client adds a cut already included in a perm | One cut, one charge and one time allowance. Switching languages keeps the same selection. |
| Hypothetical 150-minute visit plus 15-minute cleanup before a 7 p.m. close | 4:15 p.m. is the latest possible start on an otherwise empty schedule. A later start is hidden. |
| A pending overnight request reaches opening time | Staff see the owner and deadline. The client sees a request receipt only. |
| A new time disappears during a move | Original visit and reminders survive. An old link cannot cancel the replacement. |
| The agent loses its response after a successful write | Lookup returns the existing booking. No duplicate or second confirmation. |
| The client declines SMS or delivery fails | Booking remains valid. Offer an on-screen or spoken reference and a staff contact path. |

## Recommendation for Salon Bona

- Have staff enter every call and walk-in in one calendar before enabling online or AI writes.
- Launch Korean and English guest booking for owner-approved cuts. Keep a direct stylist shortcut and an Any option.
- Offer perms as clearly described packages. Show cut inclusion, length adjustment and estimated finish before checkout.
- Start with staff approval and explicit pending messages. Automate simple cuts only after the conflict and recovery checks pass.
- Give clients a manage link and staff a closing list of unanswered requests. Never treat an unanswered text as a cancellation.

## Open questions for the owner

- Where do staff record bookings now? Who will enter existing appointments, walk-ins, breaks and closures?
- Which stylists work each shift? What Korean names and titles should appear? Who can perform each service?
- Which perms include a cut? What are the actual length bands, surcharges, processing gaps, cleanup times and chair limits?
- Should Any assign the earliest opening or rotate equally qualified stylists? Can prices vary by stylist?
- Who reviews web and AI requests after closing? What response deadline can the salon promise, especially on Saturday night?
- Which services need a consultation, deposit or card? What changes are allowed online, and when do fees apply?
- Which texts should be optional? Who handles clients without SMS, waitlist invitations, failed messages and the closing report?
