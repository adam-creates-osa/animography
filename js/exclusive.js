// ===== Exclusive cards =====
// Every player has an "Exclusive cards" pocket in My Cards.
// Only the site owner (recognised by the server from their secret code, see api/profile.js)
// sees the "Make exclusive cards" button, and the cards they make go into their own pocket.

const EX_CACHE_KEY = "animography.exclusive";   // a copy on this device, so the pocket works offline
const EX_PHOTO_MAX = 720;                       // uploaded photos are shrunk to this many pixels (longest side)

const Exclusive = {
  isOwner() { const a = Account.get(); return !!(a && a.admin); },
  list() {
    if (!this.isOwner()) return [];
    try { return JSON.parse(localStorage.getItem(EX_CACHE_KEY)) || []; } catch (e) { return []; }
  },
  keep(cards) { try { localStorage.setItem(EX_CACHE_KEY, JSON.stringify(cards)); } catch (e) { /* too big for this device: still saved online */ } },
  clear() { try { localStorage.removeItem(EX_CACHE_KEY); } catch (e) { /* ignore */ } },

  async refresh() {
    if (!this.isOwner()) return;
    const res = await Account.call({ action: "ex-list", code: Account.get().code });
    if (res.ok) { this.keep(res.data.cards); if (location.hash === "#/exclusive") renderExclusive(); }
  },
  async save(card) {
    const res = await Account.call({ action: "ex-save", code: Account.get().code, card });
    if (res.ok) {
      const list = this.list().filter(c => c.id !== res.data.card.id);
      list.push(res.data.card);
      this.keep(list);
    }
    return res;
  },
  async remove(id) {
    const res = await Account.call({ action: "ex-delete", code: Account.get().code, id });
    if (res.ok || res.status === 404) this.keep(this.list().filter(c => c.id !== id));
    return res;
  },
  // called when logging in/out or when the server says who the owner is
  ownerChanged() {
    if (this.isOwner()) this.refresh(); else this.clear();
    const r = location.hash.replace(/^#\/?/, "");
    if (["cards", "binders", "trade", "sets", "exclusive"].includes(r)) showScreen();
  }
};

function exAnimal(card) { return window.ANIMALS.find(a => a.id === card.animalId); }
function exPhotoSrc(card) { return card.photo.type === "upload" ? card.photo.data : card.photo.url; }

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
  box.replaceChildren(
    el("a", { href: "#/", class: "back" }, t("back")),
    el("h2", { class: "screen-title" }, "🃏 " + t("myCards")),
    cardTabs("exclusive"),
    el("h3", { class: "collection-title" }, "✨ " + t("exPocket") + (cards.length ? ` (${cards.length})` : "")));
  if (!cards.length) {
    box.append(el("div", { class: "ex-empty" },
      el("p", { class: "ex-empty-icon", "aria-hidden": "true" }, "✨🃏✨"),
      el("p", {}, Exclusive.isOwner() ? t("exEmptyOwner") : t("exEmpty"))));
    return;
  }
  const grid = el("div", { class: "collection" });
  cards.forEach(c => {
    const slot = el("button", { type: "button", class: "slot owned" }, renderExclusiveCard(c));
    slot.addEventListener("click", () => openExPopup(c));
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
  const parts = [close, el("div", { class: "popup-card" }, renderExclusiveCard(card))];
  if (a) {
    const link = el("a", { href: `#/animal/${a.id}`, class: "big-btn small popup-link" }, fill(t("meetAnimal"), { name: a.name[currentLang] }));
    link.addEventListener("click", () => dlg.close());
    parts.push(link);
  }
  if (Exclusive.isOwner()) {
    const edit = el("button", { type: "button", class: "action-btn ex-pop-btn" }, "✏️ " + t("exEdit"));
    edit.addEventListener("click", () => { dlg.close(); openExMaker(card); });
    const del = el("button", { type: "button", class: "action-btn ex-pop-btn" }, "🗑️ " + t("exDelete"));
    del.addEventListener("click", async () => {
      if (!del.dataset.sure) { del.dataset.sure = "1"; del.textContent = "⚠️ " + t("exDeleteSure"); return; }
      del.disabled = true;
      const res = await Exclusive.remove(card.id);
      if (res.ok || res.status === 404) { dlg.close(); renderExclusive(); }
      else { del.disabled = false; del.textContent = errorText(res.data, res.status); }
    });
    parts.push(el("div", { class: "prof-row ex-pop-row" }, edit, del));
  }
  dlg.replaceChildren(...parts);
  if (!dlg.open) dlg.showModal();
  close.focus();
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
        photoType: existing.photo.type, data: existing.photo.data || "", url: existing.photo.url || "", credit: existing.photo.credit || "", number: existing.number }
    : { animalId: "", rarity: "secretRare", title: "", note: "", photoType: "upload", data: "", url: "", credit: "" };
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

  const preview = el("div", { class: "ex-preview" });
  const status = el("p", { class: "ex-status", role: "status" });
  const errBox = el("p", { class: "prof-error", role: "alert", hidden: "" });
  const saveBtn = el("button", { type: "button", class: "big-btn small ex-save" }, existing ? "💾 " + t("exSaveChanges") : "✨ " + t("exCreate"));

  function cardFromDraft() {
    const photo = draft.photoType === "upload" ? { type: "upload", data: draft.data } : { type: "link", url: draft.url };
    photo.credit = draft.credit.trim();
    return { id: draft.id, number: draft.number || Math.max(0, ...Exclusive.list().map(c => c.number || 0)) + 1, animalId: draft.animalId, rarity: draft.rarity,
      title: draft.title.trim(), note: draft.note.trim(), photo };
  }
  // What's missing? (returns a message, or "" when the card is ready)
  function problem() {
    const a = window.ANIMALS.find(x => x.id === draft.animalId);
    if (!a) return t("exNeedAnimal");
    const src = draft.photoType === "upload" ? draft.data : draft.url;
    if (!src) return t("exNeedPhoto");
    if (draft.photoType === "link" && !/^https:\/\/\S+$/.test(draft.url)) return t("exNeedHttps");
    if (samePhotoAsNormal(a, src)) return t("exSamePhoto");
    return "";
  }
  function update() {
    const p = problem();
    const shown = error || "";
    errBox.textContent = shown; errBox.hidden = !shown;
    status.textContent = status.textContent.startsWith("⏳") ? status.textContent : (p && draft.animalId ? "👉 " + p : "");
    saveBtn.disabled = busy || !!p;
    preview.replaceChildren(draft.animalId && (draft.data || draft.url)
      ? renderExclusiveCard(cardFromDraft())
      : el("div", { class: "ex-preview-empty" }, "✨", el("span", {}, t("exPreviewHint"))));
  }
  saveBtn.addEventListener("click", async () => {
    if (problem()) return;
    busy = true; error = ""; saveBtn.textContent = "⏳ " + t("exSaving"); update();
    const res = await Exclusive.save(cardFromDraft());
    busy = false;
    if (res.ok) {
      dlg.close();
      Toast.show("✨", t("exAdded"), "");
      if (location.hash === "#/exclusive") renderExclusive(); else location.hash = "#/exclusive";
      return;
    }
    saveBtn.textContent = existing ? "💾 " + t("exSaveChanges") : "✨ " + t("exCreate");
    error = res.data.error === "not-owner" ? t("exNotOwner") : res.data.error === "too-many" ? t("exTooMany")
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
        el("label", { for: "ex-note", class: "ex-small" }, t("exNoteLabel")), note),
      el("div", { class: "ex-side" }, preview, status, errBox, saveBtn)));
  setType(draft.photoType);
  if (!dlg.open) dlg.showModal();
  select.focus();
}
