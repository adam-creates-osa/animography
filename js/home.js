// ===== Front page: Lento's greeting, Animal of the Day, picture buttons =====
// Settings and Lento's words: data/home.js

// ----- Animal of the Day -----
// Every day shows a different animal (with a photo), the same for everyone on that day.
// The animals go in a mixed-up order that only repeats after all of them have had their day.
function dayNumber(date = new Date()) {
  // days since 1 Jan 2025, using the visitor's own calendar day
  return Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(2025, 0, 1)) / 86400000);
}
function seededShuffle(list, seed) {
  const a = [...list];
  let s = seed >>> 0;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function animalOfTheDay(date) {
  const pool = window.ANIMALS.filter(a => a.photo).map(a => a.id).sort();
  if (!pool.length) return window.ANIMALS[0];
  const day = dayNumber(date);
  const round = Math.floor(day / pool.length);          // after a full round, mix the order again
  const order = seededShuffle(pool, 20250101 + round);
  return window.ANIMALS.find(a => a.id === order[((day % pool.length) + pool.length) % pool.length]);
}

function renderAnimalOfDay() {
  const a = animalOfTheDay();
  const L = currentLang;
  const fact = (a.funFact && a.funFact[L]) || (a.summary && a.summary[L]) || "";
  const art = photoOrEmoji(a, { width: 500, allowPhoto: true, cls: `aotd-art art-${a.group}` });
  return el("a", { href: `#/animal/${a.id}`, class: "aotd", "aria-label": `${t("aotdTitle")}: ${a.name[L]}` },
    art,
    el("div", { class: "aotd-body" },
      el("span", { class: "aotd-label" }, "📅 " + t("aotdTitle")),
      el("strong", { class: "aotd-name" }, `${a.emoji} ${a.name[L]}`),
      el("div", { class: "aotd-status" }, statusBadge(a.status)),
      fact ? el("p", { class: "aotd-fact" }, fact) : "",
      el("span", { class: "aotd-go" }, t("aotdGo")),
      a.photo ? el("span", { class: "aotd-credit" }, "📷 " + photoCredit(a.photo)) : ""));
}

// ----- Lento's greeting -----
let homeGreetingIndex = null;
function greetingChoices() {
  const H = window.HOME, L = currentLang;
  const d = Store.load();
  const nums = {
    cards: Object.values(d.cards || {}).filter(n => n > 0).length,
    points: d.points || 0,
    badges: Object.keys(d.badges || {}).length
  };
  const back = (H.welcomeBack[L] || []).filter(g => nums[g.needs] > 0).map(g => ({ ...g, text: fill(g.text, nums) }));
  return [...back, ...(H.greetings[L] || H.greetings.en)];
}
// Closing the greeting (✕) hides it until tomorrow
const GREET_HIDE_KEY = "animography.greetHidden";
function todayKey() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
function greetingHidden() { try { return localStorage.getItem(GREET_HIDE_KEY) === todayKey(); } catch (e) { return false; } }
function hideGreeting() {
  try { localStorage.setItem(GREET_HIDE_KEY, todayKey()); } catch (e) { /* ignore */ }
  document.getElementById("home-greeting").replaceChildren();
  const title = document.querySelector("#screen-home .title");
  if (title) { title.setAttribute("tabindex", "-1"); title.focus(); } // keep keyboard users in a sensible place
}

function renderGreeting() {
  const list = greetingChoices();
  if (homeGreetingIndex === null) {
    // returning players see a "welcome back" line first (if they have one), otherwise a random greeting
    homeGreetingIndex = list.length > (window.HOME.greetings[currentLang] || []).length ? 0 : Math.floor(Math.random() * list.length);
  }
  const g = list[homeGreetingIndex % list.length];
  const another = el("button", { type: "button", class: "greet-next", "aria-label": t("greetNext") }, "🔄");
  another.addEventListener("click", () => {
    homeGreetingIndex = (homeGreetingIndex + 1) % list.length;
    document.querySelector(".greet").replaceWith(renderGreeting());
    document.querySelector(".greet .greet-next").focus();
  });
  const close = el("button", { type: "button", class: "greet-close", "aria-label": t("greetClose"), title: t("greetClose") }, "✕");
  close.addEventListener("click", hideGreeting);
  return el("div", { class: "greet" + (g.link ? "" : " no-link"), role: "status" },
    close,
    el("p", {}, el("strong", {}, "Lento: "), g.text),
    el("div", { class: "greet-actions" },
      g.link ? el("a", { href: g.link, class: "greet-link" }, g.label + " →") : "",
      another));
}

// ----- Picture buttons -----
function renderHomeButtons() {
  return window.HOME.buttons.map(b => {
    const a = window.ANIMALS.find(x => x.id === b.photo);
    const img = a && a.photo ? el("img", { src: photoUrl(a.photo, 500), alt: "", loading: "lazy", draggable: "false" }) : "";
    if (img) img.addEventListener("error", () => img.remove());
    return el("a", { href: b.href, class: "pic-btn" + (b.hope ? " pic-hope" : "") },
      img,
      el("span", { class: "pic-icon", "aria-hidden": "true" }, b.icon),
      el("span", { class: "pic-text" }, el("strong", {}, t(b.text)), el("span", { class: "pic-desc" }, t(b.desc))));
  });
}
// Photo credits for the button pictures (needed for the photo licenses)
function renderHomeCredits() {
  const parts = window.HOME.buttons.map(b => window.ANIMALS.find(x => x.id === b.photo)).filter(a => a && a.photo)
    .map(a => `${a.name[currentLang]}: ${photoCredit(a.photo)}`);
  return parts.length ? el("p", { class: "home-credits" }, "📷 " + parts.join(" · ")) : "";
}

function renderHome() {
  if (typeof updateProfilePill === "function") updateProfilePill();
  document.getElementById("home-greeting").replaceChildren(greetingHidden() ? "" : renderGreeting());
  document.getElementById("home-aotd").replaceChildren(renderAnimalOfDay());
  document.getElementById("home-buttons").replaceChildren(...renderHomeButtons());
  const credits = document.getElementById("home-credits");
  credits.replaceChildren(renderHomeCredits());
}
