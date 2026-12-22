/* Shared salon data for the AI receptionist (index.html) and the website (site.html).
   Edit this one file to match the real salon. */
/* =========================================================
   CONFIG: edit these to match the real salon
   ========================================================= */
const SALON = {
  name: { en: "Salon Bona", ko: "살롱 보나", es: "Salon Bona", vi: "Salon Bona", zh: "Salon Bona" },
  address: "1917 W Malvern Ave, Fullerton, CA",
  open: [null, [9.5, 19], [9.5, 19], [9.5, 19], [9.5, 19], [9.5, 19], [9.5, 19]], // Sun..Sat, 24h decimal; null = closed
  callerId: "(714) 555-0123",
};
const PRICING = { setup: 1000, monthly: 200 };
// Live AI receptionist for demos (see receptionist/SETUP.md). Fill these in after setting up Vapi.
const VOICE_DEMO = {
  phone: "",            // the Vapi phone number, e.g. "(213) 555-0142". Shown on the website and the deck.
  vapiPublicKey: "",    // Vapi dashboard → Organization settings → API keys → PUBLIC key (safe to put in a web page)
  vapiAssistantId: "",  // Vapi dashboard → Assistants → your assistant → copy ID
};

const STYLISTS = [
  { id: "lee",  name: { en: "Mr. Lee", ko: "이 원장님", es: "el Sr. Lee", vi: "anh Lee", zh: "李老师" } },
  { id: "judy", name: { en: "Judy", ko: "주디 선생님", es: "Judy", vi: "chị Judy", zh: "Judy" } },
  { id: "coco", name: { en: "Coco", ko: "코코 선생님", es: "Coco", vi: "chị Coco", zh: "Coco" } },
];
// SAMPLE services/prices — replace with the salon's real menu
const SERVICES = [
  { id: "mens_cut",   min: 30,  price: "$35",   name: { en: "Men's cut", ko: "남성 커트", es: "Corte de caballero", vi: "Cắt tóc nam", zh: "男士剪发" },
    kw: ["men", "man's", "mens", "male", "guy", "남자", "남성", "투블럭", "caballero", "hombre", "nam", "男"] },
  { id: "womens_cut", min: 45,  price: "$45",   name: { en: "Women's cut", ko: "여성 커트", es: "Corte de dama", vi: "Cắt tóc nữ", zh: "女士剪发" },
    kw: ["women", "woman", "ladies", "female", "여자", "여성", "dama", "mujer", "nữ", "女"] },
  { id: "perm",       min: 150, price: "$150+", name: { en: "Perm", ko: "펌", es: "Permanente", vi: "Uốn tóc", zh: "烫发" },
    kw: ["perm", "펌", "파마", "permanente", "uốn", "uon", "烫"] },
  { id: "color",      min: 120, price: "$120+", name: { en: "Color", ko: "염색", es: "Tinte", vi: "Nhuộm tóc", zh: "染发" },
    kw: ["color", "colour", "dye", "balayage", "highlight", "염색", "탈색", "tinte", "color", "nhuộm", "nhuom", "染"] },
  { id: "straight",   min: 180, price: "$200+", name: { en: "Straightening (magic)", ko: "매직 스트레이트", es: "Alaciado", vi: "Duỗi tóc", zh: "拉直" },
    kw: ["straight", "magic", "매직", "스트레이트", "alaciado", "laciado", "duỗi", "duoi", "拉直"] },
  { id: "scalp",      min: 45,  price: "$60",   name: { en: "Scalp treatment", ko: "두피 케어", es: "Tratamiento de cuero cabelludo", vi: "Chăm sóc da đầu", zh: "头皮护理" },
    kw: ["scalp", "두피", "cuero", "da đầu", "头皮"] },
];
const GENERIC_CUT = ["cut", "haircut", "trim", "커트", "컷", "머리 자르", "corte", "cắt", "cat toc", "剪"];

/* =========================================================
   CALENDAR (fake existing bookings, seeded so it's stable)
   ========================================================= */
const SLOT_MIN = 30;
const DAYS_AHEAD = 35;
function rng(seed) { return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
const today0 = new Date(); today0.setHours(0, 0, 0, 0);
function dayDate(i) { const d = new Date(today0); d.setDate(d.getDate() + i); return d; }
function hoursFor(d) { return SALON.open[d.getDay()]; }
function slotsFor(d) { const h = hoursFor(d); return h ? Math.round((h[1] - h[0]) * 60 / SLOT_MIN) : 0; }
function slotTime(d, idx) { const h = hoursFor(d); const t = new Date(d); t.setMinutes(h[0] * 60 + idx * SLOT_MIN); return t; }

// busy[dayIndex][stylistId] = array of 0 (free) | 1 (busy) | 2 (new AI booking)
const busy = [];
for (let i = 0; i < DAYS_AHEAD; i++) {
  const d = dayDate(i); const n = slotsFor(d); busy[i] = {};
  // the salon is "booked about a month out": very full soon, gradually freer
  const fill = i < 14 ? 0.93 : i < 24 ? 0.78 : 0.55;
  STYLISTS.forEach((s, si) => {
    const r = rng((d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate()) * 7 + si + 1);
    const arr = new Array(n).fill(0); let k = 0;
    while (k < n) {
      if (r() < fill) { const len = 1 + Math.floor(r() * 4); for (let j = 0; j < len && k < n; j++) arr[k++] = 1; }
      else k++;
    }
    busy[i][s.id] = arr;
  });
}
function findSlots(serviceId, stylistId, limit = 4) {
  const svc = SERVICES.find(s => s.id === serviceId);
  const need = Math.ceil(svc.min / SLOT_MIN);
  const ids = stylistId && stylistId !== "any" ? [stylistId] : STYLISTS.map(s => s.id);
  const out = [];
  for (let i = 1; i < DAYS_AHEAD && out.length < limit; i++) {
    const d = dayDate(i); const n = slotsFor(d); if (!n) continue;
    for (let k = 0; k + need <= n && out.length < limit; k++) {
      for (const id of ids) {
        if (busy[i][id].slice(k, k + need).every(v => v === 0)) {
          out.push({ day: i, idx: k, stylist: id, service: serviceId, start: slotTime(d, k) });
          break;
        }
      }
    }
  }
  return out;
}
function reserve(slot) {
  const need = Math.ceil(SERVICES.find(s => s.id === slot.service).min / SLOT_MIN);
  const arr = busy[slot.day][slot.stylist];
  if (!arr.slice(slot.idx, slot.idx + need).every(v => v === 0)) return false;
  for (let j = 0; j < need; j++) arr[slot.idx + j] = 2;
  return true;
}
