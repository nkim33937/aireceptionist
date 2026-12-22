# Voice booking for Salon Bona

21 December 2026. All prices are USD as of Dec 2026. This is a source review. No accounts, calls, or live bookings were made. UNVERIFIED means the evidence does not establish the claim for this salon.

**Keep the public number and forward missed calls to a bilingual pilot. Start with callback requests.** The [draft](../../receptionist/aireceptionist/salon-bona.yaml) tells the agent to offer sample times, declare a booking and promise a text. It has no calendar configuration. Its only message destination is a local directory. [The booking handler](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L2137-L2142) returns a callback offer in that state. Two people could hear the same slot confirmed without either getting an appointment.

The [project brief](briefs/_common.md) describes a phone-only salon. The prior research outlines the pipeline. The first decision now is where staff, the website and the agent will all record bookings.

## What AIReceptionist actually does

I inspected [commit 9ad68a0](https://github.com/kirklandsig/AIReceptionist/commit/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e) in the read-only clone. Paths below start at `receptionist/` unless marked otherwise.

| Input or stage | What the code does | Consequence for Bona |
|---|---|---|
| Incoming call | A carrier sends the call over SIP. A [LiveKit dispatch rule](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/documentation/deployment-guide.md#L348-L381) creates a room per call and selects a named Python worker. [agent.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L649-L673) selects YAML by job metadata, then `RECEPTIONIST_CONFIG`, then the first sorted file. | Pin `salon-bona` explicitly. A missing selector can load another business. |
| Business and voice | [config.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/config.py#L916-L937) rejects unknown top-level keys. [agent.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L2457-L2480) starts a LiveKit AgentSession with OpenAI Realtime. The [draft](../../receptionist/aireceptionist/salon-bona.yaml) selects Pacific time, Marin, `gpt-realtime-2.1` and API-key auth. | Adding a YAML service list alone would fail validation. A switch to Gemini requires replacing the model integration. |
| Speech and hours | [prompts.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/prompts.py#L234-L313) builds instructions from personality, hours and the closed message. [agent.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L1353-L1386) requests the greeting and matches FAQs by case-insensitive substring. [Transfer](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L1392-L1496) uses the named SIP route. | Hours in prose do not decide which phone rings. Enforce opening hours in routing and transfer code. Add Korean FAQ aliases. A Korean question need not match English text. |
| Languages | [prompts.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/prompts.py#L7-L62) recognizes Korean and tells the model to stay in an alternate language for the rest of the call. The [draft](../../receptionist/aireceptionist/salon-bona.yaml) asks it to follow switches and even allow other languages. [Relative dates](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L621-L647) use English phrases. | Start with Korean and English. Keep polite 해요체. Change language on request, not on a single English service name. Resolve 다음 주 금요일 to an explicit local date and read it back before searching. |
| Messages and storage | [Message channels](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/config.py#L331-L424) support file, webhook and email. [Lifecycle](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/lifecycle.py#L281-L294) checks separate transcript and recording switches. [retention/sweeper.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/retention/sweeper.py#L24-L42) treats zero as keep forever. | The draft's 90-day settings do not enable recording. Its `messages_days: 0` retains callback files indefinitely. Choose a deletion period, schedule cleanup and give someone a monitored inbox. |

### How a real booking would work

1. Enable `calendar` with Google credentials and a calendar ID. [config.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/config.py#L647-L678) defaults to one 30-minute duration, 15 minutes after, two hours' notice and a 30-day window. [Google setup](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/documentation/google-calendar-setup.md) covers authorization.
2. [check_availability](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L2119-L2233) parses local time and fetches busy periods. [booking/availability.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/booking/availability.py#L9-L69) expands busy periods, tests the full service against hours and ranks starts on a 15-minute grid. It returns up to three near the requested time.
3. [book_appointment](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L2235-L2385) rejects starts outside the [last three batches of offers](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L1255-L1266). [booking/booking.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/booking/booking.py#L48-L99) checks the exact interval again, then creates an event with caller details, an unverified identity flag and an optional email invite. A detected conflict triggers another search.
4. **Remaining race.** The final read and write are separate. Two callers can both pass the read. The last check also excludes the cleanup buffer. A calendar invite cannot satisfy a promise to send SMS. See [booking/client.py](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/booking/client.py) and the [tool implementations](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L2119-L2385).

### What to build before accepting appointments

Proposed contract for the website, front desk and phone agent. The [current tool set](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/documentation/function-tools-reference.md) and [Google client](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/booking/client.py) lack a salon booking adapter, stylist assignment and a customer change workflow.

| Tool | Required behavior |
|---|---|
| List services and staff | Store confirmed durations, price rules, skills, shifts, breaks, cleanup and Korean names by stable ID. For “anyone,” search qualified staff. Block the full interval until the owner approves overlapping processing time. |
| Search and reserve | Return expiring offers tied to service, stylist and start. Recheck the entire interval on commit. Enforce one reservation per resource and time in the shared booking system. Reuse a request ID on retries. |
| Confirm and notify | Read back date, local time, service and stylist. Require a booking ID before saying 예약됐어요. Send one consented text per booking. If delivery fails, keep the booking and alert staff. If the write times out, look it up before retrying. |
| Change or cancel | Verify the caller against the booking before revealing details. Route corrections, group services and uncertain identities to staff. Until integrated, say “예약 요청을 남겼어요. 아직 확정되지 않았습니다.” |

If the owner selects Square, map offers to service variations and team members through [SearchAvailability and CreateBooking](https://developer.squareup.com/docs/bookings-api/use-the-api). Seller-level writes require Appointments Plus or Premium. Check [seller permissions and plan](https://developer.squareup.com/docs/bookings-api/what-it-is) first. Square adoption is UNVERIFIED. If staff keep a separate paper book, take requests only.

### Deployment and licensing

| Path | Work and operating risk |
|---|---|
| LiveKit Cloud with the Python worker | Moderate. Configure the [inbound trunk and dispatch rule](https://docs.livekit.io/telephony/accepting-calls/inbound-trunk/), store keys, run the [named worker](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/documentation/deployment-guide.md#L385-L410) and monitor failed calls. The [free Build quotas](https://docs.livekit.io/deploy/admin/quotas-and-limits/) include 1,000 third-party SIP minutes and separately 1,000 hosted agent minutes. New requests fail at the cap. At 900 minutes, leave room for testing and billing increments or choose paid capacity. |
| Self-host media and worker | High. Run LiveKit Server, Redis, a [separate SIP service](https://docs.livekit.io/transport/self-hosting/sip-server/) and the worker. Manage public signaling, media ports, TLS, upgrades and failover. The [worker](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L2713-L2722) selects BVCTelephony for SIP. [LiveKit's comparison](https://docs.livekit.io/intro/cloud/) lists Krisp under Cloud. Replace or disable that filter and test noisy audio. Stock self-hosted behavior is UNVERIFIED. OpenAI still processes speech. |

[LICENSE](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/LICENSE) is GNU AGPLv3. Under [§13](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/LICENSE#L540-L550), a modified network version must prominently offer all remote users access to its corresponding source at no charge. A public GitHub release is one possible delivery method. For a phone service, plan an audible offer and accessible source URL. Keep credentials and customer data out. Review the scope of linked code and the delivery method with counsel before deploying a modified fork. If distributing copies, also review §§4 to 6.

## Korean and English on one call

Test **Gemini Live** against **Vapi with Soniox or Deepgram and a Korean voice**. Gemini documents natural switching. The separate transcription route lets reviewers see whether the recognizer lost an English name. Keep OpenAI 2.1 as the comparison if evaluating the fork. Relative quality on Korean salon calls is UNVERIFIED.

| Option | Evidence and limitation |
|---|---|
| OpenAI Realtime | [Prompt guidance](https://developers.openai.com/cookbook/examples/realtime_prompting_guide) addresses unintended language switches. [OpenAI lists](https://developers.openai.com/api/docs/deprecations) January 20, 2027 for shutdown of `gpt-realtime`. Use [2.1](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) for tool calls and interruptions. Korean-English accuracy on that version is UNVERIFIED. |
| Gemini Live | [Google](https://docs.cloud.google.com/gemini/platform/models/live-api/configure-language-voice) lists ko-KR and supports switching during conversation on 3.8 Live. Test whether it preserves a Korean sentence around an English name. |
| ElevenLabs Agents | [Korean speech](https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support) and [optional language detection](https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/language-detection) support changing the response language. Enable it throughout the call. Output switching does not establish mixed-word recognition. [Scribe v2 Realtime's roughly 150 ms median](https://elevenlabs.io/docs/eleven-agents/customization/asr-models) measures transcription only. |
| Cartesia | [Sonic 3.6](https://docs.cartesia.ai/build-with-cartesia/tts-models/latest) synthesizes Korean and English. [Cartesia quotes about 90 ms](https://docs.cartesia.ai/get-started/overview) to first audio byte. Pair with a recognizer. Listen for unnatural pronunciation of English names in Korean responses. |
| Deepgram | **Yes, Korean STT.** [Nova-3 multilingual](https://developers.deepgram.com/docs/nova-3-language-prompting) includes `ko`. [Streaming code-switching](https://developers.deepgram.com/changelog/2026/10/23) works with `language=multi`. Try Korean and English hints. Do not assume an older multilingual configuration has the same coverage. |
| Soniox | [Vendor claims Korean switching across 60+ languages](https://soniox.com/platform/korean). [Vapi's integration](https://docs.vapi.ai/providers/transcriber/soniox) offers real-time multilingual recognition and endpoint detection. The vendor quotes sub-200 ms STT. Test mid-sentence switches. Independent superiority is UNVERIFIED. |
| Retell | [Korean locale](https://www.retellai.com/changelog/more-languages-max-call-duration-and-more) and [selectable language sets](https://www.retellai.com/changelog) are documented. Verify the exact Korean-English pair and chosen voice in the account. Mid-sentence accuracy is UNVERIFIED. |
| Vapi | [Multilingual configuration](https://docs.vapi.ai/assistants/examples/multilingual-agent) combines a transcriber, voice and language instructions. [AssemblyAI Universal 3.6 Pro](https://docs.vapi.ai/providers/transcriber/assembly-ai) also lists Korean. Record the precise provider choices in any comparison. |

### What the benchmarks establish

[HiKE, EACL 2026, table 2](https://aclanthology.org/2026.findings-eacl.33.pdf#page=3) reports 21.8% overall mixed error and 28.8% error at switch points for GPT-4o-Transcribe. Those scores belong to a transcription model. They cannot rank the live agents above. Score “Judy” and “root touch-up” separately from the surrounding Korean.

[Leobit](https://leobit.com/blog/real-time-voice-ai-gpt-live-vs-gemini-live-vs-elevenlabs/) streamed synthetic English speech. It ran 24 trials per option and 40 for ElevenLabs. Times below are seconds from end of speech, median and 95th percentile. The lookup retrieved knowledge. Korean telephone and booking performance remain UNVERIFIED.

| Tested stack | First sound without lookup | Actual answer with lookup |
|---|---:|---:|
| Gemini 3.8 Live | 0.91 / 1.58 | 1.43 / 1.67 |
| Azure GPT Realtime | 1.22 / 1.82 | 2.16 / 3.15 |
| ElevenLabs Agents | 1.19 / 1.62 | 2.27 / 3.23 |

**Proposed acceptance test.** Use the same 30 scripted calls per finalist with consenting bilingual testers. Split evenly across Korean, English and mixed speech. Repeat difficult turns with dryer noise, interruptions and a competing website reservation.

- “다음 주 금요일 두 시 반에 Judy 선생님한테 root touch-up 가능해요?” Check date, 2:30 p.m., stylist and service.
- “Actually, 토요일로 바꿔 주세요. 커트만요.” Replace both date and service. Release the old offer.
- “문자는 보내지 마세요.” Complete the booking without sending a text.

Have a native speaker score politeness and pronunciation. Compare exact booking fields, correction count, first sound and time to a valid offer at median and p95. Block launch on any false confirmation, duplicate, wrong appointment or unwanted text. Report handoffs separately.

## Keep the existing number

The actual carrier, plan, hunt group, voicemail timer, forwarding charges and caller ID behavior are UNVERIFIED. Ask for the bill before choosing codes. Busy means the service reports busy. No answer means the ring timer expires. Unreachable usually refers to a service or device failure. [Verizon illustrates the distinction](https://businessdigitalvoice.verizon.com/call-forwarding-troubleshooting/).

| Specific service | Busy and unanswered calls | Unreachable or closed |
|---|---|---|
| [AT&T Phone Advanced](https://www.att.com/support/smallbusiness/article/smb-digital-phone/KM1000459/) | Separate busy and no-answer codes below. | Safe Call Forwarding covers disruption. All Call Forwarding can cover closed hours manually. |
| [Spectrum Business Voice](https://enterprise.spectrum.com/content/dam/spectrum/enterprise/en/pdfs/support/user-guides/spectrum-business-voice-user-guide.pdf#page=4) | Call Forward Busy and No Answer can interact with hunting. Check which line receives the call. | [Enterprise UC with Webex](https://enterprise.spectrum.com/content/dam/spectrum/enterprise/en/pdfs/resources/product-briefs/SE-UC-PB007_UC-with-Webex-Bundle-Feature-Brief.pdf#page=1) lists Not Reachable. Availability on basic Voice is UNVERIFIED. |
| [Comcast Business VoiceEdge](https://cdn.wcdc.business.comcast.com/~/media/business_comcast_com/PDFs/getstarted/Business%20VoiceEdge%20End%20User%20Guides/BC_BVE_POR_EndUserFeatureGuide_V3_Rev_11_15_Linked.pdf?rev=46266158-a429-4b67-8140-4b15c3ef455e#page=15) | Separate busy and no-answer features. | [VoiceEdge guide](https://cdn.business.comcast.com/~/media/business_comcast_com/PDFs/getstarted/Business%20VoiceEdge%20End%20User%20Guides/VoiceEdge%20Mobile%20App%20Guide_Rev.%2011.16_8.5x11.pdf.pdf?rev=82d4d88d-41e9-43a2-9970-2301af3ceb88#page=18) lists Not Reachable. These guides are old. Current account controls are UNVERIFIED. |
| [RingCentral extension](https://support.ringcentral.com/content/dam/support/us/en/pdf/get-started/v2/RCA_Configuring_Your_Extensions_Call_Handling_Settings.pdf#page=5) | Set work hours and ring order. Under **Missed calls**, select **Forward to external number**. | Check [company rules](https://developers.ringcentral.com/guide/voice/call-routing/manual/company-answering-rules) first. Route closed hours to the agent. Separate busy and outage triggers are UNVERIFIED. |
| [Verizon Business Digital Voice](https://businessdigitalvoice.verizon.com/call-forwarding-troubleshooting/) | Enable When Busy and When No Answer. Set the ring interval. | An administrator enables Business Continuity for network failures. |

### Option 1. Keep the carrier and forward to a second number

1. Provision a private agent number. Connect it to the hosted agent or [LiveKit inbound trunk](https://docs.livekit.io/telephony/accepting-calls/inbound-trunk/). Save existing voicemail and routing settings. Use a separate unforwarded staff extension for transfers.
2. Enable busy and no-answer forwarding to that number. Target about 15 seconds before forwarding and set voicemail later. On [AT&T Phone Advanced](https://www.att.com/support/smallbusiness/article/smb-digital-phone/KM1000459/) dial `*90`, destination, `#` for busy. Repeat with `*92` for no answer and `*372` for disruption. Disable respectively with `*91#`, `*93#` and `*373#`. Use these codes only on the documented product.
3. Set a Pacific schedule where available. Ring staff Monday through Saturday from 9:30 a.m. until 7 p.m. Route directly to the agent otherwise, including Sunday and holiday overrides. Without a scheduler, keep the ring delay or use AT&T `*72` plus destination and `#` at close, then `*73#` at opening. Recheck conditional rules afterward. [Hours](briefs/_common.md) · [AT&T controls](https://www.att.com/support/smallbusiness/article/smb-digital-phone/KM1000459/)
4. Before cutover, test answered, busy, call waiting, no answer, outage, closed, withheld caller ID and agent failure. Confirm the original callback number verbally. Never transfer to the forwarded public line. Restore saved settings if voicemail wins or calls loop.

### Option 2. Port the public number and control the ring order

1. Build the flow on a temporary number first. Keep a separate working staff line or SIP endpoint. Check bundled internet, alarm, fax and emergency service dependencies before moving the number.
2. Verify portability. Submit matching account, authorized signer, service address and letter of authorization. [Twilio](https://help.twilio.com/hc/en-us/articles/223179348-Porting-a-Phone-Number-to-Twilio) requests a bill within 30 days. [Telnyx](https://support.telnyx.com/en/articles/3267816-united-states-number-porting) lists the billing telephone number, account, local address and latest invoice. Keep current service active through cutover.
3. Point the incoming number at a [time-of-day handler](https://www.twilio.com/docs/serverless/functions-assets/quickstart/time-of-day-routing) using `America/Los_Angeles`. Closed calls skip staff. For open calls use [Twilio Dial](https://www.twilio.com/docs/voice/twiml/dial) with an action URL and a 10-second timeout. Twilio adds about five seconds. Keep staff voicemail later than the effective timeout.
4. On `busy`, `no-answer` or `failed`, send the original caller to the agent via [Dial Sip](https://www.twilio.com/docs/voice/twiml/sip). End on a completed staff conversation or caller cancellation. For Telnyx, use [TeXML Dial](https://developers.telnyx.com/docs/voice/programmable-voice/texml-verbs/dial/index) with timeout, action and Sip. Verify its callback values independently. If the agent fails, play a bilingual callback instruction and offer a human destination.
5. Repeat the option 1 tests before and after porting. Keep a direct-to-staff routing rule for rollback. Changing that rule leaves the number with the new carrier.

## California calls and confirmation texts

This is a launch checklist for counsel review. The salon's legal entity, vendor data handling and exact calling technology are UNVERIFIED.

### Announce the AI before collecting details

Use a bilingual opening. “안녕하세요, 살롱 보나 AI 예약 도우미입니다. Hello, I’m Salon Bona’s AI receptionist. You can ask for a person.” Offer a callback when staff are away. Replace the [draft's disclosure only on request](../../receptionist/aireceptionist/salon-bona.yaml).

- [Business and Professions Code §17941](https://codes.findlaw.com/ca/business-and-professions-code/bpc-sect-17941/) addresses deceptive bot use online for specified commercial or electoral purposes. I found no basis in that section for a blanket inbound phone rule.
- [California AB 1609, §§22625 to 22626](https://media.orrick.com/Media%20Library/public/files/ailawcenter/2026/09/20250ab1609_91.pdf#page=1) addresses misleading human impersonation and disclosure by large private businesses with **more than $500 million** in national annual gross revenue. Bona appears outside that threshold, subject to ownership verification. See the [California Lawyers Association analysis](https://calawyers.org/privacy-law/ab-1609-and-customer-service-chatbots-californias-new-requirements-for-transparency-and-human-assistance/).
- Keep automated outbound voice callbacks off. [Public Utilities Code §2874](https://law.justia.com/codes/california/code-puc/division-1/part-2/chapter-10/article-1/section-2874/) governs covered automatic dialing-announcing calls. It requires a natural, unrecorded introduction, specified business details, a consent request and disclosure of artificial voice use. The [FCC ruling](https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf#page=1) puts AI-generated voices within TCPA artificial voice restrictions. Answering an inbound call does not authorize an outbound campaign.

### Keep recording off by default

[California Penal Code §632](https://law.justia.com/codes/california/code-pen/part-1/title-15/chapter-1-5/section-632/) requires all-party consent for recording confidential communications. [§632.7](https://law.justia.com/codes/california/code-pen/part-1/title-15/chapter-1-5/section-632-7/) separately addresses covered cellular and cordless calls. Treat all callers as covered. Review live audio processing, vendor retention, analytics and transcript storage separately. Check every provider even if local files are disabled.

**Code hazard.** [agent.py starts recording](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L2698-L2714) before the [spoken preamble](https://github.com/kirklandsig/AIReceptionist/blob/9ad68a0ab24eb63ef99a28f21e0d6006e1def37e/receptionist/agent.py#L1353-L1376). There is no affirmative response gate there. Leave both recording and saved transcripts off. If later approved, play a fixed prompt before capture. Require a clear yes from each party. Silence or refusal keeps capture off. Pause before adding staff and get their consent too.

> May we record and transcribe this call to check appointment details? Say yes or press 1 to agree. Say no or press 2 to continue without recording or saving a transcript.
>
> 예약 내용 확인을 위해 통화를 녹음하고 대화 내용을 글로 저장해도 될까요? 동의하시면 “네”라고 하시거나 1번을 눌러 주세요. 원하지 않으시면 “아니요”라고 하시거나 2번을 눌러 주세요. 녹음이나 대화 내용 저장 없이 계속 도와드릴게요.

Use this wording only after verifying both paths. Store the decision, time and prompt version separately. If a vendor cannot honor refusal, route to a human before that vendor receives audio.

### Text consent and A2P 10DLC

[TCPA implementation, 47 CFR §64.1200](https://www.law.cornell.edu/cfr/text/47/64.1200) distinguishes covered informational messages from marketing and governs revocation. Applicability depends on technology and content. Follow [Twilio's consent policy](https://www.twilio.com/en-us/legal/messaging-policy) for every confirmation. Obtain express opt-in to the specific number and purpose. Caller ID alone is insufficient. Keep promotions out. Covered automated marketing requires separate prior express written consent.

1. For US application texts from a local ten-digit number, register the salon's business profile and brand. With an EIN, consider Low Volume Standard. Without a tax ID, check sole proprietor eligibility. Register the salon as the sender. [Twilio quickstart](https://www.twilio.com/docs/messaging/compliance/a2p-10dlc/quickstart) · [Brand types](https://help.twilio.com/articles/1260800720410-What-is-A2P-10DLC-)
2. Create a Messaging Service, associate the sender and submit a campaign describing confirmations. Supply sample messages, opt-in proof, privacy and terms URLs, and HELP and STOP handling. Include the exact bilingual script used. [Campaign registration](https://www.twilio.com/docs/trust-hub/registrations/a2p-10dlc-campaign) · [Verbal consent requirements](https://help.twilio.com/articles/11847054539547-A2P-10DLC-Registration-Requirements-for-US-Messaging)
3. Example script, with real URLs required before use. “May Salon Bona send one appointment confirmation text to the number ending in 1234? Message and data rates may apply. Reply HELP for help or STOP to opt out. Terms at [terms URL] and privacy at [privacy URL]. You can book without texting. Is that a yes or no?” Log number, timestamp, scope, script version and response. Confirm enrollment on yes. Honor revocation immediately across senders. Offer the same choice in Korean.
4. Wait for approval and verify sender association before sending. [Twilio](https://help.twilio.com/articles/1260800720410-What-is-A2P-10DLC-) says brand registration usually takes minutes and can take 24 hours. [Standard campaign review](https://www.twilio.com/docs/messaging/compliance/a2p-10dlc/quickstart) can take five business days. Escalate after ten days pending. Allow extra time for corrections.
5. [Twilio's fee schedule](https://help.twilio.com/hc/en-us/articles/1260803965530-A2P-10DLC-Fees) lists $4.50 for either low-volume or sole proprietor branding plus $15 campaign vetting. Budget $19.50 upfront. Low-volume mixed costs $1.50/month and sole proprietor $2/month. Verify the approved category. These fees do not buy consent.

[US SMS](https://www.twilio.com/en-us/sms/pricing/us?rd=1) starts at $0.0083 per segment plus carrier fees. [UCS-2](https://www.twilio.com/docs/glossary/what-sms-character-limit) permits 70 units in a single text or 67 per part when split. Test the full Korean template with opt-out text. For 300 opted-in confirmations at one or two segments, allow $2.49 or $4.98 plus carrier fees and campaign fees. Use actual bookings for the forecast.

## Monthly voice budget

**300 agent calls × 3 billed minutes = 900 minutes.** Prices as of Dec 2026. These are scenarios, not quotes. Exclude tax, existing carrier service, forwarding charges, extra staff legs, SMS, booking subscriptions, engineering and support. Provider compatibility, actual rounding and usage are UNVERIFIED.

[Twilio US pricing](https://www.twilio.com/en-us/voice/pricing/us) gives $1.15 for a local number plus $0.0085 per inbound minute, or $8.80. Add $0.004/min for a separate programmable SIP leg when used, bringing that path to $12.40. For a ported number also count time before transfer and $0.014/min for US outbound staff legs. The table assumes only agent traffic.

| Route | Calculation for 900 minutes | Monthly | Effective per minute |
|---|---|---:|---:|
| AIReceptionist, self-hosted LiveKit | $34.56 new audio + $18 model allowance + $12.40 phone and SIP + [one $24 VM](https://www.digitalocean.com/pricing/droplets) | $88.96 | $0.099 |
| [Vapi](https://vapi.ai/pricing) | 900 × ($0.05 hosting + $0.0095 to $0.0099 Deepgram + $0.0077 to $0.0452 OpenAI + $0.0146 to $0.0238 ElevenLabs) + $8.80 phone | $82.42 to $124.81 | $0.092 to $0.139 |
| [Retell](https://www.retellai.com/pricing) | 900 × ($0.055 infrastructure + $0.013 GPT-4.1 mini + $0.015 Cartesia + $0.015 US telephony) + $2 number | $90.20 | $0.100 |
| [ElevenLabs Agents Pro](https://elevenlabs.io/pricing/agents) | $99 for 1,238 included minutes + $8.80 external phone + $0 to $18 illustrative incremental model spend | $107.80 to $125.80 | $0.120 to $0.140 |
| [AgentZap Professional](https://agentzap.ai/pricing) | $295 for 450 minutes + 450 × $0.75. Add $499 setup unless waived for the six-month term. | $632.50 | $0.703 |

**How to adjust the estimates**

- [OpenAI audio token timing](https://developers.openai.com/api/docs/guides/voice-latency-cost?voice-api=realtime) and [2.1 prices](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) imply 600 input tokens per caller speech minute and 1,200 output tokens per agent speech minute. Assume each speaks 40% of connected time. New audio costs (240 × $32 + 480 × $64) ÷ 1,000,000 = $0.0384/min. The extra $0.02/min is an UNVERIFIED reserve for context replay, tools, text and reasoning. Cache behavior matters. Each additional $0.01/min adds $9. A single VM is a sizing assumption with no redundancy.
- Vapi uses its calculator ranges. A Soniox configuration requires repricing. ElevenLabs deducts model charges from credits. The $0 case assumes remaining credits absorb them. The $18 sensitivity assumes additional spend of $0.02/min. Neither is a guaranteed limit. Confirm external telephony charges with each platform.
- AgentZap Starter at $109 plus 750 × $0.85 reaches $746.50. Business costs $899. Professional costs $1,131.50 in month one with setup. [Published plans](https://agentzap.ai/pricing) list scheduling and recording. Korean switching, recording controls, direct writes to the selected book and any additional phone fees are UNVERIFIED.

## Recommendation for Salon Bona

- Keep the existing line. Forward missed calls first. Port only if the carrier cannot provide acceptable routing or time controls.
- Pilot Korean and English callback requests with recording off. Assign a staff member to close each request.
- Compare Gemini Live with a Vapi transcription pipeline on identical tasks. Use the owner’s assessment of Korean and the resulting bookings to choose.
- Put staff and website bookings in the same system before allowing voice writes. Start with one simple service and test simultaneous requests.
- Budget roughly $90 to $125 monthly for a managed developer platform before integration and support. Defer the fork unless its operational and AGPL obligations are acceptable.

## Open questions for the owner

- Which carrier and plan appear on the bill? Is there a hunt group, voicemail or a private staff line? How long should staff ring?
- Where do staff record appointments today? Will every stylist use the same live book as the website?
- Which stylists, Korean names, prices, durations, breaks, processing overlaps and holiday hours are correct? Which services need consultation?
- Who handles failed bookings and callbacks, and how soon? Which languages beyond Korean and English need coverage?
- Should callers receive one optional text or reminders too? Does the business have an EIN, privacy notice and SMS terms?
- How many missed calls and completed bookings occur monthly? May the pilot retain callback details, and for how long?
