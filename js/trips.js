// ===== 🎒 Trip planner =====
// #/trips         → pick a kind of place (beach, rainforest...) or a natural region
// #/trips/<id>    → animals you might spot, what to bring, how to stay safe, how to be kind to nature
//                   and a printable checklist
// Words and lists live in data/trips.js; region names and animals come from data/regions.js.

const LIKELY_STATUS = ["LC", "NT", "NE", "DD"];   // common enough to hope for
const RARE_STATUS = ["VU", "EN", "CR"];           // rare: you'd be lucky!
const TRIP_SHOW = 12;                             // animals shown before "Show all"
let tripShowAll = { likely: false, rare: false, id: "" };

function tripPlace(id) { return (window.TRIP_PLACES || []).find(p => p.id === id); }

// Everything a trip page needs, for a kind of place or for a region
function tripInfo(id) {
  const L = currentLang;
  const C = window.TRIP_COMMON;
  const place = tripPlace(id);
  if (place) {
    const animals = (window.PLACE_ANIMALS[id] || []).map(x => ANIMALS.find(a => a.id === x)).filter(Boolean);
    return { kind: "place", id, emoji: place.emoji, color: place.color, name: place.name[L], desc: place.desc[L], animals,
      bring: [...C.bring, ...place.bring], safety: [...C.safety, ...place.safety], nature: [...C.kind, ...place.kind],
      notes: [], links: place.regions.map(r => regionById(r)).filter(Boolean)
        .map(r => ({ href: `#/trips/${r.id}`, color: r.color, text: r.emoji + " " + r.name[L] })) };
  }
  const region = regionById(id);
  if (!region) return null;
  const extra = (window.TRIP_REGIONS || {})[id] || { places: [], notes: [] };
  const places = extra.places.map(tripPlace).filter(Boolean);
  return { kind: "region", id, emoji: region.emoji, color: region.color, name: region.name[L], desc: region.desc[L],
    animals: animalsIn(id),
    bring: [...C.bring, ...places.flatMap(p => p.bring)],
    safety: [...C.safety, ...places.flatMap(p => p.safety)],
    nature: [...C.kind, ...places.flatMap(p => p.kind)],
    notes: extra.notes.map(n => n[L] || n.en),
    links: places.map(p => ({ href: `#/trips/${p.id}`, color: p.color, text: p.emoji + " " + p.name[L] })) };
}

const uniq = list => [...new Set(list)];
const tipText = (dict, key) => { const x = window[dict][key]; return x ? (x[currentLang] || x.en) : key; };

function tripSplit(info) {
  const byName = (a, b) => a.name[currentLang].localeCompare(b.name[currentLang], currentLang);
  const alive = info.animals.filter(a => a.status !== "EX");
  return {
    likely: alive.filter(a => !RARE_STATUS.includes(a.status)).sort(byName),
    rare: alive.filter(a => RARE_STATUS.includes(a.status)).sort(byName),
  };
}

// ---------- the list of places ----------
function renderTrips() {
  const box = document.getElementById("trips");
  const L = currentLang;
  const tile = (href, emoji, name, color) => el("a", { href, class: "trip-tile", style: `--rc:${color}` },
    el("span", { class: "trip-tile-emoji", "aria-hidden": "true" }, emoji), el("strong", {}, name));
  box.replaceChildren(
    el("a", { href: "#/", class: "back" }, t("back")),
    el("h2", { class: "screen-title" }, "🎒 " + t("tripsTitle")),
    el("p", { class: "screen-intro" }, t("tripsIntro")),
    el("h3", { class: "trip-sub" }, t("tripsKinds")),
    el("div", { class: "trip-grid" }, ...(window.TRIP_PLACES || []).map(p => tile(`#/trips/${p.id}`, p.emoji, p.name[L], p.color))),
    el("h3", { class: "trip-sub" }, t("tripsRegions")),
    el("div", { class: "trip-grid" }, ...window.REGIONS.map(r => tile(`#/trips/${r.id}`, r.emoji, r.name[L], r.color))),
    el("p", { class: "note trip-disclaimer" }, "⚠️ " + t("tripsDisclaimer"))
  );
}

// ---------- one place ----------
function renderTrip(id) {
  const box = document.getElementById("trips");
  const back = el("a", { href: "#/trips", class: "back" }, t("tripsBack"));
  const info = tripInfo(id);
  if (!info) { box.replaceChildren(back, el("p", { class: "note" }, t("notFound"))); return; }
  if (tripShowAll.id !== id) tripShowAll = { likely: false, rare: false, id };
  const { likely, rare } = tripSplit(info);

  const animalGrid = (list, key) => {
    const show = tripShowAll[key] ? list : list.slice(0, TRIP_SHOW);
    const grid = el("div", { class: "results" }, ...show.map(animalButton));
    const more = list.length > TRIP_SHOW
      ? el("button", { type: "button", class: "big-btn small trip-more" },
          tripShowAll[key] ? t("tripsShowLess") : fill(t("tripsShowAll"), { n: list.length }))
      : "";
    if (more) more.addEventListener("click", () => { tripShowAll[key] = !tripShowAll[key]; renderTrip(id); });
    return [grid, more];
  };
  const checklist = (keys, dict, cls) => el("ul", { class: "trip-list " + cls },
    ...uniq(keys).map((k, i) => {
      const cid = `trip-${cls}-${i}`;
      return el("li", {}, el("input", { type: "checkbox", id: cid }), el("label", { for: cid }, tipText(dict, k)));
    }));
  const tipsList = (keys, dict, cls) => el("ul", { class: "trip-list " + cls }, ...uniq(keys).map(k => el("li", {}, tipText(dict, k))));
  const print = el("button", { type: "button", class: "big-btn small trip-print-btn" }, "🖨️ " + t("tripsPrint"));
  print.addEventListener("click", () => window.print());

  box.replaceChildren(
    back,
    el("div", { class: "region-hero trip-hero", style: `--rc:${info.color}` },
      el("span", { class: "region-hero-emoji", "aria-hidden": "true" }, info.emoji),
      el("h2", {}, info.name),
      el("p", {}, info.desc),
      info.links.length ? el("div", { class: "trip-links" },
        el("span", { class: "trip-links-label" }, info.kind === "place" ? t("tripsWhere") : t("tripsPlacesHere")),
        ...info.links.map(l => el("a", { href: l.href, class: "region-link", style: `--rc:${l.color}` }, l.text))) : ""),
    el("div", { class: "trip-actions" }, print),
    info.notes.length ? el("section", { class: "info-card trip-card trip-notes" },
      el("h3", {}, "📌 " + t("tripsNotes")), el("ul", { class: "trip-list" }, ...info.notes.map(n => el("li", {}, n)))) : "",
    el("section", { class: "info-card trip-card" },
      el("h3", {}, "🔭 " + t("tripsSpot")),
      likely.length ? el("h4", { class: "trip-h4" }, fill(t("tripsLikely"), { n: likely.length })) : "",
      ...animalGrid(likely, "likely"),
      rare.length ? el("h4", { class: "trip-h4" }, fill(t("tripsRare"), { n: rare.length })) : "",
      ...(rare.length ? animalGrid(rare, "rare") : [])),
    el("section", { class: "info-card trip-card" },
      el("h3", {}, "🎒 " + t("tripsBring")), checklist(info.bring, "TRIP_BRING", "bring")),
    el("section", { class: "info-card trip-card trip-safe" },
      el("h3", {}, "⚠️ " + t("tripsSafe")), tipsList(info.safety, "TRIP_SAFETY", "safe")),
    el("section", { class: "info-card trip-card trip-kind" },
      el("h3", {}, "💚 " + t("tripsKind")), tipsList(info.nature, "TRIP_KIND", "kind")),
    el("div", { class: "trip-actions" }, print.cloneNode(true)),
    el("p", { class: "note trip-disclaimer" }, "⚠️ " + t("tripsDisclaimer"))
  );
  box.querySelectorAll(".trip-print-btn").forEach(b => b.onclick = () => window.print());
  buildTripSheet(info);   // ready for the printer (also works with Ctrl+P / the browser's Print)
}

// ---------- printable checklist ----------
// Hidden on screen; when printing, only this sheet is printed (see "Trip planner" in css/styles.css).
function removeTripSheet() { const old = document.getElementById("trip-print"); if (old) old.remove(); }
window.addEventListener("hashchange", () => { if (!/^#\/trips\/./.test(location.hash)) removeTripSheet(); });

function buildTripSheet(info) {
  const L = currentLang;
  const { likely, rare } = tripSplit(info);
  const boxes = (keys, dict) => el("ul", { class: "pt-list" }, ...uniq(keys).map(k => el("li", {}, tipText(dict, k))));
  const names = list => el("ul", { class: "pt-animals" }, ...list.map(a => el("li", {}, a.emoji + " " + a.name[L])));
  removeTripSheet();
  const sheet = el("div", { id: "trip-print", "aria-hidden": "true" },
    el("div", { class: "pt-head" },
      el("h1", {}, info.emoji + " " + fill(t("tripsSheetTitle"), { place: info.name })),
      el("p", { class: "pt-site" }, "Animography · animography.vercel.app")),
    el("div", { class: "pt-fields" },
      el("span", {}, t("tripsSheetDate") + " ______________"),
      el("span", {}, t("tripsSheetWho") + " ________________________________")),
    info.notes.length ? el("div", { class: "pt-section" }, el("h2", {}, "📌 " + t("tripsNotes")),
      el("ul", { class: "pt-plain" }, ...info.notes.map(n => el("li", {}, n)))) : "",
    el("div", { class: "pt-section" }, el("h2", {}, "🎒 " + t("tripsBring")), boxes(info.bring, "TRIP_BRING")),
    el("div", { class: "pt-section" }, el("h2", {}, "⚠️ " + t("tripsSafe")), boxes(info.safety, "TRIP_SAFETY")),
    el("div", { class: "pt-section" }, el("h2", {}, "💚 " + t("tripsKind")), boxes(info.nature, "TRIP_KIND")),
    el("div", { class: "pt-section" }, el("h2", {}, "🔭 " + t("tripsSheetSpot")),
      likely.length ? el("h3", {}, fill(t("tripsLikely"), { n: likely.length })) : "", names(likely),
      rare.length ? el("h3", {}, fill(t("tripsRare"), { n: rare.length })) : "", rare.length ? names(rare) : ""),
    el("div", { class: "pt-section pt-notes" }, el("h2", {}, "✏️ " + t("tripsSheetNotes")), el("div", { class: "pt-lines" }, ...[1, 2, 3, 4, 5].map(() => el("span")))),
    el("p", { class: "pt-foot" }, "☎️ 911 · " + t("tripsDisclaimer")));
  document.body.append(sheet);
}
