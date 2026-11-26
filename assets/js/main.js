/* Modern Auto — site behaviour. No libraries. */

/* ======================= SHOP SETTINGS =======================
   Edit these in one place.
   FORM_ENDPOINT: paste a Formspree / Web3Forms / Basin endpoint URL here
   so booking + estimate requests (with photos) arrive by email.
   While it is empty, forms fall back to opening the visitor's email app
   pre-filled to the shop's address (photos must then be attached by hand).
   HOURS: PLACEHOLDER — confirm with the shop before launch.
   Format: [open, close] in 24h "HH:MM", or null for closed. 0 = Sunday. */
const SHOP = {
  FORM_ENDPOINT: "",
  EMAIL: "modernautorepairandbodyshop@gmail.com",
  HOURS: {
    0: null,
    1: ["08:00", "18:00"],
    2: ["08:00", "18:00"],
    3: ["08:00", "18:00"],
    4: ["08:00", "18:00"],
    5: ["08:00", "18:00"],
    6: ["09:00", "14:00"],
  },
  TZ: "America/Toronto",
};

/* ---------- Mobile nav ---------- */
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

/* ---------- Footer year ---------- */
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- Open / closed status (shop's local time) ---------- */
function shopNow() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SHOP.TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, mins: (+get("hour") % 24) * 60 + +get("minute") };
}
const toMins = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
const fmt = (s) => {
  const [h, m] = s.split(":").map(Number);
  const ap = h >= 12 ? "pm" : "am"; const h12 = h % 12 || 12;
  return m ? `${h12}:${String(m).padStart(2, "0")} ${ap}` : `${h12} ${ap}`;
};

(function hoursUI() {
  const { day, mins } = shopNow();
  document.querySelectorAll(".hours tr[data-day]").forEach((tr) => {
    if (+tr.dataset.day === day) tr.classList.add("is-today");
  });
  const today = SHOP.HOURS[day];
  const isOpen = today && mins >= toMins(today[0]) && mins < toMins(today[1]);
  document.querySelectorAll("[data-open-status]").forEach((el) => {
    el.classList.toggle("is-open", !!isOpen);
    if (isOpen) {
      el.textContent = `Open now, until ${fmt(today[1])}`;
    } else {
      // find next opening
      for (let i = 0; i < 7; i++) {
        const d = (day + i) % 7; const h = SHOP.HOURS[d];
        if (!h) continue;
        if (i === 0 && mins >= toMins(h[0])) continue;
        const name = i === 0 ? "today" : i === 1 ? "tomorrow" : ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d];
        el.textContent = `Closed now. Opens ${name} at ${fmt(h[0])}`;
        break;
      }
    }
  });
})();

/* ---------- Request form ---------- */
const form = document.getElementById("request-form");
if (form) {
  // Pre-select request type from ?type=estimate|service|fleet
  const params = new URLSearchParams(location.search);
  const t = params.get("type");
  if (t) {
    const radio = form.querySelector(`input[name="request_type"][value="${t}"]`);
    if (radio) radio.checked = true;
  }
  const svc = params.get("service");
  if (svc) {
    const sel = form.querySelector("#service");
    if (sel && [...sel.options].some((o) => o.value === svc)) sel.value = svc;
  }

  // Show photo field only for body estimates
  const photoField = form.querySelector("[data-photo-field]");
  const syncType = () => {
    const v = form.querySelector('input[name="request_type"]:checked')?.value;
    if (photoField) photoField.hidden = v !== "estimate";
  };
  form.addEventListener("change", (e) => { if (e.target.name === "request_type") syncType(); });
  syncType();

  // No past dates
  const date = form.querySelector('input[type="date"]');
  if (date) date.min = new Date().toISOString().slice(0, 10);

  const status = form.querySelector(".form-status");
  const say = (msg, ok) => { status.textContent = msg; status.className = "form-status " + (ok ? "is-ok" : "is-err"); status.focus(); };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.querySelector(".hp input")?.value) return; // spam trap
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const data = new FormData(form);
    const btn = form.querySelector('button[type="submit"]');

    if (SHOP.FORM_ENDPOINT) {
      btn.disabled = true; btn.textContent = "Sending…";
      try {
        const res = await fetch(SHOP.FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        form.reset(); syncType();
        say("Request sent. We'll call you back during shop hours to confirm a time.", true);
      } catch {
        say("That didn't send. Please call the shop at (905) 677-0955 or try again.", false);
      } finally {
        btn.disabled = false; btn.textContent = btn.dataset.label;
      }
      return;
    }

    // Fallback: compose an email
    const lines = [];
    for (const [k, v] of data.entries()) {
      if (v instanceof File || !v || k === "_gotcha") continue;
      lines.push(`${k.replace(/_/g, " ")}: ${v}`);
    }
    const subject = `Website request: ${data.get("request_type") || "service"} - ${data.get("name") || ""}`;
    location.href = `mailto:${SHOP.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    say("Your email app has opened with the request filled in. Press send there. For a body estimate, attach your photos to that email.", true);
  });
}
