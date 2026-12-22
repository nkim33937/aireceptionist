# Live AI receptionist: setup (about 15 minutes, free)

This gives you a **real phone number** you can call in front of the owner. An AI answers in Korean or any other language and books from the salon's menu and open times.

We use **Vapi** because new accounts get a free US phone number plus about $5–10 of credit, with no credit card. At about $0.10 per minute that's 50+ minutes of live calls, plenty for practice and demos.

> Menu names in the Vapi dashboard change from time to time. If a label below doesn't match exactly, look for the closest one.

## 1. Make the prompt
From the `salon-receptionist` folder:
```
node receptionist/build-prompt.js
```
This writes `receptionist/system-prompt.txt` from `web/salon-data.js`: menu, stylists, hours, and the open times for the next few weeks. **Re-run it the day before each demo**, because the open times are real dates.

## 2. Create the assistant
1. Sign up at **dashboard.vapi.ai**.
2. **Assistants → Create Assistant → Blank template.** Name it `Salon Bona Receptionist`.
3. **First message** (the assistant speaks first):
   ```
   안녕하세요, 살롱 보나입니다. Hello, this is Salon Bona. 무엇을 도와드릴까요?
   ```
4. **Model:** provider **Anthropic**, and pick a current Claude model. A Sonnet model sounds best in Korean. If replies feel slow on the phone, switch to a Haiku model. Paste all of `system-prompt.txt` into **System prompt**.
5. **Transcriber** (speech-to-text): it has to understand Korean *and* English.
   - Try **Deepgram, Nova-3, language "Multi"** first, if the language list includes Korean in multi mode.
   - If it doesn't, pick a provider that lists Korean (Google, Azure or Gladia) and set Korean as the language. English callers usually still work, but test it.
   - This is the setting most worth testing. I couldn't confirm which providers currently support Korean in auto-detect mode.
6. **Voice:** provider **ElevenLabs**, model **Multilingual v2** (best quality) or **Flash v2.5** (faster). Both speak Korean. Pick a warm female or male voice and press play to check it sounds natural in Korean.
7. **Call limits** (saves credits): max call duration **5 minutes**, silence timeout **20–30 seconds**.
8. **Call summary / Analysis → Summary prompt:** this is the owner's Korean summary:
   ```
   이 통화를 미용실 원장님께 드릴 한국어 요약으로 3줄 이내로 작성하세요.
   포함할 것: 고객 이름, 전화번호, 원하는 시술, 디자이너, 예약 날짜·시간(또는 취소 대기 신청이나 메시지 내용), 고객이 사용한 언어.
   ```
   After each call, the summary appears in **Call Logs**. Open it during the pitch to show the owner what they'd get.
9. **Publish / Save.**

## 3. Get the free phone number
**Phone Numbers → Create Phone Number → free Vapi number.** Pick a 714 or 657 area code if offered (they're local to Fullerton). Assign it to `Salon Bona Receptionist`. Calls to that number now go to the AI.

## 4. Test before the pitch (do all three)
- **Korean:** "안녕하세요, 다음 주에 펌 하고 싶은데요. 주디 선생님 되나요?" Then finish the booking with a name.
- **English:** "Hi, can I get a men's cut this week? Anyone's fine."
- **Spanish (or any language):** "Hola, quiero un corte de dama."
Then check **Call Logs** for the Korean summary and the transcript.

## 5. Put it on the website and the deck
In `web/salon-data.js`, fill in:
```js
const VOICE_DEMO = {
  phone: "(714) 555-0142",          // your Vapi number
  vapiPublicKey: "…",               // Organization settings → API Keys → PUBLIC key (not the private one)
  vapiAssistantId: "…",             // Assistants → Salon Bona Receptionist → copy ID
};
```
- `site.html` then shows the number and a **"Talk to our AI receptionist"** button that starts a voice call right in the browser. That's handy when you're demoing on a laptop without a phone.
- `pitch/deck.html` shows the number on the "try it now" slide.

Only ever put the **public** key in these files. The private key must never go in a web page.

## What it does and doesn't do (be upfront in the pitch)
- ✅ Real phone number, real conversation in any language, follows the real menu, offers real open times, Korean summary for the owner.
- ⚠️ It doesn't write to a live calendar yet, and it doesn't send real texts. In the demo it "books" from the list of open times. Hooking it up to a real calendar (Cal.com, one per stylist) and real SMS (Twilio) is part of the $1,000 setup.

## Open-source alternative
For the paid install, see `AIRECEPTIONIST.md`: the self-hosted open-source AIReceptionist, with a ready Salon Bona config.

## If you run out of free credit
- **ElevenLabs Agents:** the free plan includes 15 call minutes and a website widget. Use the same prompt.
- **Self-hosted, for the real install:** fork `lobbystack/lobbystack` or `7XLabs/Aiva` (both MIT licensed) with a Twilio number. You then pay only for phone and AI usage, about $20–60/month at a small salon.
