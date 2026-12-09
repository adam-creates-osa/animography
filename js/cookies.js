// ===== Cookie notice + sticky top bar =====

// ----- Cookie notice -----
// Animography has no ads, no tracking and no cookies of its own. It only saves the game on this device
// (and in an explorer profile, if you make one), which the site needs to work, so there is nothing to
// switch off: the notice just explains it once. "Learn more" opens the parents & teachers page.
const COOKIE_KEY = "animography.cookieOk";
function cookieNoticeSeen() { try { return localStorage.getItem(COOKIE_KEY) === "1"; } catch (e) { return false; } }
function updateCookieBanner() {
  let box = document.getElementById("cookie-banner");
  if (cookieNoticeSeen()) { if (box) box.remove(); document.body.style.paddingBottom = ""; return; }
  if (!box) {
    box = document.createElement("section");
    box.id = "cookie-banner"; box.className = "cookie-banner";
    box.setAttribute("aria-label", "Cookies");
    document.body.append(box);
  }
  const ok = el("button", { type: "button", class: "big-btn small cookie-ok" }, t("cookieOk"));
  ok.addEventListener("click", () => {
    try { localStorage.setItem(COOKIE_KEY, "1"); } catch (e) { /* ignore */ }
    box.remove();
    document.body.style.paddingBottom = "";
  });
  box.replaceChildren(
    el("p", {}, el("span", { class: "cookie-icon", "aria-hidden": "true" }, "🍪"), " ", t("cookieText")),
    el("div", { class: "cookie-actions" }, el("a", { href: "#/grownups/data", class: "cookie-more" }, t("cookieMore")), ok));
  // room at the bottom of the page, so nothing has to stay hidden under the notice
  requestAnimationFrame(() => { if (box.isConnected) document.body.style.paddingBottom = (box.offsetHeight + 24) + "px"; });
}

// ----- Sticky top bar -----
// The top bar always stays at the top of the screen. After scrolling a little, it gets a background
// and becomes slimmer (Lento shrinks and moves next to the logo).
(function stickyTopBar() {
  let last = null;
  const update = () => {
    const scrolled = window.scrollY > 40;
    if (scrolled === last) return;
    last = scrolled;
    document.body.classList.toggle("scrolled", scrolled);
  };
  window.addEventListener("scroll", update, { passive: true });
  document.addEventListener("DOMContentLoaded", () => { update(); updateCookieBanner(); });
})();
