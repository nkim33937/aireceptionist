# Brief 05 — Booking flows, step by step, drawn out
Output: research/05-booking-flows.md

Read _common.md, research/02-salon-bona-recon.md and research/03-voice-agent-tech.md first.

1. Teardown: for Vagaro, Fresha, Square Appointments, Booksy, GlossGenius, Naver 예약 (네이버 예약 헤어샵) and Kakao Hair Shop (카카오헤어샵), document the client booking flow screen by screen:
   order of steps (service first vs stylist/디자이너 first vs time first), how multi-service bookings work (cut + perm), how length-based add-on pricing (기장 추가) is shown, how "any stylist" works, what is asked at checkout (account? phone OTP? card on file? deposit/예약금?), confirmation + reminder + reschedule/cancel flow, and what the salon staff see. Cite help-center docs or screenshots you find. Note where flows differ between Korean apps and US apps.
2. Draw the proposed Salon Bona flows as Mermaid diagrams, with a short note on each design choice and which product it is copied from:
   a. Client web booking (mobile-first, Korean/English toggle): landing -> service -> stylist -> date/time -> details -> confirm -> SMS. Include multi-service and "price varies by length" handling.
   b. Reschedule / cancel via SMS link.
   c. Phone call: staff rings first -> no answer or after hours -> voice agent -> book / take message / transfer. Include failure paths (no slot fits -> waitlist, agent unsure -> callback request).
   d. Staff side: how a phone booking taken by staff gets into the same schedule, how staff see/approve new online and AI bookings, the owner's end-of-day summary.
   e. State diagram of an appointment: requested -> confirmed -> reminded -> completed / no-show / cancelled / rescheduled.
3. List the data each flow needs (services with duration + processing gap + price range, stylist skills and schedules, client phone as identity) as a draft entity list.
End with "## Recommendation for Salon Bona" and "## Open questions for the owner".
