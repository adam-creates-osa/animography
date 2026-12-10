// ===== 🎧 Animal sounds on the animal pages =====
// The recordings live on other websites (xeno-canto, iNaturalist, ...) and play straight from there.
// The list of sounds is in data/sounds.js. Animals without a sound simply show no player.

const AnimalSound = (() => {
  let audio = null;          // only one sound plays at a time
  let ui = null;             // the player that is showing now

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const s = Math.floor(sec);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function stop() {
    if (audio) { audio.pause(); audio.removeAttribute("src"); audio.load(); }
    audio = null;
    if (ui) setState(ui, "ready");
  }

  function setState(p, state) {
    p.state = state;
    p.btn.textContent = state === "playing" ? "⏸ " + t("soundPause")
      : state === "loading" ? "⏳ " + t("soundLoading") : "▶ " + t("soundPlay");
    p.btn.setAttribute("aria-pressed", String(state === "playing"));
    p.box.classList.toggle("playing", state === "playing");
  }

  function showError(p, s) {
    stop();
    p.error.hidden = false;
    p.btn.disabled = true;
  }

  function play(p, s) {
    if (typeof ReadAloud !== "undefined") ReadAloud.stop();   // don't talk over the animal
    if (audio && ui === p) {                                   // same player: pause / resume
      if (audio.paused) { audio.play().catch(() => showError(p, s)); } else { audio.pause(); }
      return;
    }
    stop();
    ui = p;
    audio = new Audio();
    audio.preload = "auto";
    const a = audio;
    a.addEventListener("playing", () => { if (a === audio) setState(p, "playing"); });
    a.addEventListener("pause", () => { if (a === audio && p.state !== "loading") setState(p, "ready"); });
    a.addEventListener("waiting", () => { if (a === audio) setState(p, "loading"); });
    a.addEventListener("timeupdate", () => {
      if (a !== audio) return;
      const d = a.duration || 0;
      p.bar.style.width = d ? (100 * a.currentTime / d).toFixed(1) + "%" : "0%";
      p.time.textContent = fmt(a.currentTime) + (d ? " / " + fmt(d) : "");
    });
    a.addEventListener("ended", () => { if (a === audio) { setState(p, "ready"); p.bar.style.width = "0%"; audio = null; } });
    a.addEventListener("error", () => { if (a === audio) showError(p, s); });
    setState(p, "loading");
    a.src = s.url;
    a.play().catch(err => { if (a === audio && err && err.name !== "AbortError") showError(p, s); });
  }

  // tap on the bar to jump to that spot
  function seek(p, e) {
    if (!audio || ui !== p || !audio.duration) return;
    const r = p.track.getBoundingClientRect();
    audio.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * audio.duration;
  }

  // The card for one animal (or "" if it has no sound)
  function section(a) {
    const s = (window.ANIMAL_SOUNDS || {})[a.id];
    if (!s || !s.url) return "";
    const L = currentLang;
    const p = {};
    p.btn = el("button", { type: "button", class: "big-btn small sound-play", "aria-pressed": "false" });
    p.bar = el("span", { class: "sound-bar" });
    p.track = el("span", { class: "sound-track", "aria-hidden": "true" }, p.bar);
    p.time = el("span", { class: "sound-time" }, "");
    p.error = el("p", { class: "sound-error", hidden: true },
      t("soundError") + " ",
      el("a", { href: s.page, target: "_blank", rel: "noopener" }, s.site + " ↗"));
    p.box = el("section", { class: "info-card sound-card" },
      el("h3", {}, "🎧 " + t("soundTitle")),
      s.note ? el("p", { class: "sound-note" }, s.note[L] || s.note.en) : "",
      el("div", { class: "sound-row" }, p.btn, el("div", { class: "sound-progress" }, p.track, p.time)),
      p.error,
      el("p", { class: "photo-credit sound-credit" },
        s.where ? fill(t("soundWhere"), { where: s.where[L] || s.where.en }) + " · " : "",
        el("a", { href: s.page, target: "_blank", rel: "noopener" },
          fill(t("soundCredit"), { by: s.by, license: s.license, site: s.site }))));
    setState(p, "ready");
    p.btn.addEventListener("click", () => play(p, s));
    p.track.addEventListener("click", e => seek(p, e));
    if (ui) stop();
    ui = p;
    return p.box;
  }

  // stop the sound when leaving the page
  window.addEventListener("hashchange", () => { stop(); ui = null; });
  return { section, stop, playing: () => !!(audio && !audio.paused) };
})();
