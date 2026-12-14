// ===== Explorer profiles: log in from any device with an explorer name + secret code =====
// Progress is still saved on this device first (like before). When you're logged in,
// it's also copied to your online profile (api/profile.js) so another device can load it.
// No emails, no real names, no passwords.

const ACCOUNT_KEY = "animography.account";   // { code, name, syncedAt, dirty }
const BACKUP_KEY = "animography.save.backup"; // this device's old progress, kept just in case
const API = "/api/profile";
const SYNC_DELAY = 15000;                     // wait 15 s after a change, so many quick changes = 1 upload

// Must match NAME_ADJ / NAME_ANIMAL in api/profile.js
const NAME_ADJ = ["Brave", "Clever", "Happy", "Swift", "Curious", "Mighty", "Gentle", "Sneaky", "Sunny", "Lucky",
  "Wild", "Bold", "Quiet", "Speedy", "Sparkly", "Jolly", "Cosmic", "Fuzzy", "Daring", "Wise"];
const NAME_ANIMAL = ["Toucan", "Jaguar", "Sloth", "Frog", "Macaw", "Tapir", "Ocelot", "Turtle", "Dolphin", "Quetzal",
  "Iguana", "Coati", "Kinkajou", "Hummingbird", "Manatee", "Puma", "Gecko", "Armadillo", "Butterfly", "Whale"];

// A random id for this browser, so the server knows which accounts were made on the same device
// (used for the secret code card rules). It isn't linked to the person in any way.
const DEVICE_KEY = "animography.device";
function deviceId() {
  try {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!/^[a-f0-9]{24}$/.test(id || "")) {
      const b = new Uint8Array(12); crypto.getRandomValues(b);
      id = [...b].map(x => x.toString(16).padStart(2, "0")).join("");
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch (e) { return ""; }
}

const Account = {
  get() { try { return JSON.parse(localStorage.getItem(ACCOUNT_KEY)) || null; } catch (e) { return null; } },
  set(a) { try { a ? localStorage.setItem(ACCOUNT_KEY, JSON.stringify(a)) : localStorage.removeItem(ACCOUNT_KEY); } catch (e) { /* ignore */ } },
  loggedIn() { return !!(this.get() && this.get().code); },

  status: "idle",      // idle | syncing | synced | offline | conflict
  conflict: null,      // the other device's profile, when there's a clash
  timer: null,

  async call(body) {
    if (location.protocol === "file:") return { ok: false, status: 404, data: { error: "no-server" } }; // opened as a file: no server here
    let r;
    try {
      r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, device: deviceId() }) });
    } catch (e) { return { ok: false, status: 0, data: { error: "offline" } }; }
    let data = {};
    try { data = await r.json(); } catch (e) { data = { error: r.status === 404 ? "no-server" : "server" }; }
    // a 404 page from a site without the server part (e.g. opened from a file) isn't JSON
    if (r.status === 404 && !data.error) data.error = "no-server";
    return { ok: r.ok, status: r.status, data };
  },

  // ----- writing this device's progress (without marking it as a change to upload) -----
  replaceLocal(save) {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ ...DEFAULT_SAVE, ...(save || {}) })); } catch (e) { /* ignore */ }
  },
  backupLocal() {
    try { const cur = localStorage.getItem(SAVE_KEY); if (cur) localStorage.setItem(BACKUP_KEY, cur); } catch (e) { /* ignore */ }
  },
  localHasProgress() {
    const d = Store.load();
    return (d.totalEarned || 0) > 0 || Object.keys(d.cards || {}).length > 0 || (d.favorites || []).length > 0 || (d.binders || []).length > 0;
  },

  // ----- called by Store.save every time progress changes -----
  changed() {
    const a = this.get();
    if (!a) return;
    if (!a.dirty) this.set({ ...a, dirty: true });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.push(), SYNC_DELAY);
  },

  // Only one upload at a time (two at once would trip over each other and look like another device)
  pushing: null, pushAgain: false,
  async push(force) {
    if (this.pushing) { this.pushAgain = true; return this.pushing; }
    this.pushing = this.pushOnce(force);
    try { return await this.pushing; }
    finally {
      this.pushing = null;
      if (this.pushAgain) { this.pushAgain = false; if (this.get() && this.get().dirty) this.push(); }
    }
  },
  async pushOnce(force) {
    clearTimeout(this.timer);
    const a = this.get();
    if (!a || (!a.dirty && !force)) return;
    this.setStatus("syncing");
    const res = await this.call({ action: "save", code: a.code, save: Store.load(), baseUpdatedAt: a.syncedAt, force: !!force });
    if (res.ok) { this.set({ ...this.get(), syncedAt: res.data.updatedAt, dirty: false }); this.setStatus("synced"); this.ackInbox(); }
    else if (res.status === 409) { this.conflict = res.data; this.setStatus("conflict"); }
    else if (res.status === 404 && res.data.error === "no-profile") { this.setStatus("lost"); }
    else this.setStatus("offline");
    return res;
  },

  // ----- cards from trades ("inbox") -----
  // The server keeps them until this device has added them AND saved them online, so a card can't get lost.
  pendingAck: [],
  applyInbox(items) {
    if (!items || !items.length) return;
    const d = Store.load();
    const done = new Set(d.inboxDone || []);
    const fresh = items.filter(it => !done.has(it.id));
    for (const it of fresh) {
      for (const [id, n] of Object.entries(it.cards || {})) d.cards[id] = (d.cards[id] || 0) + n;
      const pts = Math.floor(Number(it.points) || 0);       // points from a gift by the site's creator
      if (pts > 0 && pts <= 100000) d.points = (d.points || 0) + pts;
      done.add(it.id);
      if (it.note) tradeNoticeToast(it.note);
    }
    this.pendingAck = [...new Set([...this.pendingAck, ...items.map(it => it.id)])];
    if (fresh.length) {
      d.inboxDone = [...done].slice(-200);
      Store.save(d);              // marks the progress as changed…
      updateCounters();
      this.push();                // …and saves it online right away (then the server can forget the inbox)
    } else if (!this.get().dirty) this.ackInbox();
  },
  async ackInbox() {
    const a = this.get();
    if (!a || !this.pendingAck.length) return;
    const ids = this.pendingAck;
    const res = await this.call({ action: "inbox-ack", code: a.code, ids });
    if (res.ok) this.pendingAck = this.pendingAck.filter(id => !ids.includes(id));
  },
  // The extra things the server sends back: exclusive cards you own, and cards from trades
  extras(data) {
    if (typeof Exclusive !== "undefined" && data.ex) Exclusive.setFromServer(data.ex, data.exDefs || []);
    if (this.status !== "conflict") this.applyInbox(data.inbox);
  },

  // Trading needs this device to be up to date first (so the server knows which cards you really have)
  async tradeCall(body) {
    const a = this.get();
    if (!a) return { ok: false, status: 401, data: { error: "login" } };
    await this.flush();
    if (this.status === "conflict") return { ok: false, status: 409, data: { error: "conflict" } };
    if (this.get().dirty) return { ok: false, status: 0, data: { error: "offline" } };
    let res = await this.call({ ...body, code: a.code, baseUpdatedAt: this.get().syncedAt });
    if (res.status === 409 && res.data.error === "changed-elsewhere") {   // another device saved first: catch up, try once more
      await this.pull();
      if (this.status === "conflict" || this.get().dirty) return res;
      res = await this.call({ ...body, code: a.code, baseUpdatedAt: this.get().syncedAt });
    }
    if (res.ok && res.data.save) {
      this.replaceLocal(res.data.save);
      this.set({ ...this.get(), syncedAt: res.data.updatedAt, dirty: false });
      this.extras(res.data);
      if (typeof Binders !== "undefined") Binders.prune();   // a card you traded away leaves your binders
      updateCounters();
    } else if (res.ok) this.extras(res.data);
    return res;
  },

  // ----- when the page opens, or you come back to the tab: get changes from other devices -----
  async pull() {
    if (this.pushing) await this.pushing;     // finish uploading first
    const a = this.get();
    if (!a) return;
    const res = await this.call({ action: "load", code: a.code });
    if (!res.ok) {
      const lost = res.status === 404 && res.data.error === "no-profile";
      if (lost && a.admin) { this.set({ ...this.get(), admin: false }); if (typeof Exclusive !== "undefined") Exclusive.ownerChanged(); }
      this.setStatus(lost ? "lost" : "offline");
      return;
    }
    if (!!res.data.admin !== !!a.admin) {               // the site owner gets the card maker
      this.set({ ...this.get(), admin: !!res.data.admin });
      if (typeof Exclusive !== "undefined") Exclusive.ownerChanged();
    }
    if (res.data.updatedAt === a.syncedAt) {          // nothing new online
      if (a.dirty) this.push(); else this.setStatus("synced");
      this.extras(res.data);
      return;
    }
    if (!a.dirty) {                                    // new progress from another device, and nothing new here: take it
      this.replaceLocal(res.data.save);
      this.set({ ...this.get(), name: res.data.name, syncedAt: res.data.updatedAt, dirty: false });
      this.setStatus("synced");
      this.extras(res.data);
      refreshAfterSync();
    } else {                                           // both changed: ask which one to keep
      this.conflict = res.data;
      this.setStatus("conflict");
      if (typeof Exclusive !== "undefined" && res.data.ex) Exclusive.setFromServer(res.data.ex, res.data.exDefs || []);
    }
  },

  // keep: "here" (this device wins) or "there" (the other device wins)
  async resolve(keep) {
    const other = this.conflict;
    if (!other) return;
    this.conflict = null;
    if (keep === "there") {
      this.backupLocal();
      this.replaceLocal(other.save);
      this.set({ ...this.get(), syncedAt: other.updatedAt, dirty: false });
      this.setStatus("synced");
      refreshAfterSync();
    } else {
      try { localStorage.setItem(BACKUP_KEY, JSON.stringify(other.save || {})); } catch (e) { /* ignore */ }
      this.set({ ...this.get(), syncedAt: other.updatedAt, dirty: true });
      await this.push(true);
    }
    this.pull();   // now it's safe to add any cards from trades
  },

  async create(name) {
    const res = await this.call({ action: "create", name, save: Store.load() });
    if (!res.ok) return res;
    this.set({ code: res.data.code, name: res.data.name, syncedAt: res.data.updatedAt, dirty: false, fresh: true });
    this.setStatus("synced");
    return res;
  },

  // Step 1: check the code. Step 2 (applyLogin): use that profile on this device.
  async check(code) { return this.call({ action: "load", code }); },
  applyLogin(code, data) {
    this.backupLocal();
    this.replaceLocal(data.save);
    this.set({ code: cleanCode(code), name: data.name, syncedAt: data.updatedAt, dirty: false, admin: !!data.admin });
    profileView.typed = ""; profileView.error = "";
    this.extras(data);
    if (typeof Exclusive !== "undefined") Exclusive.ownerChanged();
    this.setStatus("synced");
    refreshAfterSync();
  },

  // Wait until everything on this device is saved online (or it's clear it can't be right now)
  async flush() {
    for (let i = 0; i < 4 && this.get() && (this.pushing || this.get().dirty); i++) {
      if (this.pushing) await this.pushing;
      if (this.get() && this.get().dirty) { const r = await this.push(); if (r && !r.ok) break; }
    }
  },

  async logout() {
    await this.flush();
    if (this.get() && this.get().dirty) return false;   // couldn't upload: don't erase anything
    this.set(null);
    if (typeof Exclusive !== "undefined") Exclusive.clear();     // exclusive cards leave with their owner
    this.replaceLocal({ mascot: { introDone: !!(Store.load().mascot || {}).introDone } });   // the next explorer starts fresh (only "already met Lento" stays) // a fresh start for the next explorer (Lento doesn't re-introduce himself)
    this.setStatus("idle");
    refreshAfterSync();
    return true;
  },

  // Delete the profile online, then start fresh on this device
  async deleteProfile() {
    const a = this.get();
    if (!a) return { ok: false, data: {} };
    const res = await this.call({ action: "delete", code: a.code });
    if (!res.ok && !(res.status === 404 && res.data.error === "no-profile")) return res;
    clearTimeout(this.timer);
    this.set(null);
    if (typeof Exclusive !== "undefined") Exclusive.clear();
    this.replaceLocal({ mascot: { introDone: !!(Store.load().mascot || {}).introDone } });   // the next explorer starts fresh (only "already met Lento" stays)
    try { localStorage.removeItem(BACKUP_KEY); } catch (e) { /* ignore */ }
    this.setStatus("idle");
    refreshAfterSync();
    return { ok: true, data: {} };
  },

  setStatus(s) {
    this.status = s;
    updateProfilePill();
    if (location.hash === "#/profile") renderProfile();
  }
};

function cleanCode(code) {
  return String(code || "").toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function randomExplorerName() {
  const r = a => a[Math.floor(Math.random() * a.length)];
  return r(NAME_ADJ) + r(NAME_ANIMAL) + (Math.floor(Math.random() * 90) + 10);
}

// Every save also tells Account that something changed
(function hookStore() {
  const original = Store.save.bind(Store);
  Store.save = function (data) { original(data); Account.changed(); };
})();

function refreshAfterSync() {
  updateCounters();
  showScreen();
}

// Upload right away when the page is being closed or hidden, and check for news when you come back
document.addEventListener("visibilitychange", () => {
  if (!Account.loggedIn()) return;
  if (document.visibilityState === "hidden") Account.push();
  else Account.pull();
});

// ----- the 👤 link on the front page -----
function updateProfilePill() {
  const a = Account.get();
  document.querySelectorAll(".profile-link-text").forEach(n => { n.textContent = a ? a.name : t("profileLogin"); });
  document.querySelectorAll(".profile-link").forEach(n => n.classList.toggle("conflict", Account.status === "conflict"));
}

// ===== The profile page (#/profile) =====
let profileView = { name: null, typed: "", error: "", busy: false, showCode: false, confirmLogout: false, confirmLogin: null };

function errorText(data, status) {
  const e = (data && data.error) || "";
  if (e === "no-profile") return t("profErrNoProfile");
  if (e === "slow-down") return t("profErrSlow");
  if (e === "offline" || status === 0) return t("profErrOffline");
  if (e === "no-server" || e === "not-set-up") return t("profErrNoServer");
  if (e === "too-big") return t("profErrTooBig");
  return t("profErrServer");
}

function renderProfile() {
  const box = document.getElementById("screen-profile");
  const a = Account.get();
  const v = profileView;
  const parts = [el("a", { href: "#/", class: "back" }, t("back")), el("h2", { class: "screen-title" }, "👤 " + t("profileTitle"))];

  if (a) {
    // ----- logged in -----
    if (a.fresh) {
      parts.push(el("div", { class: "prof-card prof-newcode" },
        el("h3", {}, "🎉 " + fill(t("profWelcome"), { name: a.name })),
        el("p", {}, t("profWriteDown")),
        el("p", { class: "prof-code", "aria-label": t("profYourCode") }, a.code),
        el("div", { class: "prof-row" },
          copyButton(a.code),
          button("✅ " + t("profWroteIt"), () => { Account.set({ ...Account.get(), fresh: false }); renderProfile(); }, "big-btn small"))));
      box.replaceChildren(...parts);
      return;
    }
    const statusMsg = {
      syncing: "⏳ " + t("profSyncing"), synced: "✅ " + t("profSynced"), offline: "📴 " + t("profOffline"),
      conflict: "⚠️ " + t("profConflictShort"), lost: "❓ " + t("profLost"), idle: "✅ " + t("profSynced")
    }[Account.status] || "";
    parts.push(el("div", { class: "prof-card" },
      el("p", { class: "prof-hello" }, "🧭 ", el("strong", {}, a.name)),
      el("p", { class: "prof-status", role: "status" }, statusMsg),
      el("p", {}, t("profCodeLabel"), " ",
        v.showCode ? el("strong", { class: "prof-code-inline" }, a.code) : el("span", {}, "••••-••••-••••-••"), " ",
        button(v.showCode ? t("profHide") : t("profShow"), () => { v.showCode = !v.showCode; renderProfile(); }, "action-btn"),
        v.showCode ? copyButton(a.code) : ""),
      el("p", { class: "note" }, t("profCodeNote"))));

    if (Account.status === "conflict" && Account.conflict) {
      const here = Store.load(), there = Account.conflict.save || {};
      const summary = d => fill(t("profSummary"), { cards: Object.values(d.cards || {}).filter(n => n > 0).length, points: d.points || 0, earned: d.totalEarned || 0 });
      parts.push(el("div", { class: "prof-card prof-conflict" },
        el("h3", {}, "⚠️ " + t("profConflictTitle")),
        el("p", {}, t("profConflictText")),
        el("div", { class: "prof-choices" },
          el("div", {}, el("strong", {}, "👉 " + t("profThisDevice")), el("p", {}, summary(here)),
            button(t("profKeepThis"), () => Account.resolve("here"), "big-btn small")),
          el("div", {}, el("strong", {}, "🌐 " + t("profOtherDevice")), el("p", {}, summary(there)),
            button(t("profKeepOther"), () => Account.resolve("there"), "big-btn small")))));
    }
    if (Account.status === "offline" || Account.status === "lost") {
      parts.push(el("p", {}, button("🔄 " + t("profTryAgain"), () => Account.pull(), "action-btn")));
    }

    if (v.confirmLogout) {
      parts.push(el("div", { class: "prof-card" },
        el("p", {}, t("profLogoutSure")),
        el("div", { class: "prof-row" },
          button(t("profLogoutYes"), async () => {
            v.busy = true; renderProfile();
            const ok = await Account.logout();
            v.busy = false; v.confirmLogout = false; v.showCode = false;
            v.error = ok ? "" : t("profLogoutFail");
            renderProfile();
          }, "big-btn small", v.busy),
          button(t("profCancel"), () => { v.confirmLogout = false; renderProfile(); }, "action-btn"))));
    } else {
      parts.push(el("p", {}, button("🚪 " + t("profLogout"), () => { v.confirmLogout = true; renderProfile(); }, "action-btn")));
    }
    // Delete my profile (two taps, so it can't happen by accident)
    const del = button("🗑️ " + t("profDelete"), async e => {
      const btn = e.currentTarget;
      if (!btn.dataset.sure) { btn.dataset.sure = "1"; btn.textContent = "⚠️ " + t("profDeleteSure"); btn.classList.add("danger"); return; }
      btn.disabled = true;
      const res = await Account.deleteProfile();
      if (res.ok) { v.deleted = true; v.confirmLogout = false; v.showCode = false; v.error = ""; renderProfile(); }
      else { btn.disabled = false; v.error = errorText(res.data, res.status); renderProfile(); }
    }, "action-btn prof-delete");
    parts.push(el("details", { class: "prof-danger" }, el("summary", {}, t("profDeleteTitle")),
      el("p", { class: "note" }, t("profDeleteText")), del));
    if (v.error) parts.push(el("p", { class: "prof-error", role: "alert" }, v.error));
    box.replaceChildren(...parts);
    return;
  }

  // ----- not logged in -----
  if (v.deleted) { parts.push(el("p", { class: "prof-card", role: "status" }, "✅ " + t("profDeleted"))); v.deleted = false; }
  parts.push(el("p", { class: "screen-intro" }, t("profIntro")));

  // create a profile
  if (!v.name) v.name = randomExplorerName();
  parts.push(el("div", { class: "prof-card" },
    el("h3", {}, "✨ " + t("profNewTitle")),
    el("p", {}, t("profNewText")),
    el("p", { class: "prof-name" }, "🧭 ", el("strong", {}, v.name), " ",
      button("🔄 " + t("profOtherName"), () => { v.name = randomExplorerName(); renderProfile(); }, "action-btn")),
    el("p", { class: "note" }, t("profNameNote")),
    button("✨ " + t("profCreate"), async () => {
      v.busy = true; v.error = ""; renderProfile();
      const res = await Account.create(v.name);
      v.busy = false;
      if (!res.ok) v.error = errorText(res.data, res.status);
      renderProfile();
    }, "big-btn small", v.busy)));

  // log in with a code
  const input = el("input", { type: "text", id: "prof-code-input", class: "prof-input", autocomplete: "off", autocapitalize: "characters", spellcheck: "false", placeholder: "TOUCAN-MANGO-RIVER-42" });
  const doLogin = async () => {
    // already checked, and the player said "log in anyway"
    if (v.confirmLogin) { const c = v.confirmLogin; v.confirmLogin = null; Account.applyLogin(c.code, c.data); return; }
    const code = cleanCode(input.value);
    if (code.split("-").length !== 4) { v.error = t("profErrFormat"); renderProfile(); return; }
    v.busy = true; v.error = ""; renderProfile();
    const res = await Account.check(code);
    v.busy = false;
    if (!res.ok) { v.error = errorText(res.data, res.status); v.typed = code; renderProfile(); return; }
    if (Account.localHasProgress()) { v.confirmLogin = { code, data: res.data }; v.typed = code; renderProfile(); return; }
    Account.applyLogin(code, res.data);
  };
  input.addEventListener("keydown", e => { if (e.key === "Enter") doLogin(); });
  if (v.typed) input.value = v.typed;
  input.addEventListener("input", () => { v.typed = input.value; if (v.confirmLogin) { v.confirmLogin = null; renderProfile(); document.getElementById("prof-code-input").focus(); } });
  parts.push(el("div", { class: "prof-card" },
    el("h3", {}, "🔑 " + t("profLoginTitle")),
    el("label", { for: "prof-code-input" }, t("profLoginText")),
    input,
    v.confirmLogin ? el("p", { class: "prof-warn" }, "⚠️ " + t("profReplaceWarn")) : "",
    button(v.confirmLogin ? t("profLoginAnyway") : "🔑 " + t("profLogin"), doLogin, "big-btn small", v.busy)));

  if (v.error) parts.push(el("p", { class: "prof-error", role: "alert" }, v.error));
  parts.push(el("p", { class: "note" }, "🔒 " + t("profPrivacy"), " ", el("a", { href: "#/grownups" }, t("guMore"))));
  box.replaceChildren(...parts);
}

function button(label, onClick, cls, disabled) {
  const b = el("button", { type: "button", class: cls || "" }, label);
  if (disabled) b.disabled = true;
  b.addEventListener("click", onClick);
  return b;
}
function copyButton(code) {
  return button("📋 " + t("profCopy"), async e => {
    const btn = e.currentTarget;
    try { await navigator.clipboard.writeText(code); btn.textContent = "✅ " + t("profCopied"); }
    catch (err) { btn.textContent = code; }
  }, "action-btn");
}

// Start (after the rest of the site has loaded): if logged in, check for progress from other devices
document.addEventListener("DOMContentLoaded", () => {
  updateProfilePill();
  if (Account.loggedIn()) Account.pull();
});
