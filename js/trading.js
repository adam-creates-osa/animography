// ===== Trading cards with other explorers =====
// Offers can be private (share the trade code) or posted on the public trading board.
// You can ask for a specific card, let the other player choose, or give it as a gift.
// The server (api/profile.js) does the actual swap, so nobody can trick it, and the card you offer
// waits safely with the offer until someone accepts it or you cancel.

let tradeView = { mode: "make", give: null, wantType: "card", want: null, isPublic: false, made: null,
                  typed: "", offer: null, board: null, mine: null, busy: false, error: "", done: null, backPick: null };

// A short message when something happens with a trade (also when it happened while you were away)
function tradeNoticeToast(n) {
  const name = k => k ? anyCardName(k) : "";
  if (n.type === "got") Toast.show("🤝", fill(t("trNoteGot"), { card: name(n.card), from: n.from }), "");
  else if (n.type === "accepted" && n.card) Toast.show("🤝", fill(t("trNoteAccepted"), { by: n.by, card: name(n.card), gave: name(n.gave) }), "");
  else if (n.type === "accepted") Toast.show("🎁", fill(t("trNoteGift"), { by: n.by, gave: name(n.gave) }), "");
  else if (n.type === "returned") Toast.show("↩️", fill(t("trNoteReturned"), { card: name(n.card) }), "");
  else if (n.type === "gift") {   // from the creator dashboard (js/admin.js)
    const parts = [];
    if (n.card) parts.push((n.copies > 1 ? n.copies + " × " : "") + name(n.card));
    if (n.points) parts.push(fill(t("giftPoints"), { n: n.points }));
    Toast.show("🎁", fill(t("giftGot"), { from: n.from, what: parts.join(" + ") }), n.message ? "“" + n.message + "”" : "");
  }
}

function tradeErrorText(res) {
  const e = res.data && res.data.error;
  const map = { "no-offer": "trErrNoOffer", "own-offer": "trErrOwn", "no-card": "trErrNoCard", "too-many-offers": "trErrTooMany",
                "code-card": "trErrCodeCard", "code-card-back": "trErrCodeCardBack",
                conflict: "trErrConflict", "changed-elsewhere": "trErrConflict", login: "trLoginFirst" };
  return map[e] ? t(map[e]) : errorText(res.data, res.status);
}

// What the offer asks for, in words
function wantText(want) {
  if (want.type === "gift") return "🎁 " + t("trWantGiftShort");
  if (want.type === "any") return "🎲 " + t("trWantAnyShort");
  return anyCardEmoji(want.id) + " " + anyCardName(want.id);
}
function smallCard(key) {
  const node = renderAnyCard(key);
  return el("div", { class: "trade-card" }, node || el("div", { class: "trade-card-missing" }, anyCardEmoji(key)));
}

// ----- Card picker (a list you can search) -----
// mode "own": cards you own (to give).  mode "all": any of the 300 animals (to ask for).
function openCardPicker(mode, onPick) {
  const dlg = document.getElementById("trade-picker");
  const L = currentLang;
  const close = el("button", { type: "button", class: "popup-close", "aria-label": t("close") }, "✕");
  close.addEventListener("click", () => dlg.close());
  const search = el("input", { type: "search", class: "ex-input", placeholder: t("trSearch"), "aria-label": t("trSearch") });
  const listBox = el("div", { class: "picker-list" });
  const save = Store.load();
  let items;
  if (mode === "own") {
    const ex = Exclusive.list().filter(c => Exclusive.count(c.id) > 0).map(c => "ex:" + c.id);
    const normal = window.ANIMALS.filter(a => (save.cards[a.id] || 0) > 0).map(a => a.id);
    items = [...ex, ...normal];
  } else {
    items = window.ANIMALS.slice().sort((x, y) => x.name[L].localeCompare(y.name[L], L)).map(a => a.id);
  }
  const draw = () => {
    const q = plain(search.value || "");
    const shown = items.filter(k => !q || plain(anyCardName(k)).includes(q));
    listBox.replaceChildren(...shown.slice(0, 300).map(k => {
      const n = ownedCount(k);
      const rarity = isExKey(k) ? (Exclusive.def(k.slice(3)) || {}).rarity : rarityOf(window.ANIMALS.find(a => a.id === k));
      const b = el("button", { type: "button", class: "picker-item" + (isExKey(k) ? " picker-ex" : "") },
        el("span", { class: "picker-emoji", "aria-hidden": "true" }, anyCardEmoji(k)),
        el("span", { class: "picker-name" }, anyCardName(k)),
        rarity ? el("span", { class: "picker-rarity" }, t("rarityIcon")[rarity]) : "",
        el("span", { class: "picker-count" }, mode === "own" ? "×" + n : n ? fill(t("trYouHave"), { n }) : ""));
      b.addEventListener("click", () => { dlg.close(); onPick(k); });
      return b;
    }));
    if (!shown.length) listBox.append(el("p", { class: "note" }, t("trNothingFound")));
  };
  search.addEventListener("input", draw);
  dlg.replaceChildren(close, el("h3", { class: "ex-title" }, mode === "own" ? t("trPickGive") : t("trPickWant")), search, listBox);
  draw();
  if (!dlg.open) dlg.showModal();
  search.focus();
}

// ----- The "Trade with other explorers" part of the Trade tab -----
function renderPlayerTrading() {
  const v = tradeView;
  const wrap = el("section", { class: "player-trade", "aria-labelledby": "pt-title" },
    el("h3", { class: "collection-title", id: "pt-title" }, "🧭 " + t("trPlayersTitle")));
  if (!Account.loggedIn()) {
    wrap.append(el("div", { class: "prof-card" }, el("p", {}, t("trLoginFirst")),
      el("a", { href: "#/profile", class: "big-btn small" }, "👤 " + t("profileLogin"))));
    return wrap;
  }
  const modes = [["make", "➕ " + t("trMake")], ["code", "🔑 " + t("trEnterCode")], ["board", "📋 " + t("trBoard")], ["mine", "📦 " + t("trMine")]];
  const nav = el("div", { class: "chips trade-modes", role: "group", "aria-label": t("trPlayersTitle") },
    ...modes.map(([m, label]) => {
      const b = el("button", { type: "button", class: "chip", "aria-pressed": String(v.mode === m) }, label);
      b.addEventListener("click", () => {
        v.mode = m; v.error = ""; v.done = null; v.offer = null;
        if (m === "make") v.made = null;
        if (m === "board") v.board = null;
        if (m === "mine") v.mine = null;
        renderTrade();
      });
      return b;
    }));
  wrap.append(nav);
  const body = el("div", { class: "prof-card trade-panel" });
  if (v.mode === "make") drawMakeOffer(body);
  else if (v.mode === "code") drawEnterCode(body);
  else if (v.mode === "board") drawBoard(body);
  else drawMine(body);
  if (v.error) body.append(el("p", { class: "prof-error", role: "alert" }, v.error));
  wrap.append(body);
  return wrap;
}

// Make an offer
function drawMakeOffer(body) {
  const v = tradeView;
  if (v.made) {   // just made one: show the code
    body.append(
      el("h4", {}, "✅ " + t("trMadeTitle")),
      el("p", {}, v.made.public ? t("trMadePublic") : t("trMadePrivate")),
      el("p", { class: "prof-code trade-code" }, "TRADE-" + v.made.code),
      el("div", { class: "prof-row" }, copyButton("TRADE-" + v.made.code),
        button("➕ " + t("trMakeAnother"), () => { v.made = null; v.give = null; v.want = null; renderTrade(); }, "action-btn")),
      el("p", { class: "note" }, t("trWaits")));
    return;
  }
  // 1. what you give
  if (v.give && ownedCount(v.give) <= 0) v.give = null;
  const giveBtn = button(v.give ? "🔄 " + t("trChange") : "🃏 " + t("trChooseCard"), () => openCardPicker("own", k => { v.give = k; renderTrade(); }), v.give ? "action-btn" : "big-btn small");
  body.append(el("h4", {}, "1. " + t("trYouGive")),
    v.give ? el("div", { class: "trade-pick-row" }, smallCard(v.give),
      el("div", {}, el("strong", {}, anyCardName(v.give)), el("p", { class: "note" }, fill(t("trYouHave"), { n: ownedCount(v.give) })), giveBtn))
      : giveBtn);

  // 2. what you want
  const types = [["card", t("trWantCard")], ["any", t("trWantAny")], ["gift", t("trWantGift")]];
  const radios = el("div", { class: "ex-rarities", role: "radiogroup", "aria-label": t("trYouWant") },
    ...types.map(([tp, label]) => {
      const b = el("button", { type: "button", role: "radio", class: "ex-rarity", "aria-checked": String(v.wantType === tp) }, label);
      b.addEventListener("click", () => { v.wantType = tp; renderTrade(); });
      return b;
    }));
  body.append(el("h4", {}, "2. " + t("trYouWant")), radios);
  if (v.wantType === "card") {
    const wantBtn = button(v.want ? "🔄 " + t("trChange") : "🔍 " + t("trChooseWanted"), () => openCardPicker("all", k => { v.want = k; renderTrade(); }), "action-btn");
    body.append(v.want ? el("div", { class: "trade-pick-row" }, smallCard(v.want), el("div", {}, el("strong", {}, anyCardName(v.want)), wantBtn)) : wantBtn);
  } else body.append(el("p", { class: "note" }, v.wantType === "any" ? t("trWantAnyNote") : t("trWantGiftNote")));

  // 3. who can see it
  const vis = el("div", { class: "ex-rarities", role: "radiogroup", "aria-label": t("trWhoSees") },
    ...[[false, "🔒 " + t("trPrivate")], [true, "📋 " + t("trPublic")]].map(([pub, label]) => {
      const b = el("button", { type: "button", role: "radio", class: "ex-rarity", "aria-checked": String(v.isPublic === pub) }, label);
      b.addEventListener("click", () => { v.isPublic = pub; renderTrade(); });
      return b;
    }));
  body.append(el("h4", {}, "3. " + t("trWhoSees")), vis, el("p", { class: "note" }, v.isPublic ? t("trPublicNote") : t("trPrivateNote")));

  const ready = v.give && (v.wantType !== "card" || v.want);
  const go = button(v.busy ? "⏳ " + t("exSaving") : "🤝 " + t("trMakeBtn"), async () => {
    v.busy = true; v.error = ""; renderTrade();
    const want = v.wantType === "card" ? { type: "card", id: v.want } : { type: v.wantType };
    const res = await Account.tradeCall({ action: "trade-create", give: v.give, want, public: v.isPublic });
    v.busy = false;
    if (res.ok) { v.made = { code: res.data.tradeCode, public: v.isPublic }; v.give = null; v.want = null; }
    else v.error = tradeErrorText(res);
    renderTrade();
  }, "big-btn small trade-go", v.busy || !ready);
  body.append(go);
}

// Type a trade code
function drawEnterCode(body) {
  const v = tradeView;
  if (v.done) { drawDone(body); return; }
  const input = el("input", { type: "text", id: "trade-code-input", class: "prof-input", placeholder: "TRADE-7K4M9P", autocomplete: "off", autocapitalize: "characters", spellcheck: "false", value: v.typed });
  const look = async () => {
    v.typed = input.value; v.error = ""; v.busy = true; renderTrade();
    const res = await Account.tradeCall({ action: "trade-view", tradeCode: input.value });
    v.busy = false;
    if (res.ok) { Exclusive.learn(res.data.offer.exDefs); v.offer = res.data.offer; v.backPick = null; }
    else { v.offer = null; v.error = tradeErrorText(res); }
    renderTrade();
  };
  input.addEventListener("keydown", e => { if (e.key === "Enter") look(); });
  input.addEventListener("input", () => { v.typed = input.value; });
  body.append(el("label", { for: "trade-code-input" }, t("trTypeCode")), input, button("🔍 " + t("trLook"), look, "big-btn small", v.busy));
  if (v.offer) body.append(drawOffer(v.offer));
}

// One offer, with the Accept button
function drawOffer(o) {
  const v = tradeView;
  const box = el("div", { class: "offer-view" },
    el("p", {}, el("strong", {}, "🧭 " + o.fromName), " " + t("trGives")),
    el("div", { class: "offer-sides" },
      el("div", { class: "offer-side" }, smallCard(o.give), el("strong", {}, anyCardName(o.give))),
      el("div", { class: "offer-arrow", "aria-hidden": "true" }, "⇄"),
      el("div", { class: "offer-side" },
        o.want.type === "card" ? smallCard(o.want.id) : el("div", { class: "trade-card trade-card-missing" }, o.want.type === "gift" ? "🎁" : "🎲"),
        el("strong", {}, wantText(o.want)))));
  if (o.fromCode) box.append(el("p", { class: "note" }, "🔑 " + t("trFromCode")));
  if (o.mine) { box.append(el("p", { class: "note" }, t("trErrOwn"))); return box; }

  let back = null, canAccept = true, hint = "";
  if (o.want.type === "card") {
    back = o.want.id;
    if (ownedCount(back) <= 0) { canAccept = false; hint = fill(t("trNeedCard"), { card: anyCardName(back) }); }
    else hint = fill(t("trYouWillGive"), { card: anyCardName(back) });
  } else if (o.want.type === "any") {
    back = v.backPick;
    const pickBtn = button(back ? "🔄 " + t("trChange") : "🃏 " + t("trChooseBack"), () => openCardPicker("own", k => { v.backPick = k; renderTrade(); }), "action-btn");
    box.append(el("h4", {}, t("trChooseBackTitle")), back ? el("div", { class: "trade-pick-row" }, smallCard(back), el("div", {}, el("strong", {}, anyCardName(back)), pickBtn)) : pickBtn);
    if (!back) canAccept = false;
  } else hint = t("trGiftForYou");
  if (hint) box.append(el("p", { class: "note" }, hint));
  box.append(button(v.busy ? "⏳ " + t("exSaving") : "✅ " + (o.want.type === "gift" ? t("trAcceptGift") : t("trAccept")), async () => {
    v.busy = true; v.error = ""; renderTrade();
    const res = await Account.tradeCall({ action: "trade-accept", tradeCode: o.code, giveBack: back });
    v.busy = false;
    if (res.ok) { v.done = { got: res.data.got, gave: res.data.gave, from: res.data.from }; v.offer = null; v.typed = ""; v.board = null; if (v.mode === "board") v.mode = "code"; }
    else { v.error = tradeErrorText(res); if (res.data.error === "no-offer") { v.offer = null; v.board = null; } }
    renderTrade();
    document.querySelector(".trade-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, "big-btn small trade-go", v.busy || !canAccept));
  return box;
}

function drawDone(body) {
  const v = tradeView, d = v.done;
  body.append(el("h4", {}, "🎉 " + t("trDoneTitle")),
    el("div", { class: "reveal-card" }, renderAnyCard(d.got) || ""),
    el("p", {}, fill(t("trDoneGot"), { card: anyCardName(d.got), from: d.from })),
    d.gave ? el("p", { class: "note" }, fill(t("trDoneGave"), { card: anyCardName(d.gave) })) : "",
    button("👍 " + t("trDoneOk"), () => { v.done = null; renderTrade(); }, "big-btn small"));
}

// The public trading board
function drawBoard(body) {
  const v = tradeView;
  if (v.done) { drawDone(body); return; }
  if (v.offer) {
    body.append(button("← " + t("trBackToBoard"), () => { v.offer = null; renderTrade(); }, "action-btn"), drawOffer(v.offer));
    return;
  }
  const refresh = button("🔄 " + t("trRefresh"), () => { v.board = null; renderTrade(); }, "action-btn");
  body.append(el("div", { class: "prof-row" }, el("p", { class: "note" }, t("trBoardNote")), refresh));
  if (v.board === null) {
    body.append(el("p", { class: "note" }, "⏳ " + t("trLoading")));
    Account.tradeCall({ action: "trade-board" }).then(res => {
      v.board = res.ok ? res.data.offers : [];
      if (res.ok) res.data.offers.forEach(o => Exclusive.learn(o.exDefs));
      else v.error = tradeErrorText(res);
      if (location.hash === "#/trade") renderTrade();
    });
    return;
  }
  if (!v.board.length) { body.append(el("p", {}, t("trBoardEmpty"))); return; }
  const grid = el("div", { class: "board-grid" });
  v.board.forEach(o => {
    const tile = el("button", { type: "button", class: "board-tile" + (o.mine ? " board-mine" : "") },
      smallCard(o.give),
      el("strong", {}, anyCardName(o.give)),
      el("span", { class: "board-want" }, t("trFor") + " " + wantText(o.want)),
      el("span", { class: "board-from" }, "🧭 " + o.fromName + (o.mine ? " · " + t("trYours") : "")));
    tile.addEventListener("click", () => { v.offer = o; v.backPick = null; v.error = ""; renderTrade(); });
    grid.append(tile);
  });
  body.append(grid);
}

// Your open offers
function drawMine(body) {
  const v = tradeView;
  if (v.mine === null) {
    body.append(el("p", { class: "note" }, "⏳ " + t("trLoading")));
    Account.tradeCall({ action: "trade-mine" }).then(res => {
      v.mine = res.ok ? res.data.offers : [];
      if (res.ok) res.data.offers.forEach(o => Exclusive.learn(o.exDefs));
      else v.error = tradeErrorText(res);
      if (location.hash === "#/trade") renderTrade();
    });
    return;
  }
  if (!v.mine.length) { body.append(el("p", {}, t("trMineEmpty"))); return; }
  body.append(el("p", { class: "note" }, t("trMineNote")));
  v.mine.forEach(o => {
    const cancel = button("✕ " + t("trCancel"), async e => {
      const btn = e.currentTarget;
      if (!btn.dataset.sure) { btn.dataset.sure = "1"; btn.textContent = "⚠️ " + t("trCancelSure"); return; }
      btn.disabled = true;
      const res = await Account.tradeCall({ action: "trade-cancel", tradeCode: o.code });
      if (res.ok || res.data.error === "no-offer") { v.mine = null; renderTrade(); }
      else { btn.disabled = false; v.error = tradeErrorText(res); renderTrade(); }
    }, "action-btn");
    body.append(el("div", { class: "mine-row" },
      smallCard(o.give),
      el("div", { class: "mine-info" },
        el("strong", {}, anyCardName(o.give)),
        el("span", {}, t("trFor") + " " + wantText(o.want)),
        el("span", { class: "note" }, (o.public ? "📋 " + t("trPublic") : "🔒 " + t("trPrivate")) + " · "),
        el("span", { class: "prof-code-inline" }, "TRADE-" + o.code),
        el("div", { class: "prof-row" }, copyButton("TRADE-" + o.code), cancel))));
  });
}
