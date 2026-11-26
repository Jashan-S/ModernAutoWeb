/* Modern Auto — site behaviour. No libraries. */

/* ======================= SHOP SETTINGS =======================
   FORM_ENDPOINT: paste a Formspree / Web3Forms endpoint URL so quote requests
   (with photos) arrive by email. While empty, the form opens the visitor's
   email app pre-filled to the shop's address.
   HOURS: [open, close] 24h "HH:MM", or null when closed. 0 = Sunday. */
const SHOP = {
  FORM_ENDPOINT: "",
  EMAIL: "modernautorepairandbodyshop@gmail.com",
  HOURS: { 0: null, 1: ["09:00", "18:00"], 2: ["09:00", "18:00"], 3: ["09:00", "18:00"], 4: ["09:00", "18:00"], 5: ["09:00", "18:00"], 6: ["09:00", "18:00"] },
  TZ: "America/Toronto",
};

/* Google reviews shown on the home page.
   Copy reviews from the shop's own Google Business Profile, word for word:
   { text: "...", name: "First L.", note: "Google review" }
   While this list is empty, the section shows a link to the Google reviews instead. */
const REVIEWS = [];

/* ---------- Mobile nav ---------- */
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- Open / closed status ---------- */
function shopNow() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: SHOP.TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")), mins: (+get("hour") % 24) * 60 + +get("minute") };
}
const toMins = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
const fmt = (s) => { const [h, m] = s.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${ap}`; };
(function hoursUI() {
  const { day, mins } = shopNow();
  document.querySelectorAll(".hours tr[data-day]").forEach((tr) => tr.classList.toggle("is-today", +tr.dataset.day === day));
  const today = SHOP.HOURS[day];
  const isOpen = today && mins >= toMins(today[0]) && mins < toMins(today[1]);
  let text = "";
  if (isOpen) text = `Open now, until ${fmt(today[1])}`;
  else {
    for (let i = 0; i < 8; i++) {
      const d = (day + i) % 7, h = SHOP.HOURS[d];
      if (!h || (i === 0 && mins >= toMins(h[0]))) continue;
      const name = i === 0 ? "today" : i === 1 ? "tomorrow" : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d];
      text = `Closed now. Opens ${name} at ${fmt(h[0])}`; break;
    }
  }
  document.querySelectorAll("[data-open-status]").forEach((el) => { el.textContent = text; el.classList.add("status-dot"); el.classList.toggle("is-open", !!isOpen); });
})();

/* ---------- Dashboard light decoder ---------- */
const LIGHTS = {
  engine: { name: "Check engine", level: "amber", urgency: "Book a check soon. If it's flashing, slow down and get it in today.",
    means: "The engine computer has logged a fault: anything from a loose gas cap to a misfire or a failing sensor. A flashing light usually means a misfire that can damage the catalytic converter.",
    check: "We read the stored codes with a scan tool, then test the part the code points to, so you don't pay for guesses.", need: "Warning light or diagnostics" },
  oil: { name: "Oil pressure", level: "red", urgency: "Stop as soon as it's safe and turn the engine off.",
    means: "The engine isn't getting enough oil pressure. Driving on like this can ruin an engine in minutes.",
    check: "Oil level and leaks first, then the oil pressure sensor, pump and filter.", need: "Mechanical repair" },
  battery: { name: "Battery / charging", level: "red", urgency: "Get it checked today. The car is running on battery power and will stall when it runs out.",
    means: "The charging system isn't keeping the battery charged, usually the alternator, the drive belt or the battery itself.",
    check: "A battery load test, alternator output, belt condition and wiring connections.", need: "Mechanical repair" },
  brake: { name: "Brake warning", level: "red", urgency: "If the parking brake is off and the light stays on, don't keep driving. Call us.",
    means: "The parking brake is on, the brake fluid is low, or there's a fault in the brake system.",
    check: "Brake fluid level and leaks, pads, rotors, lines and the brake system sensors.", need: "Brakes or suspension" },
  temp: { name: "Engine temperature", level: "red", urgency: "Pull over and turn the engine off. Don't open the radiator cap while it's hot.",
    means: "The engine is overheating. Common causes are low coolant, a leak, a stuck thermostat, a failed fan or water pump.",
    check: "A cooling-system pressure test for leaks, thermostat, fan, water pump and radiator.", need: "Mechanical repair" },
  abs: { name: "ABS", level: "amber", urgency: "Safe to drive carefully, but book a check. Your anti-lock brakes may not work.",
    means: "The anti-lock braking system has turned itself off because of a fault. Normal braking still works.",
    check: "ABS codes, wheel-speed sensors and wiring, and the ABS module.", need: "Brakes or suspension" },
  tpms: { name: "Tire pressure", level: "amber", urgency: "Check your tires soon. Cold weather often sets it off.",
    means: "One or more tires is low on air, or a tire-pressure sensor has failed.",
    check: "Pressure in all four tires, a leak or nail check, and the sensors.", need: "Tires" },
  airbag: { name: "Airbag", level: "red", urgency: "Book a check soon. Your airbags may not deploy in a crash.",
    means: "The airbag system has found a fault, often a seat sensor, a clock spring in the steering wheel, or wiring.",
    check: "Airbag system codes, sensors and connectors.", need: "Warning light or diagnostics" },
};
const decoder = document.querySelector("[data-decoder]");
if (decoder) {
  const panel = decoder.querySelector("[data-explain]");
  const show = (key) => {
    const L = LIGHTS[key];
    decoder.querySelectorAll(".light").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.light === key)));
    panel.innerHTML = `
      <span class="explain__level" data-level="${L.level}">${L.level === "red" ? "Red light: stop soon" : "Amber light: get it checked"}</span>
      <h3>${L.name}</h3>
      <p><strong>${L.urgency}</strong></p>
      <dl><dt>What it usually means</dt><dd>${L.means}</dd><dt>What we check</dt><dd>${L.check}</dd></dl>
      <a class="btn btn--yellow" href="contact.html?need=${encodeURIComponent(L.need)}#quote">Book this check</a>`;
  };
  decoder.querySelectorAll(".light").forEach((b) => b.addEventListener("click", () => show(b.dataset.light)));
  show("engine");
}

/* ---------- Reviews ---------- */
const reviewsEl = document.querySelector("[data-reviews]");
if (reviewsEl && REVIEWS.length) {
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  reviewsEl.className = "reviews";
  reviewsEl.innerHTML = REVIEWS.map((r) => `
    <article class="review"><div class="stars" aria-label="5 stars">★★★★★</div><p>${esc(r.text)}</p>
    <footer><span class="avatar" aria-hidden="true">${esc(r.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase())}</span><span>${esc(r.name)}<small>${esc(r.note || "Google review")}</small></span></footer></article>`).join("");
}

/* ---------- Multi-step quote form ---------- */
const form = document.getElementById("quote-form");
if (form) {
  const steps = [...form.querySelectorAll(".step")];
  const prog = [...form.querySelectorAll(".progress li")];
  const back = form.querySelector("[data-back]"), next = form.querySelector("[data-next]"), send = form.querySelector("[data-send]");
  const status = form.querySelector(".form-status");
  const photoField = form.querySelector("[data-photo-field]");
  let cur = 0;

  const params = new URLSearchParams(location.search);
  const want = params.get("need");
  if (want) { const r = [...form.querySelectorAll('input[name="need"]')].find((i) => i.value === want); if (r) r.checked = true; }
  const day = form.querySelector('input[type="date"]'); if (day) day.min = new Date().toISOString().slice(0, 10);

  const syncPhotos = () => { const r = form.querySelector('input[name="need"]:checked'); if (photoField) photoField.hidden = !(r && r.hasAttribute("data-photos")); };
  form.addEventListener("change", (e) => { if (e.target.name === "need") syncPhotos(); });
  syncPhotos();

  const summary = () => {
    const d = new FormData(form);
    const rows = [["Need", d.get("need")], ["Vehicle", [d.get("year"), d.get("vehicle")].filter(Boolean).join(" ")], ["Details", d.get("details")], ["Name", d.get("name")], ["Phone", d.get("phone")], ["Email", d.get("email")], ["When", [d.get("preferred_day"), d.get("preferred_time")].filter(Boolean).join(", ")]];
    const photos = form.querySelector("#q-photos");
    if (photos && photos.files.length && !photoField.hidden) rows.push(["Photos", `${photos.files.length} attached`]);
    form.querySelector("[data-summary]").innerHTML = rows.filter(([, v]) => v).map(([k, v]) => `<dt>${k}</dt><dd>${String(v).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]))}</dd>`).join("");
  };
  const go = (i) => {
    cur = i;
    steps.forEach((s, n) => (s.hidden = n !== i));
    prog.forEach((p, n) => { p.classList.toggle("is-current", n === i); p.classList.toggle("is-done", n < i); });
    back.hidden = i === 0; next.hidden = i === steps.length - 1; send.hidden = i !== steps.length - 1;
    if (i === steps.length - 1) summary();
    const first = steps[i].querySelector("input, textarea, select, .step-title");
    if (first && document.activeElement !== document.body) first.focus({ preventScroll: true });
  };
  const valid = () => {
    const fields = [...steps[cur].querySelectorAll("input, textarea, select")];
    for (const f of fields) { if (!f.checkValidity()) { f.reportValidity(); return false; } }
    return true;
  };
  next.addEventListener("click", () => { if (valid()) go(cur + 1); });
  back.addEventListener("click", () => go(cur - 1));
  const say = (msg, ok) => { status.textContent = msg; status.className = "form-status " + (ok ? "is-ok" : "is-err"); status.focus(); };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (cur !== steps.length - 1) { if (valid()) go(cur + 1); return; }
    if (form.querySelector(".hp input")?.value) return;
    const data = new FormData(form);
    if (SHOP.FORM_ENDPOINT) {
      send.disabled = true; send.textContent = "Sending…";
      try {
        const res = await fetch(SHOP.FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        form.reset(); go(0); syncPhotos();
        say("Request sent. We'll call you back during shop hours.", true);
      } catch { say("That didn't send. Call the shop at (905) 677-0955 or try again.", false); }
      finally { send.disabled = false; send.textContent = "Send request"; }
      return;
    }
    const lines = [];
    for (const [k, v] of data.entries()) { if (v instanceof File || !v || k === "_gotcha") continue; lines.push(`${k.replace(/_/g, " ")}: ${v}`); }
    location.href = `mailto:${SHOP.EMAIL}?subject=${encodeURIComponent(`Quote request: ${data.get("need") || ""} - ${data.get("name") || ""}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    say("Your email app has opened with your request filled in. Press send there. For body work, attach your photos to that email.", true);
  });
}
