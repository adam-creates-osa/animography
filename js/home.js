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
    let img = "";
    if (b.map) img = el("span", { class: "pic-map" }, miniRegionMap());          // js/geography.js
    else if (a && a.photo) {
      img = el("img", { src: photoUrl(a.photo, 500), alt: "", loading: "lazy", draggable: "false" });
      img.addEventListener("error", () => img.remove());
    }
    return el("a", { href: b.href, class: "pic-btn" + (b.hope ? " pic-hope" : "") },
      img,
      el("span", { class: "pic-icon", "aria-hidden": "true" }, b.icon),
      el("span", { class: "pic-text" }, el("strong", {}, t(b.text)), el("span", { class: "pic-desc" }, t(b.desc))));
  });
}
// Photo credits for the button pictures (needed for the photo licenses)
function renderHomeCredits() {
  const parts = window.HOME.buttons.map(b => {
    if (b.map) return t("homeMapCredit");
    const a = window.ANIMALS.find(x => x.id === b.photo);
    return a && a.photo ? `${a.name[currentLang]}: ${photoCredit(a.photo)}` : "";
  }).filter(Boolean);
  return parts.length ? el("p", { class: "home-credits" }, "📷 " + parts.join(" · ")) : "";
}

// ----- Continue your adventure (only for players who have started) -----
function renderAdventure() {
  const d = Store.load();
  const st = collectionStats(d);
  const exCount = typeof Exclusive !== "undefined" ? Exclusive.list().filter(c => Exclusive.count(c.id) > 0).length : 0;
  const started = st.owned > 0 || (d.totalEarned || 0) > 0 || st.favorites > 0 || st.hopeRead > 0 || exCount > 0;
  if (!started) return "";
  const groups = Object.keys(st.groupCount);
  const setsDone = groups.filter(g => st.groupDone[g]).length;
  const badges = Object.keys(d.badges || {}).length;
  const bar = (icon, label, have, total, href) => {
    const pct = total ? Math.round(have / total * 100) : 0;
    return el("a", { href, class: "adv-row" },
      el("span", { class: "adv-label" }, el("span", { "aria-hidden": "true" }, icon + " "), label),
      el("span", { class: "adv-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(have), "aria-label": `${label}: ${have} / ${total}` },
        el("span", { class: "adv-fill", style: `width:${Math.max(pct, have ? 3 : 0)}%` })),
      el("span", { class: "adv-num" }, `${have}/${total}`));
  };
  // Next goal: the set that's closest to finished
  let goal = null;
  const open = groups.filter(g => !st.groupDone[g] && st.groupCount[g].have > 0)
    .sort((a, b) => (st.groupCount[a].total - st.groupCount[a].have) - (st.groupCount[b].total - st.groupCount[b].have));
  if (open.length) {
    const g = open[0], left = st.groupCount[g].total - st.groupCount[g].have;
    goal = el("a", { href: "#/sets", class: "adv-goal" }, "🎯 " + fill(t(left === 1 ? "advGoal1" : "advGoal"), { n: left, group: String((left === 1 ? t("groups") : t("groupsPlural"))[g] || g).toLowerCase() }));
  } else if (st.owned === 0) goal = el("a", { href: "#/games", class: "adv-goal" }, "🎯 " + t("advGoalStart"));
  const a = typeof Account !== "undefined" ? Account.get() : null;
  return el("section", { class: "adventure", "aria-labelledby": "adv-title" },
    el("h2", { id: "adv-title" }, "🧭 " + (a ? fill(t("advTitleName"), { name: a.name }) : t("advTitle"))),
    bar("🃏", t("advCards"), st.owned, window.ANIMALS.length, "#/cards"),
    bar("🏅", t("advBadges"), Math.min(badges, window.BADGES.length), window.BADGES.length, "#/badges"),
    bar("🏆", t("advSets"), setsDone, groups.length, "#/sets"),
    bar("🌱", t("advHope"), st.hopeRead, (window.HOPE_STORIES || []).length, "#/hope"),
    el("div", { class: "adv-extra" },
      el("a", { href: "#/games" }, "⭐ " + fill(t("advPoints"), { n: d.points || 0 })),
      exCount ? el("a", { href: "#/exclusive" }, "✨ " + fill(t("advEx"), { n: exCount })) : ""),
    goal || "");
}

// ----- Did you know? (a fun fact from a random animal, not today's Animal of the Day) -----
let factAnimalId = null;
function renderDidYouKnow() {
  const today = animalOfTheDay();
  const pool = window.ANIMALS.filter(a => a.funFact && a.funFact[currentLang] && a.id !== today.id);
  if (!pool.length) return "";
  let a = pool.find(x => x.id === factAnimalId);
  if (!a) { a = pool[Math.floor(Math.random() * pool.length)]; factAnimalId = a.id; }
  const another = el("button", { type: "button", class: "greet-next", "aria-label": t("dykNext"), title: t("dykNext") }, "🔄");
  another.addEventListener("click", () => {
    let next; do { next = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && next.id === factAnimalId);
    factAnimalId = next.id;
    document.querySelector(".dyk").replaceWith(renderDidYouKnow());
    document.querySelector(".dyk .greet-next").focus();
  });
  return el("section", { class: "dyk", "aria-labelledby": "dyk-title", "aria-live": "polite" },
    photoOrEmoji(a, { width: 200, allowPhoto: true, cls: `dyk-art art-${a.group}` }),
    el("div", { class: "dyk-body" },
      el("h2", { id: "dyk-title" }, "💡 " + t("dykTitle")),
      el("strong", { class: "dyk-name" }, `${a.emoji} ${a.name[currentLang]}`),
      el("p", {}, a.funFact[currentLang]),
      el("div", { class: "dyk-actions" },
        el("a", { href: `#/animal/${a.id}`, class: "dyk-link" }, fill(t("meetAnimal"), { name: a.name[currentLang] })),
        another)));
}

// ===== All players: only for the site owner =====
// The list comes from the server, which only answers the owner's secret code (api/profile.js "players-list").
function renderOwnerPlayers() {
  const box = document.getElementById("home-owner");
  if (!box) return;
  const a = typeof Account !== "undefined" ? Account.get() : null;
  if (!a || !a.admin) { box.replaceChildren(); return; }
  const list = el("div", { class: "owner-players-list" });
  const details = el("details", { class: "owner-players" },
    el("summary", {}, "👥 ", t("ownerPlayers"), " ", el("span", { class: "owner-only" }, t("ownerOnly"))),
    list);
  const date = ms => ms > 1577836800000 ? new Date(ms).toLocaleDateString(currentLang === "es" ? "es-CR" : "en-US", { day: "numeric", month: "short", year: "numeric" }) : "–";
  async function load() {
    list.replaceChildren(el("p", { class: "owner-note" }, t("ownerLoading")));
    const res = await Account.call({ action: "players-list", code: Account.get().code });
    if (!res.ok) { list.replaceChildren(el("p", { class: "owner-note" }, t("ownerLoadFailed"))); return; }
    const players = res.data.players || [];
    const table = el("table", { class: "owner-table" },
      el("thead", {}, el("tr", {}, ...["ownerName", "ownerJoined", "ownerLastPlayed", "ownerPoints", "ownerCards"].map(k => el("th", { scope: "col" }, t(k))))),
      el("tbody", {}, ...players.map(p => el("tr", p.you ? { class: "you" } : {},
        el("td", {}, p.name, p.you ? " ⭐" : ""), el("td", {}, date(p.created)), el("td", {}, date(p.lastPlayed)),
        el("td", {}, String(p.points)), el("td", {}, String(p.cards))))));
    const refresh = el("button", { type: "button", class: "owner-refresh" }, "🔄 " + t("ownerRefresh"));
    refresh.addEventListener("click", load);
    list.replaceChildren(
      el("p", { class: "owner-note" }, fill(t("ownerCount"), { n: players.length })),
      el("div", { class: "owner-table-wrap" }, table), refresh);
  }
  details.addEventListener("toggle", () => { if (details.open) load(); });
  box.replaceChildren(details);
}

function renderHome() {
  if (typeof updateProfilePill === "function") updateProfilePill();
  document.getElementById("home-greeting").replaceChildren(greetingHidden() ? "" : renderGreeting());
  document.getElementById("home-aotd").replaceChildren(renderAnimalOfDay());
  document.getElementById("home-buttons").replaceChildren(...renderHomeButtons());
  document.getElementById("home-more").replaceChildren(...[renderAdventure(), renderDidYouKnow()].filter(Boolean));
  document.getElementById("home-more").classList.toggle("two", !!document.querySelector("#home-more .adventure"));
  const credits = document.getElementById("home-credits");
  credits.replaceChildren(renderHomeCredits());
  renderOwnerPlayers();
}
