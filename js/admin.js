// ===== Creator dashboard (#/admin) =====
// Only the site's owner can use it. The page hides itself from everyone else, and the SERVER checks the
// owner's secret code for every action (api/profile.js: "players-list", "admin-give", "ex-…"), so nobody
// can use it just by opening #/admin.

const AdminView = { players: null, loading: false, error: "", gift: { to: "all", points: "", card: "", copies: 1, message: "" },
  sending: false, confirm: false, result: "" };

function renderAdmin() {
  const box = document.getElementById("screen-admin");
  const v = AdminView;
  const title = el("h2", { class: "screen-title" }, "🛠️ " + t("adTitle"));

  if (!Exclusive.isOwner()) {
    box.replaceChildren(title, el("div", { class: "prof-card" },
      el("p", {}, "🔒 " + t("adOnlyOwner")),
      el("a", { href: "#/profile", class: "action-btn" }, "🔑 " + t("adGoLogin"))));
    return;
  }
  if (!v.players && !v.loading && !v.error) adminLoadPlayers();

  box.replaceChildren(title,
    el("p", { class: "screen-intro" }, t("adIntro")),
    adminStats(),
    el("div", { class: "admin-grid" }, adminGiftCard(), el("div", { class: "admin-col" }, adminExCard(), adminCodesCard())),
    adminPlayersCard());
}

async function adminLoadPlayers() {
  const v = AdminView;
  v.loading = true; v.error = "";
  const res = await Account.call({ action: "players-list", code: Account.get().code });
  v.loading = false;
  if (res.ok) v.players = res.data.players || [];
  else v.error = t("ownerLoadFailed");
  if (location.hash === "#/admin") renderAdmin();
}

function adminDate(ms) {
  return ms > 1577836800000 ? new Date(ms).toLocaleDateString(currentLang === "es" ? "es-CR" : "en-US", { day: "numeric", month: "short", year: "numeric" }) : "–";
}

// ----- Numbers at the top -----
function adminStats() {
  const p = (AdminView.players || []).filter(x => !x.you);
  const week = Date.now() - 7 * 86400000;
  const stat = (n, label) => el("div", { class: "admin-stat" }, el("strong", {}, AdminView.players ? String(n) : "…"), el("span", {}, label));
  return el("div", { class: "admin-stats" },
    stat(p.length, t("adStatPlayers")),
    stat(p.filter(x => x.lastPlayed > week).length, t("adStatWeek")),
    stat(p.reduce((n, x) => n + x.cards, 0), t("adStatCards")),
    stat(Exclusive.defs().filter(c => !c.retired).length, t("adStatEx")));
}

// ----- Give a gift -----
function adminGiftCard() {
  const v = AdminView, g = v.gift, L = currentLang;
  const others = (v.players || []).filter(x => !x.you).slice().sort((a, b) => a.name.localeCompare(b.name));

  const who = el("select", { id: "ad-to", class: "prof-input" },
    el("option", { value: "all" }, "🌎 " + fill(t("adEveryone"), { n: v.players ? others.length : "…" })),
    ...others.map(p => el("option", { value: p.id }, p.name)));
  who.value = others.some(p => p.id === g.to) ? g.to : "all";
  who.addEventListener("change", () => { g.to = who.value; v.confirm = false; v.result = ""; renderAdmin(); });

  const pts = el("input", { id: "ad-points", class: "prof-input", type: "number", min: "0", max: "100000", step: "1", inputmode: "numeric", placeholder: "0" });
  pts.value = g.points;
  pts.addEventListener("input", () => { g.points = pts.value; if (v.confirm) { v.confirm = false; renderAdmin(); document.getElementById("ad-points").focus(); } });

  const animals = window.ANIMALS.slice().sort((a, b) => a.name[L].localeCompare(b.name[L], L));
  const exCards = Exclusive.defs().filter(c => !c.retired).sort((a, b) => (a.number || 0) - (b.number || 0));
  const card = el("select", { id: "ad-card", class: "prof-input" },
    el("option", { value: "" }, t("adNoCard")),
    exCards.length ? el("optgroup", { label: "✨ " + t("adExCards") }, ...exCards.map(c => el("option", { value: "ex:" + c.id }, "#" + c.number + " " + anyCardName("ex:" + c.id)))) : "",
    el("optgroup", { label: "🃏 " + t("adAnimalCards") }, ...animals.map(a => el("option", { value: a.id }, a.name[L]))));
  card.value = g.card;
  card.addEventListener("change", () => { g.card = card.value; v.confirm = false; v.result = ""; renderAdmin(); });

  const copies = el("input", { id: "ad-copies", class: "prof-input admin-copies", type: "number", min: "1", max: "20", step: "1", inputmode: "numeric" });
  copies.value = g.copies;
  copies.addEventListener("input", () => { g.copies = copies.value; });

  const msg = el("input", { id: "ad-message", class: "prof-input", type: "text", maxlength: "140", placeholder: t("adMessageHint") });
  msg.value = g.message;
  msg.addEventListener("input", () => { g.message = msg.value; });

  const points = Math.floor(Number(g.points) || 0), n = Math.floor(Number(g.copies) || 1);
  const target = g.to === "all" ? fill(t("adEveryone"), { n: others.length }) : (others.find(p => p.id === g.to) || {}).name;
  const what = [g.card ? (n > 1 ? n + " × " : "") + anyCardName(g.card) : "", points ? fill(t("giftPoints"), { n: points }) : ""].filter(Boolean).join(" + ");

  const send = async () => {
    if (!points && !g.card) { v.result = "⚠️ " + t("adErrEmpty"); renderAdmin(); return; }
    if (points < 0 || points > 100000 || (g.card && (n < 1 || n > 20))) { v.result = "⚠️ " + t("adErrNumbers"); renderAdmin(); return; }
    if (!v.confirm) { v.confirm = true; v.result = ""; renderAdmin(); return; }   // ask once more first
    v.sending = true; v.confirm = false; renderAdmin();
    const res = await Account.call({ action: "admin-give", code: Account.get().code, to: g.to, points, card: g.card, copies: n, message: g.message });
    v.sending = false;
    if (res.ok) {
      v.result = "✅ " + fill(t("adSent"), { what, n: res.data.sent });
      v.gift = { to: g.to, points: "", card: "", copies: 1, message: "" };
    } else v.result = "⚠️ " + (res.data && res.data.error === "no-player" ? t("adErrNoPlayer") : errorText(res.data, res.status));
    renderAdmin();
  };

  return el("section", { class: "prof-card admin-card" },
    el("h3", {}, "🎁 " + t("adGiftTitle")),
    el("p", { class: "note" }, t("adGiftNote")),
    el("label", { for: "ad-to" }, t("adWho")), who,
    el("label", { for: "ad-points" }, "⭐ " + t("adPoints")), pts,
    el("div", { class: "admin-row" },
      el("div", { class: "admin-grow" }, el("label", { for: "ad-card" }, "🃏 " + t("adCard")), card),
      g.card ? el("div", {}, el("label", { for: "ad-copies" }, t("adCopies")), copies) : ""),
    el("label", { for: "ad-message" }, "💬 " + t("adMessage")), msg,
    v.confirm ? el("p", { class: "prof-warn" }, "❓ " + fill(t("adConfirm"), { what, who: target })) : "",
    button(v.sending ? "⏳ " + t("adSending") : v.confirm ? "✅ " + t("adYesSend") : "🎁 " + t("adSend"), send, "big-btn small", v.sending),
    v.confirm ? button(t("adCancel"), () => { v.confirm = false; renderAdmin(); }, "action-btn") : "",
    v.result ? el("p", { class: "admin-result", role: "status" }, v.result) : "");
}

// ----- Exclusive cards -----
function adminExCard() {
  const cards = Exclusive.defs().filter(c => !c.retired);
  const make = el("button", { type: "button", class: "big-btn small" }, "✨ " + t("exMake"));
  make.addEventListener("click", () => openExMaker());
  return el("section", { class: "prof-card admin-card" },
    el("h3", {}, "✨ " + t("adExTitle")),
    el("p", {}, fill(t("adExCount"), { n: cards.length })),
    el("p", { class: "note" }, t("adExNote")),
    el("div", { class: "admin-actions" }, make, el("a", { href: "#/exclusive", class: "action-btn" }, "👜 " + t("adExSee"))));
}

// ----- Secret codes (they live in data/secret-codes.js) -----
function adminCodesCard() {
  const today = new Date().toISOString().slice(0, 10);
  const codes = window.SECRET_CODES || [];
  const prize = r => r.points ? fill(t("giftPoints"), { n: r.points }) : r.card ? anyCardName(r.card)
    : r.exclusive ? anyCardName("ex:" + r.exclusive) : r.randomCard ? t("adRandomCard") + " (" + r.randomCard + ")" : "?";
  return el("section", { class: "prof-card admin-card" },
    el("h3", {}, "🔑 " + t("adCodesTitle")),
    el("p", { class: "note" }, t("adCodesNote")),
    el("ul", { class: "admin-codes" }, ...codes.map(c => el("li", { class: c.expires && c.expires < today ? "expired" : "" },
      el("strong", {}, c.note || "—"), " · ", prize(c.reward || {}),
      c.expires ? el("span", { class: "note" }, " · " + (c.expires < today ? t("adExpired") : fill(t("adUntil"), { d: c.expires }))) : ""))),
    el("a", { href: "tools/code-maker.html", target: "_blank", rel: "noopener", class: "action-btn" }, "🛠️ " + t("adCodeMaker")));
}

// ----- All players -----
function adminPlayersCard() {
  const v = AdminView;
  const refresh = button("🔄 " + t("ownerRefresh"), () => { v.players = null; adminLoadPlayers(); renderAdmin(); }, "action-btn", v.loading);
  const head = el("div", { class: "prof-row" }, el("h3", {}, "👥 " + t("ownerPlayers")), refresh);
  if (v.error) return el("section", { class: "prof-card" }, head, el("p", { class: "prof-error" }, v.error));
  if (!v.players) return el("section", { class: "prof-card" }, head, el("p", { class: "note" }, "⏳ " + t("ownerLoading")));
  const giftBtn = p => {
    const b = el("button", { type: "button", class: "admin-mini", "aria-label": t("adGiftTo") + " " + p.name, title: t("adGiftTo") + " " + p.name }, "🎁");
    b.addEventListener("click", () => { v.gift.to = p.id; v.confirm = false; v.result = ""; renderAdmin(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    return b;
  };
  return el("section", { class: "prof-card" }, head,
    el("p", { class: "note" }, fill(t("ownerCount"), { n: v.players.length })),
    el("div", { class: "owner-table-wrap" }, el("table", { class: "owner-table" },
      el("thead", {}, el("tr", {}, ...["ownerName", "ownerJoined", "ownerLastPlayed", "ownerPoints", "ownerCards"].map(k => el("th", { scope: "col" }, t(k))), el("th", { scope: "col" }, "🎁"))),
      el("tbody", {}, ...v.players.map(p => el("tr", p.you ? { class: "you" } : {},
        el("td", {}, p.name, p.you ? " ⭐" : ""), el("td", {}, adminDate(p.created)), el("td", {}, adminDate(p.lastPlayed)),
        el("td", {}, String(p.points)), el("td", {}, String(p.cards)), el("td", {}, p.you ? "" : giftBtn(p))))))));
}
