// ===== "For parents & teachers" page (#/grownups). The words are in data/grownups.js =====
function renderGrownups() {
  const G = window.GROWNUPS, L = currentLang;
  const A = window.ANIMALS;
  const withPhoto = A.filter(a => a.photo);
  const nums = { animals: A.length, photos: withPhoto.length, wanted: A.length - withPhoto.length,
    stories: (window.HOPE_STORIES || []).length, questions: (window.TRIVIA || []).length };
  const txt = s => fill(s, nums);
  const box = document.getElementById("screen-grownups");

  // little table of contents
  const toc = el("nav", { class: "gu-toc", "aria-label": t("guContents") },
    ...G.sections.map(s => el("a", { href: "#gu-" + s.id, class: "chip" }, s.icon + " " + s.title[L])),
    el("a", { href: "#gu-photos", class: "chip" }, "📷 " + G.photos.title[L]),
    el("a", { href: "#gu-contact", class: "chip" }, "✉️ " + G.contact.title[L]));
  // the table of contents uses #ids, which would change the page: scroll instead
  toc.addEventListener("click", e => {
    const a = e.target.closest("a"); if (!a) return;
    e.preventDefault();
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (target) { target.scrollIntoView({ behavior: "smooth", block: "start" }); target.focus({ preventScroll: true }); }
  });

  const sections = G.sections.map(s => el("section", { class: "gu-section", id: "gu-" + s.id, tabindex: "-1", "aria-labelledby": "gu-h-" + s.id },
    el("h3", { id: "gu-h-" + s.id }, s.icon + " " + s.title[L]),
    ...((s.p && s.p[L]) || []).map(p => el("p", {}, txt(p))),
    s.list ? el("ul", {}, ...s.list[L].map(li => el("li", {}, txt(li)))) : ""));

  // every photo credit
  const rows = withPhoto.slice().sort((x, y) => x.name[L].localeCompare(y.name[L], L)).map(a => {
    const page = photoPage(a.photo);
    return el("li", {},
      el("a", { href: `#/animal/${a.id}` }, `${a.emoji} ${a.name[L]}`), " — ",
      page ? el("a", { href: page, target: "_blank", rel: "noopener" }, photoCredit(a.photo)) : photoCredit(a.photo),
      a.photo.contactNote ? el("span", { class: "gu-note" }, " · " + t("guAddedByCreator")) : "");
  });
  const photos = el("section", { class: "gu-section", id: "gu-photos", tabindex: "-1", "aria-labelledby": "gu-h-photos" },
    el("h3", { id: "gu-h-photos" }, "📷 " + G.photos.title[L]),
    ...G.photos.p[L].map(p => el("p", {}, txt(p))),
    el("details", { class: "gu-credits" }, el("summary", {}, fill(t("guShowCredits"), { n: rows.length })), el("ul", {}, ...rows)));

  const email = (window.SITE && window.SITE.contactEmail) || "";
  const contact = el("section", { class: "gu-section", id: "gu-contact", tabindex: "-1", "aria-labelledby": "gu-h-contact" },
    el("h3", { id: "gu-h-contact" }, "✉️ " + G.contact.title[L]),
    email
      ? el("p", {}, ...G.contact.withEmail[L].split("{email}").flatMap((part, i) => i ? [el("a", { href: "mailto:" + email }, email), part] : [part]))
      : el("p", {}, G.contact.noEmail[L]));

  box.replaceChildren(
    el("a", { href: "#/", class: "back" }, t("back")),
    el("h2", { class: "screen-title" }, "👪 " + t("guTitle")),
    el("p", { class: "screen-intro" }, G.intro[L]),
    toc, ...sections, photos, contact);
}
