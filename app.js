// ===== CONFIGURACIÓN: pon aquí los datos reales de la agencia =====
// Mientras estén vacíos, la web no muestra ningún número ni email inventado.
const CONFIG = {
  whatsapp: "", // número con prefijo, sin "+" ni espacios. Ej.: "240222000000"
  email: "",
};

// Fotos de Wikimedia Commons: la licencia obliga a mantener estos créditos.
const CREDITS = [
  ["Pico Basilé (portada)", "Amitsawant0812", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:The_Great_Bioko_mountain.jpg"],
  ["Catedral de Malabo", "Denis Barthel", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Santa_Isabel_Malabo_20131224_140204.jpg"],
  ["Plaza de Malabo", "Ben Sutherland", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Malabo_(16513094965).jpg"],
  ["Carretera en Bioko", "Pablo Suarez y Sanchez", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Solidaridad_en_la_isla_de_Bioko_(Guinea_Ecuatorial).jpg"],
  ["Playa de Ureca", "Francesca Calisti", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ureka_beach.jpg"],
  ["Lago Biaó", "Francesca Calisti", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Lake_Biao.jpg"],
  ["Corisco (playa y fiesta benga)", "Rafael Toledano", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Fiesta_tradicional_de_los_Benga,_Isla_Corisco_-_Guinea_Ecuatorial_01.jpg"],
  ["Kogo y estuario del Muni", "Vivaldi kONTZ SMITH", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kogo.jpg"],
  ["Monte Alén", "Mehlauge", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Nationalpark_Monte_Al%C3%A9n.jpg"],
  ["Basílica de Mongomo", "Kachelus", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Basilica_of_the_Immaculate_Conception,_Mongomo.jpg"],
  ["Bata", "Ben Sutherland", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Bata,_2015-02_-i---i-_(16326864069).jpg"],
  ["Atardecer en Ureca", "Francesca Calisti", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Atardecer_en_la_playa_de_Ureca_(Ureka)_Guinea_Ecuatorial.jpg"],
  ["Arena Blanca", "ColleBlanche", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Arena_Blanca_beach,_pirogues.jpg"],
  ["Río cerca de Mbini", "Blitz1980", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Benito_(Mbini)_River_Sendje_Equatorial_Guinea_10_2015_BNB-UM.jpg"],
  ["Fiesta benga en Corisco", "Rafael Toledano", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Fiesta_tradicional_de_los_Benga,_Isla_Corisco_-_Guinea_Ecuatorial_02.jpg"],
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// ---------- contacto directo ----------
if ($("#direct") && (CONFIG.whatsapp || CONFIG.email)) {
  const box = $("#direct");
  if (CONFIG.whatsapp) box.insertAdjacentHTML("beforeend", `<a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp +${CONFIG.whatsapp}</a>`);
  if (CONFIG.email) box.insertAdjacentHTML("beforeend", `<a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`);
  box.hidden = false;
  $("#mailSend").hidden = !CONFIG.email;
}

// ---------- créditos ----------
CREDITS.forEach(([what, who, lic, url]) => {
  const li = document.createElement("li");
  li.innerHTML = `${what}: <a href="${url}" target="_blank" rel="noopener">${who}</a>, ${lic}`;
  $("#creditsList").prepend(li);
});

// ---------- idioma ES / EN (se puede enlazar con ?lang=en) ----------
let lang = (navigator.language || "es").startsWith("es") ? "es" : "en";
try { lang = localStorage.getItem("ceiba-lang") || lang; } catch { /* sin almacenamiento */ }
const asked = new URLSearchParams(location.search).get("lang");
if (asked === "es" || asked === "en") {
  lang = asked;
  try { localStorage.setItem("ceiba-lang", lang); } catch { /* ignorar */ } // se mantiene al cambiar de página
}

function applyLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  $$("[data-en]").forEach((el) => {
    if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
    el.innerHTML = lang === "en" ? el.dataset.en : el.dataset.es;
  });
  for (const [key, attr] of [["Alt", "alt"], ["Ph", "placeholder"], ["Aria", "aria-label"]]) {
    $$(`[data-en-${key.toLowerCase()}]`).forEach((el) => {
      if (el.dataset["es" + key] === undefined) el.dataset["es" + key] = el.getAttribute(attr);
      el.setAttribute(attr, el.dataset[lang + key]);
    });
  }
  $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  split();
  wake();
  const err = $("#eName");
  if (err?.textContent) err.textContent = nameError();
}
$$(".lang button").forEach((b) => b.addEventListener("click", () => {
  applyLang(b.dataset.lang);
  try { localStorage.setItem("ceiba-lang", lang); } catch { /* ignorar */ }
}));

// ---------- menú móvil ----------
const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
function setMenu(open) {
  links.classList.toggle("open", open);
  nav.classList.toggle("menu", open);
  burger.setAttribute("aria-expanded", open);
  $("use", burger).setAttribute("href", open ? "#i-x" : "#i-list");
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && links.classList.contains("open")) { setMenu(false); burger.focus(); } });
matchMedia("(min-width: 1280px)").addEventListener("change", () => setMenu(false));

// ---------- la barra se esconde al bajar y vuelve al subir ----------
let lastY = scrollY;
function bar() {
  const y = scrollY;
  nav.classList.toggle("solid", y > innerHeight * 0.3);
  if (Math.abs(y - lastY) < 6) return;
  nav.classList.toggle("up", y > lastY && y > innerHeight * 0.3);
  lastY = y;
}

// ---------- letras: llegan separadas y se juntan al entrar en cada sección ----------
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (v) => 1 - (1 - v) ** 3;
const scenes = $$(".scene").map((el) => ({ el, title: $(".t", el), hero: el.classList.contains("hero"), dense: el.classList.contains("dense"), in: 0, out: 0, letters: [] }));
function split() {
  if (calm) return;
  $$(".t, .w").forEach((el) => {
    const text = ($(".sr", el) || el).textContent; // si ya estaba partido, el texto entero está en .sr
    const big = el.classList.contains("t");
    const show = document.createElement("span");
    show.setAttribute("aria-hidden", "true");
    text.split(" ").forEach((word, i) => {
      if (i) show.append(" ");
      const p = document.createElement("span");
      p.className = "p";
      p.style.setProperty("--i", i);
      if (big) [...word].forEach((ch) => { const l = document.createElement("span"); l.className = "l"; l.textContent = ch; p.append(l); });
      else p.textContent = word;
      show.append(p);
    });
    const plain = document.createElement("span"); // para lectores de pantalla
    plain.className = "sr"; plain.textContent = text;
    el.replaceChildren(plain, show);
  });
  scenes.forEach((s) => { s.letters = s.title ? $$(".l", s.title) : []; s.drawn = ""; });
}
const places = $$(".place").map((el) => ({ el }));
let rail;
if (places.length) {
  document.body.insertAdjacentHTML("beforeend", `<nav class="rail" aria-label="Lugares" data-en-aria="Places"></nav>`);
  rail = $(".rail");
  places.forEach((p) => {
    const h = $("h2", p.el);
    rail.insertAdjacentHTML("beforeend", `<a href="#${p.el.id}"><span data-en="${h.dataset.en}">${h.textContent}</span></a>`);
    p.link = rail.lastElementChild;
  });
}
const born = performance.now();
let running = false;
function tick(now) {
  const vh = innerHeight;
  let moving = false;
  for (const s of scenes) {
    const r = s.el.getBoundingClientRect();
    if (r.top > vh * 1.1 || r.bottom < -vh * 0.1) { s.in = r.top > 0 ? 0 : 1; s.out = r.top > 0 ? 0 : 1; continue; }
    let to = s.dense ? clamp((vh - (s.title || s.el).getBoundingClientRect().top) / (vh * 0.55)) : clamp(1.12 - r.top / vh);
    if (s.hero) to = Math.min(to, clamp((now - born) / 900));
    const off = s.dense ? 0 : clamp(1 - r.bottom / vh);
    // se persigue el valor para que la rueda del ratón no dé tirones
    s.in += (to - s.in) * 0.16; s.out += (off - s.out) * 0.2;
    if (Math.abs(to - s.in) + Math.abs(off - s.out) > 0.0015 || (s.hero && now - born < 1000)) moving = true;
    else { s.in = to; s.out = off; }
    s.el.classList.toggle("on", s.in > 0.62 && s.out < 0.6);
    const key = s.in.toFixed(3) + s.out.toFixed(3);
    if (key === s.drawn) continue;
    s.drawn = key;
    const n = s.letters.length, mid = (n - 1) / 2;
    s.letters.forEach((l, i) => {
      const k = 1 - ease(clamp(s.in * 1.7 - 0.7 * (i / Math.max(1, n - 1))));
      const x = (i - mid) / Math.max(4, mid) * k * 1.1;
      const y = k * 1.25 - s.out * (0.25 + 0.55 * ((i * 7) % 5) / 4);
      l.style.transform = k || s.out ? `translate(${x.toFixed(3)}em, ${y.toFixed(3)}em)` : "";
      l.style.opacity = clamp(1 - k * 1.15);
    });
  }
  let here = false;
  for (const p of places) {
    const r = p.el.getBoundingClientRect();
    const on = r.top < vh * 0.5 && r.bottom > vh * 0.5;
    p.link.classList.toggle("on", on);
    here ||= on;
  }
  rail?.classList.toggle("show", here);
  running = moving;
  if (moving) requestAnimationFrame(tick);
}
const wake = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
addEventListener("scroll", () => { bar(); wake(); }, { passive: true });
addEventListener("resize", wake);

// ---------- las fotos se cargan una pantalla antes de llegar ----------
const nearIO = new IntersectionObserver((es) => es.forEach((e) => {
  e.target.classList.toggle("near", e.isIntersecting);
  if (e.isIntersecting) $$(".ph img", e.target).forEach((i) => { i.loading = "eager"; });
}), { rootMargin: "130% 0px" });
scenes.forEach((s) => nearIO.observe(s.el));

// ---------- sección actual en el menú ----------
const navIO = new IntersectionObserver((es) => es.forEach((e) => {
  const a = $(`.nav-links a[href="#${e.target.id}"]`);
  if (a) a.classList.toggle("on", e.isIntersecting);
}), { rootMargin: "-45% 0px -50% 0px" });
$$('.nav-links a[href^="#"]').forEach((a) => navIO.observe($(a.hash)));

// ---------- mapa: el punto viaja al lugar señalado ----------
const placeLinks = $$("#places a");
function pinTo(a) {
  const [x, y] = a.dataset.xy.split(",").map(Number);
  placeLinks.forEach((l) => l.classList.toggle("on", l === a));
  $("#pin").style.transform = `translate(${x}px, ${y}px)`;
  const label = $("#pinLabel");
  label.textContent = a.textContent;
  label.setAttribute("x", x + 22);
  label.setAttribute("y", y + 6);
}
placeLinks.forEach((a) => {
  const [cx, cy] = a.dataset.xy.split(",");
  $("#dots").insertAdjacentHTML("beforeend", `<circle cx="${cx}" cy="${cy}" r="3.5"/>`);
  a.addEventListener("pointerenter", () => pinTo(a));
  a.addEventListener("focus", () => pinTo(a));
});
if (placeLinks.length) pinTo(placeLinks[0]);

// ---------- pestañas de viajes ----------
const tabs = $$(".tab");
function selectTab(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    $("#" + t.getAttribute("aria-controls")).hidden = !on;
    $(`[data-tab=${t.getAttribute("aria-controls")}]`).hidden = !on; // cada viaje, su foto
  });
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => selectTab(t));
  t.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const n = tabs[(i + d + tabs.length) % tabs.length];
    selectTab(n); n.focus();
  });
});
// los enlaces preseleccionan el viaje y el tipo de viajero
$$("[data-trip], [data-who]").forEach((b) => b.addEventListener("click", () => {
  if (b.dataset.trip) $("#fTrip").value = b.dataset.trip;
  if (b.dataset.who) $$("[name=who]").forEach((r) => { r.checked = r.value === b.dataset.who; });
}));

// ---------- formulario → WhatsApp o email (la portada no tiene) ----------
const form = $("#tripForm");
const nameError = () => (lang === "en" ? "Write your name so we know who to reply to." : "Escribe tu nombre para saber a quién responder.");
function buildMessage() {
  const name = form.elements.name.value.trim();
  if (!name) {
    $("#eName").textContent = nameError();
    $("#fName").setAttribute("aria-invalid", "true");
    $("#fName").focus();
    return null;
  }
  const v = (n) => form.elements[n].value.trim();
  const side = lang === "en" ? form.dataset.fromEn : form.dataset.from;
  const kind = $("[name=who]:checked")?.nextElementSibling.textContent.trim();
  const who = kind ? `${side}, ${kind.toLowerCase()}` : side;
  const trip = $("#fTrip").selectedOptions[0].textContent.trim();
  const L = lang === "en"
    ? { hi: `Hello Turismo EG, I'm ${name} (${who}).`, t: "Trip", p: "Travellers", d: "Dates", m: "Notes" }
    : { hi: `Hola Turismo EG, soy ${name} (${who}).`, t: "Viaje", p: "Viajeros", d: "Fechas", m: "Comentarios" };
  return [L.hi, `${L.t}: ${trip}`, `${L.p}: ${v("people") || "?"}`, v("dates") && `${L.d}: ${v("dates")}`, v("msg") && `${L.m}: ${v("msg")}`].filter(Boolean).join("\n");
}
// sin WhatsApp ni email puestos no se puede enviar: se dice claro en vez de abrir un chat sin destinatario
const noContact = () => (lang === "en"
  ? "We are still setting up our WhatsApp, so we can't receive requests yet. Please come back in a few days."
  : "Estamos activando nuestro WhatsApp y todavía no podemos recibir solicitudes. Vuelve en unos días.");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!CONFIG.whatsapp) {
    if (CONFIG.email) return $("#mailSend").click();
    $("#eSend").textContent = noContact();
    return;
  }
  const text = buildMessage();
  if (text) window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
$("#mailSend")?.addEventListener("click", () => {
  const text = buildMessage();
  if (text) location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Turismo EG")}&body=${encodeURIComponent(text)}`;
});
$("#fName")?.addEventListener("input", () => { $("#eName").textContent = ""; $("#fName").removeAttribute("aria-invalid"); });

applyLang(lang);
