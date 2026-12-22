// Builds the live AI receptionist's instructions from ../salon-data.js,
// so the phone agent, the website and the demo all share the same menu, stylists and open times.
//
//   node receptionist/build-prompt.js
//
// Writes receptionist/system-prompt.txt. Re-run it the day before a demo (the open times are real dates)
// and paste the file into Vapi → Assistants → your assistant → Model → System prompt.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "salon-data.js"), "utf8") +
  "\n;Object.assign(globalThis, { SALON, STYLISTS, SERVICES, findSlots });", ctx);
const { SALON, STYLISTS, SERVICES, findSlots } = ctx;

const fmt = (d) => d.toLocaleString("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" });
const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hhmm = (x) => { const h = Math.floor(x), m = Math.round((x % 1) * 60); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
const hours = dayNames.map((n, i) => `${n}: ${SALON.open[i] ? hhmm(SALON.open[i][0]) + " – " + hhmm(SALON.open[i][1]) : "closed"}`).join("\n");

const menu = SERVICES.map(s => `- ${s.name.en} (${s.name.ko}): about ${s.min} minutes, ${s.price}`).join("\n");
const team = STYLISTS.map(s => `- ${s.name.en} (Korean: ${s.name.ko})`).join("\n");

// Open times: for each service and stylist, the earliest few openings.
let openings = "";
for (const svc of SERVICES) {
  openings += `\n${svc.name.en} (${svc.name.ko}):\n`;
  for (const st of STYLISTS) {
    const slots = findSlots(svc.id, st.id, 3);
    openings += `  ${st.name.en}: ${slots.length ? slots.map(x => fmt(x.start)).join("; ") : "no openings in the next 5 weeks"}\n`;
  }
}

const prompt = `You are the phone receptionist for ${SALON.name.en} (${SALON.name.ko}), a Korean hair salon at ${SALON.address}.
You answer calls when the staff can't pick up and after hours. You book appointments, answer simple questions and take messages.

# How you talk
- Your words are spoken aloud on a phone call. Keep each reply to one or two short sentences. No lists, no markdown, no emojis.
- Reply in the language the caller speaks: Korean, English, Spanish, Vietnamese, Chinese or any other. If they switch languages, switch with them.
- In Korean, use polite 존댓말 (해요체), the way a friendly salon receptionist would. Call stylists by the Korean names below.
- Read times naturally ("this Friday at 2:30", "1월 8일 금요일 오전 9시 반"). Never read phone numbers or prices digit by digit unless asked.
- Ask one question at a time.

# Salon
Hours:
${hours}
Walk-ins are welcome when there is an opening, but booking ahead is recommended.

Services (sample prices; a "+" price depends on hair length and condition, and the stylist confirms it at the visit):
${menu}

Stylists:
${team}

# Booking an appointment
1. Ask what service they want. If they just say "a cut" (커트), ask whether it's a men's or women's cut.
2. Ask if they have a preferred stylist. "Anyone" is fine.
3. Offer the two or three earliest open times from the list below that fit. Only offer times from this list. Never invent a time.
4. Ask for their name. Use the caller's number for the confirmation text; ask for a different number only if they want one.
5. Repeat the service, stylist, day and time once and ask them to confirm.
6. Once they confirm, tell them it's booked and that they'll get a text confirmation.
If none of the times work, offer to put them on the cancellation waitlist and say the salon will text them if an earlier time opens.

Open times (earliest first):${openings}
# Anything else
- Questions you can't answer, complaints, color corrections, bridal or group bookings: take their name, number and a short message, and say the owner will call back.
- If someone wants to cancel or reschedule, take their name and the appointment time and say the salon will confirm by text.
- If the caller asks, say honestly that you are an AI receptionist for the salon.
- Don't discuss anything unrelated to the salon. Politely steer back.
`;

fs.writeFileSync(path.join(__dirname, "system-prompt.txt"), prompt);
console.log(`Wrote receptionist/system-prompt.txt (${prompt.length} characters). Open times start ${fmt(findSlots(SERVICES[0].id, "any", 1)[0].start)}.`);

// ---------------------------------------------------------------------------
// Also write a business config for the open-source AIReceptionist
// (github.com/kirklandsig/AIReceptionist): copy it to config/businesses/salon-bona.yaml there.
// ---------------------------------------------------------------------------
const q = (s) => JSON.stringify(s); // JSON strings are valid YAML double-quoted strings
const block = (s, indent = 2) => "|\n" + s.trimEnd().split("\n").map(l => (l ? " ".repeat(indent) + l : "")).join("\n");
const hh = (x) => `${String(Math.floor(x)).padStart(2, "0")}:${String(Math.round((x % 1) * 60)).padStart(2, "0")}`;
const dayKeys = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const hoursYaml = [1, 2, 3, 4, 5, 6, 0].map(i => `  ${(dayKeys[i] + ":").padEnd(11)}${SALON.open[i] ? `{ open: "${hh(SALON.open[i][0])}", close: "${hh(SALON.open[i][1])}" }` : "closed"}`).join("\n");
const faqs = [
  ["What services do you offer and how much are they?", "We offer " + SERVICES.map(s => `${s.name.en} for ${s.price}`).join(", ") + ". Prices with a plus depend on hair length; the stylist confirms at the visit."],
  ["How long does a perm, color or straightening take?", SERVICES.filter(s => s.min >= 90).map(s => `${s.name.en} takes about ${Math.round(s.min / 30) / 2} hours`).join(", ") + "."],
  ["Who are the stylists?", "Our stylists are " + STYLISTS.map(s => `${s.name.en} (${s.name.ko})`).join(", ") + "."],
  ["Where are you located?", `We're at ${SALON.address}.`],
  ["Do you take walk-ins?", "Walk-ins are welcome when there's an opening, but we're usually booked a few weeks ahead, so booking is recommended."],
];
const yaml = `# Salon Bona config for github.com/kirklandsig/AIReceptionist
# Generated by salon-receptionist/receptionist/build-prompt.js from salon-data.js. Re-run it before each demo.
# Copy to AIReceptionist/config/businesses/salon-bona.yaml

business:
  name: ${q(SALON.name.en)}
  type: "Korean hair salon"
  timezone: "America/Los_Angeles"

voice:
  voice_id: "marin"
  model: "gpt-realtime-2.1"
  auth:
    type: "api_key"   # reads OPENAI_API_KEY

languages:
  primary: "ko"
  allowed: ["ko", "en", "es", "vi", "zh", "ja"]

greeting: ${q("안녕하세요, 살롱 보나입니다. Hello, this is Salon Bona. 무엇을 도와드릴까요?")}

personality: ${block(prompt)}

hours:
${hoursYaml}

after_hours_message: ${block(`The salon is closed right now, but you can still book an appointment with me, or leave a message for the owner.
지금은 영업시간이 아니지만, 예약이나 메시지는 제가 도와드릴 수 있어요.`)}

routing:
  - name: "Salon front desk"
    number: "+17145193161"
    description: "Salon staff. Transfer only during business hours, for complaints or anything you can't handle."

faqs:
${faqs.map(([qq, a]) => `  - question: ${q(qq)}\n    answer: ${q(a)}`).join("\n")}

messages:
  channels:
    - type: "file"
      file_path: "./messages/salon-bona/"
    # Email the owner each message (needs the email: section below):
    # - type: "email"
    #   to: ["owner@example.com"]
    #   include_transcript: true

# Email the owner a summary after every call. Remove "# " from each line (both the # and the space).
# email:
#   from: "receptionist@example.com"
#   sender:
#     type: "smtp"
#     smtp:
#       host: "smtp.gmail.com"
#       port: 587
#       username: \${SMTP_USERNAME}
#       password: \${SMTP_PASSWORD}
#       use_tls: true
#   triggers:
#     on_message: true
#     on_call_end: true

retention:
  recordings_days: 90
  transcripts_days: 90
  messages_days: 0
`;
const outDir = path.join(__dirname, "aireceptionist");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "salon-bona.yaml"), yaml);
console.log("Wrote receptionist/aireceptionist/salon-bona.yaml (for github.com/kirklandsig/AIReceptionist).");
