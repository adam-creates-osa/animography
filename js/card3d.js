// ===== See your cards in 3-D =====
// The 3-D card sits right inside the card pop-up (My Cards and Exclusive cards): drag it to turn it,
// flip it to see the back, or let it spin. ◀ ▶ go through all your cards (exclusive cards first,
// then your collection) and the pop-up's buttons change with the card. Works with a mouse, a finger or the keyboard.

const Card3D = {
  keys: [], index: 0, rx: -8, ry: 22, spin: false, timer: null, dragging: null, root: null,

  // every card you own, in collection order: "ex:<id>" for exclusive cards, the animal id for normal cards
  ownedKeys() {
    const save = Store.load();
    const ex = (typeof Exclusive !== "undefined" ? Exclusive.list() : []).filter(c => Exclusive.count(c.id) > 0).map(c => "ex:" + c.id);
    return [...ex, ...window.ANIMALS.filter(a => (save.cards[a.id] || 0) > 0).map(a => a.id)];
  },

  // The 3-D viewer for one card, to put inside a pop-up. Returns the part to add.
  viewer(key) {
    this.setSpin(false);
    this.keys = this.ownedKeys();
    if (!this.keys.includes(key)) this.keys.unshift(key);
    this.index = this.keys.indexOf(key);
    this.rx = -8; this.ry = 22;
    const stage = el("div", { class: "c3d-stage", tabindex: "0", role: "img", "aria-roledescription": "3-D" });
    const prev = el("button", { type: "button", class: "c3d-nav", "aria-label": t("c3dPrev") }, "◀");
    const next = el("button", { type: "button", class: "c3d-nav", "aria-label": t("c3dNext") }, "▶");
    prev.addEventListener("click", () => this.go(-1));
    next.addEventListener("click", () => this.go(1));
    const btn = (label, fn, cls = "") => { const b = el("button", { type: "button", class: "action-btn " + cls }, label); b.addEventListener("click", fn); return b; };
    const left = btn("⟲", () => this.turn(-30), "c3d-left"), right = btn("⟳", () => this.turn(30), "c3d-right");
    left.setAttribute("aria-label", t("c3dTurnLeft")); right.setAttribute("aria-label", t("c3dTurnRight"));
    const root = el("div", { class: "c3d-viewer" },
      el("div", { class: "c3d-row" }, prev, stage, next),
      el("p", { class: "c3d-name", "aria-live": "polite" }),
      el("div", { class: "c3d-controls" }, left, btn("🔄 " + t("c3dFlip"), () => this.turn(180), "c3d-flip"), right,
        btn("", () => this.setSpin(!this.spin), "c3d-spin")),
      el("p", { class: "note c3d-help" }, t("c3dHelp")));
    this.root = root;
    this.drawCard();
    this.setSpin(false);
    this.listen(stage);
    return root;
  },

  // Old separate 3-D window (still works if something calls it)
  open(key) {
    const dlg = document.getElementById("card-3d");
    document.querySelectorAll("dialog[open]").forEach(d => { if (d !== dlg) d.close(); });
    const close = el("button", { type: "button", class: "popup-close", "aria-label": t("close") }, "✕");
    close.addEventListener("click", () => dlg.close());
    dlg.replaceChildren(close, el("h3", { class: "c3d-title" }, "🧊 " + t("c3dTitle")), this.viewer(key));
    this.standalone = true;
    if (!dlg.open) dlg.showModal();
    dlg.querySelector(".c3d-stage").focus();
  },

  // the card itself: front, back and a thin edge in between so it looks thick
  drawCard() {
    const dlg = this.root;
    if (!dlg) return;
    const key = this.keys[this.index];
    const front = renderAnyCard(key) || el("div", { class: "card" });
    const rarity = isExKey(key) ? (Exclusive.def(key.slice(3)) || {}).rarity : rarityOf(window.ANIMALS.find(a => a.id === key));
    const fancy = isExKey(key) || rarity === "special" || rarity === "secretRare";
    const edges = [1, 2, 3, 4, 5].map(i => el("div", { class: "c3d-edge", style: `transform: translateZ(${i - 3}px)` }));
    const card = el("div", { class: "c3d-card" + (fancy ? " c3d-holo" : "") + (isExKey(key) ? " c3d-ex" : "") },
      ...edges,
      el("div", { class: "c3d-face c3d-front" }, front, el("div", { class: "c3d-glare" })),
      el("div", { class: "c3d-face c3d-back" }, cardBack(rarity), el("div", { class: "c3d-glare" })));
    dlg.querySelector(".c3d-stage").replaceChildren(card);
    dlg.querySelector(".c3d-stage").setAttribute("aria-label", anyCardName(key));
    dlg.querySelector(".c3d-name").textContent = `${anyCardName(key)}  ·  ${this.index + 1} / ${this.keys.length}`;
    dlg.querySelectorAll(".c3d-nav").forEach(b => { b.disabled = this.keys.length < 2; });
    this.apply();
  },

  apply() {
    const card = (this.root && this.root.querySelector(".c3d-card"));
    if (!card) return;
    card.style.transform = `rotateX(${this.rx}deg) rotateY(${this.ry}deg)`;
    // the shine moves as the card turns
    const shine = ((this.ry % 360) + 360) % 360;
    card.style.setProperty("--shine", `${(shine / 360) * 200 - 50}%`);
    card.style.setProperty("--tilt", `${50 + this.rx}%`);
  },
  turn(deg) {
    const card = (this.root && this.root.querySelector(".c3d-card"));
    if (card) card.classList.add("c3d-smooth");
    this.ry += deg; this.apply();
    setTimeout(() => card && card.classList.remove("c3d-smooth"), 450);
  },
  go(step) {
    const keys = this.keys;
    this.index = (this.index + step + keys.length) % keys.length;
    const key = keys[this.index];
    if (this.root && this.root.closest("#card-popup")) {
      // inside the card pop-up: open the next card's pop-up, so its buttons (talk, meet, trade) match
      openAnyCardPopup(key);
      this.keys = keys; this.index = keys.indexOf(key);
      this.drawCard();
      return;
    }
    this.rx = -8; this.ry = 22;
    this.drawCard();
  },
  setSpin(on) {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.spin = on && !reduce;
    clearInterval(this.timer);
    if (this.spin) this.timer = setInterval(() => { this.ry += 1; this.apply(); }, 30);
    const b = (this.root && this.root.querySelector(".c3d-spin"));
    if (b) { b.textContent = (this.spin ? "⏸ " : "▶ ") + (this.spin ? t("c3dStop") : t("c3dSpin")); b.setAttribute("aria-pressed", String(this.spin)); b.hidden = reduce; }
  },

  // drag with a mouse or a finger; arrow keys too
  listen(stage) {
    stage.addEventListener("pointerdown", e => {
      this.dragging = { x: e.clientX, y: e.clientY, rx: this.rx, ry: this.ry };
      stage.setPointerCapture(e.pointerId);
      this.setSpin(false);
      stage.classList.add("grabbing");
    });
    stage.addEventListener("pointermove", e => {
      if (!this.dragging) return;
      const d = this.dragging;
      this.ry = d.ry + (e.clientX - d.x) * 0.6;
      this.rx = Math.max(-45, Math.min(45, d.rx - (e.clientY - d.y) * 0.4));
      this.apply();
    });
    const end = () => { this.dragging = null; stage.classList.remove("grabbing"); };
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
    stage.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { this.turn(-20); e.preventDefault(); }
      else if (e.key === "ArrowRight") { this.turn(20); e.preventDefault(); }
      else if (e.key === "ArrowUp") { this.rx = Math.min(45, this.rx + 10); this.apply(); e.preventDefault(); }
      else if (e.key === "ArrowDown") { this.rx = Math.max(-45, this.rx - 10); this.apply(); e.preventDefault(); }
      else if (e.key === " " || e.key === "Enter") { this.turn(180); e.preventDefault(); }
    });
  }
};

// The back of every card: the Animography sloth on jungle green (with a rarity-colored frame)
function cardBack(rarity) {
  return el("div", { class: `card-back card-${rarity || "common"}` },
    el("div", { class: "card-back-inner" },
      el("img", { src: "favicon.svg", alt: "", class: "card-back-logo", draggable: "false" }),
      el("strong", {}, "Animography"),
      el("span", {}, "Costa Rica 🌿")));
}

// Open the right pop-up for any card key (an animal id, or "ex:<id>" for an exclusive card)
function openAnyCardPopup(key) {
  if (isExKey(key)) { const c = Exclusive.def(key.slice(3)); if (c) openExPopup(c); return; }
  const a = window.ANIMALS.find(x => x.id === key);
  if (a) openCardPopup(a, Store.load().cards[a.id] || 0);
}

// Stop spinning when a pop-up closes
["card-popup", "card-3d"].forEach(id => {
  const d = document.getElementById(id);
  if (d) d.addEventListener("close", () => Card3D.setSpin(false));
});
