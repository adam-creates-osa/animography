// ===== Exclusive cards =====
// Every player has an "Exclusive cards" pocket in My Cards.
// Only the site owner (recognised by the server from their secret code, see api/profile.js)
// sees the "Make exclusive cards" button, and the cards they make go into their own pocket.

const EX_CACHE_KEY = "animography.exclusive";   // exclusive card details this device knows (works offline)
const EX_COUNT_KEY = "animography.excounts";    // how many copies of each exclusive card you own
const EX_PHOTO_MAX = 720;                       // uploaded photos are shrunk to this many pixels (longest side)

const Exclusive = {
  seen: {},   // details of exclusive cards seen in trades (not owned), only while the page is open
  isOwner() { const a = Account.get(); return !!(a && a.admin); },
  defs() { try { return JSON.parse(localStorage.getItem(EX_CACHE_KEY)) || []; } catch (e) { return []; } },
  counts() { try { return JSON.parse(localStorage.getItem(EX_COUNT_KEY)) || {}; } catch (e) { return {}; } },
  count(id) { return Account.loggedIn() ? (this.counts()[id] || 0) : 0; },
  def(id) { return this.defs().find(c => c.id === id) || this.seen[id] || null; },
  learn(defs) { (defs || []).forEach(d => { this.seen[d.id] = d; }); },
  // What goes in the pocket: cards you own (and, for the owner, every card they made, even with 0 copies)
  list() {
    if (!Account.loggedIn()) return [];
    const counts = this.counts();
    return this.defs().filter(c => counts[c.id] > 0 || (this.isOwner() && !c.retired));
  },
  setFromServer(ex, defs) {
    try {
      localStorage.setItem(EX_COUNT_KEY, JSON.stringify(ex || {}));
      // keep what the server sent, plus details we already had for cards we still own
      const keep = this.defs().filter(d => (ex || {})[d.id] > 0 && !(defs || []).some(n => n.id === d.id));
      localStorage.setItem(EX_CACHE_KEY, JSON.stringify([...(defs || []), ...keep]));
    } catch (e) { /* too big for this device: still saved online */ }
    this.learn(defs);
    updateCounters();
  },
  clear() { try { localStorage.removeItem(EX_CACHE_KEY); localStorage.removeItem(EX_COUNT_KEY); } catch (e) { /* ignore */ } },

  async refresh() {
    if (!this.isOwner()) return;
    const res = await Account.call({ action: "ex-list", code: Account.get().code });
    if (res.ok) {
      const others = this.defs().filter(d => !res.data.cards.some(c => c.id === d.id));
      this.setFromServer(res.data.ex, [...res.data.cards, ...others]);
      if (location.hash === "#/exclusive") renderExclusive();
    }
  },
  async save(card, copies) {
    const res = await Account.call({ action: "ex-save", code: Account.get().code, card, copies });
    if (res.ok) this.setFromServer(res.data.ex, [...this.defs().filter(c => c.id !== res.data.card.id), res.data.card]);
    return res;
  },
  async setCopies(id, copies) {
    const res = await Account.call({ action: "ex-copies", code: Account.get().code, id, copies });
    if (res.ok) this.setFromServer(res.data.ex, this.defs());
    return res;
  },
  async remove(id) {
    const res = await Account.call({ action: "ex-delete", code: Account.get().code, id });
    if (res.ok) this.setFromServer(res.data.ex, this.defs().filter(c => c.id !== id || (res.data.ex || {})[id] > 0));
    return res;
  },
  // called when logging in/out or when the server says who the owner is
  ownerChanged() {
    if (this.isOwner()) this.refresh();
    if (typeof renderOwnerPlayers === "function") renderOwnerPlayers();
    if (location.hash === "#/admin" && typeof renderAdmin === "function") { AdminView.players = null; renderAdmin(); }
    const r = location.hash.replace(/^#\/?/, "");
    if (["cards", "binders", "trade", "sets", "exclusive"].includes(r)) showScreen();
  }
};

// ----- Any card, normal ("jaguar") or exclusive ("ex:<id>"), used by binders and trading -----
function isExKey(key) { return String(key).startsWith("ex:"); }
function ownedCount(key) { return isExKey(key) ? Exclusive.count(key.slice(3)) : (Store.load().cards[key] || 0); }
function renderAnyCard(key) {
  if (isExKey(key)) { const d = Exclusive.def(key.slice(3)); return d ? renderExclusiveCard(d) : null; }
  const a = window.ANIMALS.find(x => x.id === key); return a ? renderCard(a) : null;
}
function anyCardName(key) {
  if (isExKey(key)) {
    const d = Exclusive.def(key.slice(3)); if (!d) return t("exWord");
    const a = exAnimal(d);
    return (d.title || (a ? a.name[currentLang] : "")) + " (" + t("exWord") + ")";
  }
  const a = window.ANIMALS.find(x => x.id === key); return a ? a.name[currentLang] : key;
}
function anyCardGroup(key) {
  if (isExKey(key)) { const d = Exclusive.def(key.slice(3)); const a = d && exAnimal(d); return a ? a.group : ""; }
  const a = window.ANIMALS.find(x => x.id === key); return a ? a.group : "";
}
function anyCardEmoji(key) {
  if (isExKey(key)) { const d = Exclusive.def(key.slice(3)); const a = d && exAnimal(d); return "✨" + (a ? a.emoji : ""); }
  const a = window.ANIMALS.find(x => x.id === key); return a ? a.emoji : "🃏";
}

function exAnimal(card) { return window.ANIMALS.find(a => a.id === card.animalId); }
// Uploaded photos have their own address (api/exphoto.js), so they load only when the card is on screen.
// A photo that was just picked (not saved yet) shows straight from this device.
function exPhotoSrc(card) {
  const p = card.photo;
  if (p.type !== "upload") return p.url;
  return p.data || (p.pid ? "/api/exphoto?id=" + p.pid : "");
}

// ----- The exclusive card itself (like a normal card, plus a sparkly frame and an EXCLUSIVE ribbon) -----
function renderExclusiveCard(card) {
  const a = exAnimal(card);
  const L = currentLang;
  const name = card.title || (a ? a.name[L] : card.animalId);
  const el_ = el("div", { class: `card card-${card.rarity} card-exclusive`, role: "img",
    "aria-label": `${name}, ${t("exWord")}, ${t("rarity")[card.rarity]}` });
  const art = el("div", { class: `card-art art-${a ? a.group : "mammal"}` }, el("span", { class: "art-emoji", "aria-hidden": "true" }, a ? a.emoji : "✨"));
  const img = el("img", { src: exPhotoSrc(card), alt: name, draggable: "false", loading: "lazy" });
  img.addEventListener("load", () => art.classList.add("has-photo"));
  img.addEventListener("error", () => img.remove());
  art.append(img, el("span", { class: "ex-ribbon" }, "✨ " + t("exWord")));
  if (card.photo.credit) art.append(el("span", { class: "card-credit" }, "📷 " + card.photo.credit));
  el_.append(
    el("div", { class: "card-top" },
      el("span", { class: "card-rarity" }, t("rarityIcon")[card.rarity] + " " + t("rarity")[card.rarity]),
      el("span", { class: "card-num" }, "EX-" + String(card.number || 0).padStart(3, "0"))),
    art,
    el("div", { class: "card-body" },
      el("strong", { class: "card-name" }, name),
      card.title && a ? el("em", { class: "card-sci" }, a.name[L]) : el("em", { class: "card-sci" }, a ? a.scientific : ""),
      card.note ? el("span", { class: "ex-note" }, card.note) : (a ? el("span", { class: `status status-${a.status}` }, t("status")[a.status]) : "")),
    el("div", { class: "card-foot" }, "© Animography · " + t("exWord")));
  el_.addEventListener("contextmenu", e => e.preventDefault());
  return el_;
}

// ----- The floating "Make exclusive cards" button (owner only), shown on the card screens -----
function exMakerButton() {
  if (!Exclusive.isOwner()) return "";
  const b = el("button", { type: "button", class: "ex-fab" }, el("span", { "aria-hidden": "true" }, "✨"), " ", t("exMake"));
  b.addEventListener("click", () => openExMaker());
  return b;
}

// ----- The pocket (#/exclusive) -----
function renderExclusive() {
  const box = document.getElementById("cards");
  const cards = Exclusive.list().slice().sort((x, y) => (x.number || 0) - (y.number || 0));
  const counts = Exclusive.counts();
  box.replaceChildren(
    el("a", { href: "#/", class: "back" }, t("back")),
    el("h2", { class: "screen-title" }, "🃏 " + t("myCards")),
    cardTabs("exclusive"),
    el("h3", { class: "collection-title" }, "✨ " + t("exPocket") + (cards.length ? ` (${cards.length})` : "")));
  if (!cards.length) {
    box.append(el("div", { class: "ex-empty" },
      el("p", { class: "ex-empty-icon", "aria-hidden": "true" }, "✨🃏✨"),
      el("p", {}, Exclusive.isOwner() ? t("exEmptyOwner") : Account.loggedIn() ? t("exEmpty") : t("exEmptyLogin")),
      Account.loggedIn() ? "" : el("a", { href: "#/profile", class: "big-btn small" }, "👤 " + t("profileLogin"))));
    return;
  }
  const grid = el("div", { class: "collection" });
  cards.forEach(c => {
    const n = counts[c.id] || 0;
    const slot = el("button", { type: "button", class: "slot owned" + (n ? "" : " ex-zero") }, renderExclusiveCard(c));
    slot.addEventListener("click", () => openExPopup(c));
    if (n !== 1) slot.append(el("span", { class: "dupes" }, "×" + n));
    grid.append(slot);
  });
  box.append(grid);
}

// Big view of one exclusive card
function openExPopup(card) {
  const dlg = document.getElementById("card-popup");
  dlg.classList.remove("chatting");
  const a = exAnimal(card);
  const close = el("button", { type: "button", class: "popup-close", "aria-label": t("close") }, "✕");
  close.addEventListener("click", () => dlg.close());
  const in3d = Exclusive.count(card.id) > 0 || Exclusive.isOwner();
  dlg.classList.toggle("has-3d", in3d);
  const parts = [close, in3d ? Card3D.viewer("ex:" + card.id) : el("div", { class: "popup-card" }, renderExclusiveCard(card))];   // js/card3d.js
  if (a) {
    const link = el("a", { href: `#/animal/${a.id}`, class: "big-btn small popup-link" }, fill(t("meetAnimal"), { name: a.name[currentLang] }));
    link.addEventListener("click", () => dlg.close());
    parts.push(link);
  }
  const n = Exclusive.count(card.id);
  if (n > 0) {
    parts.push(el("p", { class: "popup-copies" }, fill(t("copies"), { n })));
    const trade = el("a", { href: "#/trade", class: "big-btn small popup-link ex-trade-link" }, "🤝 " + t("tradeThisCard"));
    trade.addEventListener("click", () => { tradeView.mode = "make"; tradeView.give = "ex:" + card.id; dlg.close(); });
    parts.push(trade);
  }
  if (Exclusive.isOwner() && !card.retired) {
    // How many copies the owner has
    const copies = el("input", { type: "number", min: "0", max: "999", value: String(n), class: "ex-input ex-copies-input", id: "ex-copies-pop" });
    const setBtn = el("button", { type: "button", class: "action-btn" }, "💾 " + t("exCopiesSave"));
    const msg = el("span", { class: "ex-copies-msg", role: "status" });
    setBtn.addEventListener("click", async () => {
      const v = Math.max(0, Math.min(999, Math.floor(Number(copies.value) || 0)));
      setBtn.disabled = true;
      const res = await Exclusive.setCopies(card.id, v);
      setBtn.disabled = false;
      if (res.ok) { renderExclusive(); openExPopup(card); document.querySelector(".ex-copies-msg").textContent = "✅"; }
      else msg.textContent = errorText(res.data, res.status);
    });
    parts.push(el("div", { class: "ex-copies-row" }, el("label", { for: "ex-copies-pop" }, t("exCopiesLabel")), copies, setBtn, msg));
    // The card's id, to give it as a secret code prize (tools/code-maker.html → "An exclusive card")
    parts.push(el("div", { class: "ex-id-row" }, el("span", {}, "🔑 " + t("exIdLabel") + " "), el("code", { class: "ex-id" }, card.id), copyButton(card.id)));
    const edit = el("button", { type: "button", class: "action-btn ex-pop-btn" }, "✏️ " + t("exEdit"));
    edit.addEventListener("click", () => { dlg.close(); openExMaker(card); });
    const del = el("button", { type: "button", class: "action-btn ex-pop-btn" }, "🗑️ " + t("exDelete"));
    del.addEventListener("click", async () => {
      if (!del.dataset.sure) { del.dataset.sure = "1"; del.textContent = "⚠️ " + t("exDeleteSure"); return; }
      del.disabled = true;
      const res = await Exclusive.remove(card.id);
      if (res.ok || res.status === 404) { dlg.close(); renderExclusive(); if (res.ok && card.traded) Toast.show("✨", t("exRetired"), ""); }
      else { del.disabled = false; del.textContent = errorText(res.data, res.status); }
    });
    parts.push(el("div", { class: "prof-row ex-pop-row" }, edit, del));
  }
  dlg.replaceChildren(...parts);
  if (!dlg.open) dlg.showModal();
  (dlg.querySelector(".c3d-stage") || close).focus({ preventScroll: true });
}

// ===== The card maker =====
// Shrink a photo from the device so it saves fast (returns a "data:image/jpeg;base64,…" text)
function shrinkPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, EX_PHOTO_MAX / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);   // see-through PNGs get a white background
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      let q = 0.85, data = c.toDataURL("image/jpeg", q);
      while (data.length > 240000 && q > 0.4) { q -= 0.1; data = c.toDataURL("image/jpeg", q); }
      resolve(data);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("not-image")); };
    img.src = url;
  });
}

// Is this the same photo the normal card already uses?
function samePhotoAsNormal(animal, src) {
  if (!animal || !animal.photo || !src || src.startsWith("data:")) return false;
  const norm = u => decodeURIComponent(String(u)).toLowerCase().replace(/^https?:\/\//, "").replace(/[?#].*$/, "").replace(/_/g, " ");
  const normal = [animal.photo.url, animal.photo.large, animal.photo.file && photoUrl(animal.photo, 500)].filter(Boolean).map(norm);
  const mine = norm(src);
  if (animal.photo.file && mine.includes(animal.photo.file.toLowerCase().replace(/_/g, " "))) return true;
  return normal.some(n => n === mine);
}

function openExMaker(existing) {
  const dlg = document.getElementById("ex-maker");
  const L = currentLang;
  const draft = existing
    ? { id: existing.id, animalId: existing.animalId, rarity: existing.rarity, title: existing.title, note: existing.note,
        photoType: existing.photo.type, data: "", pid: existing.photo.pid || "", url: existing.photo.url || "", credit: existing.photo.credit || "", number: existing.number }
    : { animalId: "", rarity: "secretRare", title: "", note: "", photoType: "upload", data: "", pid: "", url: "", credit: "" };
  let error = "", busy = false;

  const close = el("button", { type: "button", class: "popup-close", "aria-label": t("close") }, "✕");
  close.addEventListener("click", () => dlg.close());

  // Animal picker: a list sorted by name, in groups
  const select = el("select", { id: "ex-animal", class: "ex-input" }, el("option", { value: "" }, t("exPickAnimal")));
  const groups = [...new Set(window.ANIMALS.map(a => a.group))];
  groups.forEach(g => {
    const og = el("optgroup", { label: (t("groups") && t("groups")[g]) || g });
    window.ANIMALS.filter(a => a.group === g).sort((x, y) => x.name[L].localeCompare(y.name[L], L))
      .forEach(a => og.append(el("option", { value: a.id }, `${a.emoji} ${a.name[L]}`)));
    select.append(og);
  });
  select.value = draft.animalId;
  select.addEventListener("change", () => { draft.animalId = select.value; update(); });

  // Photo: upload or link
  const upTab = el("button", { type: "button", class: "ex-seg", "aria-pressed": "true" }, "📁 " + t("exUpload"));
  const linkTab = el("button", { type: "button", class: "ex-seg", "aria-pressed": "false" }, "🔗 " + t("exLink"));
  const file = el("input", { type: "file", id: "ex-file", accept: "image/*", class: "ex-input" });
  const url = el("input", { type: "url", id: "ex-url", class: "ex-input", placeholder: "https://…", value: draft.url });
  const upRow = el("div", { class: "ex-photo-row" }, el("label", { for: "ex-file" }, t("exUploadLabel")), file);
  const linkRow = el("div", { class: "ex-photo-row" }, el("label", { for: "ex-url" }, t("exLinkLabel")), url);
  const setType = type => {
    draft.photoType = type;
    upTab.setAttribute("aria-pressed", String(type === "upload")); linkTab.setAttribute("aria-pressed", String(type === "link"));
    upRow.hidden = type !== "upload"; linkRow.hidden = type !== "link";
    update();
  };
  upTab.addEventListener("click", () => setType("upload"));
  linkTab.addEventListener("click", () => setType("link"));
  file.addEventListener("change", async () => {
    if (!file.files[0]) return;
    error = ""; status.textContent = "⏳ " + t("exShrinking");
    try { draft.data = await shrinkPhoto(file.files[0]); status.textContent = ""; }
    catch (e) { draft.data = ""; error = t("exNotImage"); }
    update();
  });
  url.addEventListener("input", () => { draft.url = url.value.trim(); update(); });
  const credit = el("input", { type: "text", id: "ex-credit", class: "ex-input", maxlength: "80", placeholder: t("exCreditPh"), value: draft.credit });
  credit.addEventListener("input", () => { draft.credit = credit.value; update(); });

  // Rarity
  const rarityBox = el("div", { class: "ex-rarities", role: "radiogroup", "aria-label": t("rarityWord") });
  RARITIES.forEach(r => {
    const b = el("button", { type: "button", role: "radio", class: `ex-rarity ex-r-${r}`, "aria-checked": String(draft.rarity === r) },
      t("rarityIcon")[r] + " " + t("rarity")[r]);
    b.addEventListener("click", () => {
      draft.rarity = r;
      rarityBox.querySelectorAll(".ex-rarity").forEach(x => x.setAttribute("aria-checked", String(x === b)));
      update();
    });
    rarityBox.append(b);
  });

  // Optional extras
  const title = el("input", { type: "text", id: "ex-title", class: "ex-input", maxlength: "40", placeholder: t("exTitlePh"), value: draft.title });
  title.addEventListener("input", () => { draft.title = title.value; update(); });
  const note = el("input", { type: "text", id: "ex-note", class: "ex-input", maxlength: "140", placeholder: t("exNotePh"), value: draft.note });
  note.addEventListener("input", () => { draft.note = note.value; update(); });

  const copiesIn = el("input", { type: "number", id: "ex-copies", class: "ex-input ex-copies-input", min: "0", max: "999",
    value: String(existing ? Exclusive.count(existing.id) : 1) });

  const preview = el("div", { class: "ex-preview" });
  const status = el("p", { class: "ex-status", role: "status" });
  const errBox = el("p", { class: "prof-error", role: "alert", hidden: "" });
  const saveBtn = el("button", { type: "button", class: "big-btn small ex-save" }, existing ? "💾 " + t("exSaveChanges") : "✨ " + t("exCreate"));

  function cardFromDraft() {
    const photo = draft.photoType !== "upload" ? { type: "link", url: draft.url }
      : draft.data ? { type: "upload", data: draft.data } : { type: "upload", pid: draft.pid };   // a new photo, or keep the saved one
    photo.credit = draft.credit.trim();
    return { id: draft.id, number: draft.number || Math.max(0, ...Exclusive.defs().map(c => c.number || 0)) + 1, animalId: draft.animalId, rarity: draft.rarity,
      title: draft.title.trim(), note: draft.note.trim(), photo };
  }
  // What's missing? (returns a message, or "" when the card is ready)
  function problem() {
    const a = window.ANIMALS.find(x => x.id === draft.animalId);
    if (!a) return t("exNeedAnimal");
    const src = draft.photoType === "upload" ? (draft.data || draft.pid) : draft.url;
    if (!src) return t("exNeedPhoto");
    if (draft.photoType === "link" && !/^https:\/\/\S+$/.test(draft.url)) return t("exNeedHttps");
    // The normal card's photo is OK, but then the card needs its own special name (not just the animal's name)
    if (samePhotoAsNormal(a, src)) {
      const title = draft.title.trim().toLowerCase();
      if (!title || ["en", "es"].some(L => a.name[L].trim().toLowerCase() === title)) return t("exSamePhoto");
    }
    return "";
  }
  function update() {
    const p = problem();
    const shown = error || "";
    errBox.textContent = shown; errBox.hidden = !shown;
    status.textContent = status.textContent.startsWith("⏳") ? status.textContent : (p && draft.animalId ? "👉 " + p : "");
    saveBtn.disabled = busy || !!p;
    preview.replaceChildren(draft.animalId && (draft.photoType === "upload" ? (draft.data || draft.pid) : draft.url)
      ? renderExclusiveCard(cardFromDraft())
      : el("div", { class: "ex-preview-empty" }, "✨", el("span", {}, t("exPreviewHint"))));
  }
  saveBtn.addEventListener("click", async () => {
    if (problem()) return;
    busy = true; error = ""; saveBtn.textContent = "⏳ " + t("exSaving"); update();
    const res = await Exclusive.save(cardFromDraft(), Math.max(0, Math.min(999, Math.floor(Number(copiesIn.value) || 0))));
    busy = false;
    if (res.ok) {
      dlg.close();
      Toast.show("✨", t("exAdded"), "");
      if (location.hash === "#/exclusive") renderExclusive(); else location.hash = "#/exclusive";
      return;
    }
    saveBtn.textContent = existing ? "💾 " + t("exSaveChanges") : "✨ " + t("exCreate");
    error = res.data.error === "duplicate" ? fill(t("exDuplicate"), { n: "EX-" + String(res.data.number || 0).padStart(3, "0") })
      : res.data.error === "not-owner" ? t("exNotOwner") : res.data.error === "too-many" ? t("exTooMany")
      : res.data.error === "bad-card" ? t("exBadCard") : errorText(res.data, res.status);
    update();
  });

  dlg.replaceChildren(
    close,
    el("h2", { class: "ex-title" }, "✨ " + (existing ? t("exEditTitle") : t("exMakerTitle"))),
    el("p", { class: "note" }, t("exMakerIntro")),
    el("div", { class: "ex-layout" },
      el("div", { class: "ex-form" },
        el("label", { for: "ex-animal", class: "ex-label" }, "1. " + t("exStepAnimal")), select,
        el("span", { class: "ex-label" }, "2. " + t("exStepPhoto")),
        el("div", { class: "ex-segs" }, upTab, linkTab), upRow, linkRow,
        el("label", { for: "ex-credit", class: "ex-small" }, t("exCreditLabel")), credit,
        el("span", { class: "ex-label" }, "3. " + t("exStepRarity")), rarityBox,
        el("label", { for: "ex-title", class: "ex-label" }, "4. " + t("exStepTitle")), title,
        el("label", { for: "ex-note", class: "ex-small" }, t("exNoteLabel")), note,
        el("label", { for: "ex-copies", class: "ex-label" }, "5. " + t("exCopiesLabel")), copiesIn,
        el("p", { class: "ex-small note" }, t("exCopiesNote"))),
      el("div", { class: "ex-side" }, preview, status, errBox, saveBtn)));
  setType(draft.photoType);
  if (!dlg.open) dlg.showModal();
  select.focus();
}
