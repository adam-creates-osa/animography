// Animography species robot.
// Makes a list of every mammal, bird, reptile, amphibian, shark, ray, fish and coral seen in Costa Rica,
// with facts from trusted sources, so the animal pages can be written from real data.
// It saves data/source/species.json (all the notes) and data/source/summary.md (counts to decide with).
// The website does not load that file: it is the "notes" Claude and you use to write and check the pages.
//
// Where the facts come from:
//   iNaturalist  - which species have research-grade sightings in Costa Rica, how many,
//                  English and Spanish names, family, native or introduced, a short Wikipedia summary,
//                  and one photo (only Public domain, CC0 or CC BY)
//   GBIF         - the species' IUCN Red List category (no secret key needed)
// No secret key needed. Runs on GitHub (Actions tab → "Build species list"), about 1–2 hours.
//
// Run by hand:  node scripts/build-species.mjs            (everything)
//               node scripts/build-species.mjs --quick    (only 20 species per group, to test)

import { readFile, writeFile, mkdir } from "node:fs/promises";

const OUT = new URL("../data/source/species.json", import.meta.url);
const ANIMALS = new URL("../data/animals.js", import.meta.url);
const INAT = "https://api.inaturalist.org/v1";
const GBIF = "https://api.gbif.org/v1";
const COSTA_RICA = 6924;                        // iNaturalist's place id for Costa Rica
// iNaturalist taxon ids. "group" is the site's animal group; sea creatures all go in "sea".
const GROUPS = {
  mammal: { taxon: 40151, group: "mammal" }, bird: { taxon: 3, group: "bird" },
  reptile: { taxon: 26036, group: "reptile" }, amphibian: { taxon: 20978, group: "amphibian" },
  "shark-ray": { taxon: 47273, group: "sea" }, fish: { taxon: 47178, group: "sea" }, coral: { taxon: 47534, group: "sea" }
};
const THREATENED = ["EX", "EW", "CR", "EN", "VU", "NT"];
const OK_LICENSES = ["cc0", "cc-by"];
const QUICK = process.argv.includes("--quick");
const AGENT = "Animography/1.2 (educational site about Costa Rica's wildlife; github.com/adam-creates-osa/animography)";

const sleep = ms => new Promise(r => setTimeout(r, ms));
const lastCall = {};
// Polite fetch: about 1 request per second per website, retries when the site is busy
async function getJSON(url, gapMs = 1100) {
  const host = new URL(url).host;
  const wait = (lastCall[host] || 0) + gapMs - Date.now();
  if (wait > 0) await sleep(wait);
  lastCall[host] = Date.now();
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json", "User-Agent": AGENT } });
      if (res.status === 429 || res.status >= 500) { await sleep(5000 * attempt); continue; }
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`${host} answered ${res.status}`);
      return await res.json();
    } catch (e) {
      if (attempt === 4) throw e;
      await sleep(3000 * attempt);
    }
  }
  return null;
}

const clean = s => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

// 1. Every species with research-grade sightings in Costa Rica, group by group
async function speciesList(group, taxonId, locale) {
  const out = [];
  for (let page = 1; page <= 20; page++) {
    const d = await getJSON(`${INAT}/observations/species_counts?place_id=${COSTA_RICA}&taxon_id=${taxonId}` +
      `&quality_grade=research&hrank=species&lrank=species&per_page=500&page=${page}&locale=${locale}&preferred_place_id=${COSTA_RICA}`);
    const results = (d && d.results) || [];
    out.push(...results);
    if (QUICK || results.length < 500) break;
  }
  return QUICK ? out.slice(0, 20) : out;
}

// 2. Full details for up to 30 species at a time
async function details(ids, locale) {
  const map = {};
  for (let i = 0; i < ids.length; i += 30) {
    const d = await getJSON(`${INAT}/taxa/${ids.slice(i, i + 30).join(",")}?locale=${locale}&preferred_place_id=${COSTA_RICA}`);
    for (const t of (d && d.results) || []) map[t.id] = t;
    if (i % 300 === 0) console.log(`  details (${locale}): ${Math.min(i + 30, ids.length)} / ${ids.length}`);
  }
  return map;
}

// 3. IUCN category from GBIF
async function iucn(scientific) {
  try {
    const m = await getJSON(`${GBIF}/species/match?name=${encodeURIComponent(scientific)}&kingdom=Animalia`, 150);
    if (!m || !m.usageKey || m.matchType === "NONE") return null;
    const key = m.acceptedUsageKey || m.usageKey;
    const r = await getJSON(`${GBIF}/species/${key}/iucnRedListCategory`, 150);
    return r && r.code ? r.code : null;
  } catch (e) { return null; }
}

function ancestor(t, rank) {
  const a = (t.ancestors || []).find(x => x.rank === rank);
  return a ? { name: a.name, en: a.preferred_common_name || null } : null;
}

function photoOf(t) {
  const photos = [t.default_photo, ...((t.taxon_photos || []).map(p => p.photo))].filter(Boolean);
  const p = photos.find(p => OK_LICENSES.includes(p.license_code));
  if (!p) return null;
  return {
    url: String(p.medium_url || p.url || "").replace("/square.", "/medium."),
    large: String(p.large_url || p.url || "").replace(/\/(square|medium|small)\./, "/large."),
    attribution: p.attribution, license: p.license_code === "cc0" ? "CC0" : "CC BY",
    page: `https://www.inaturalist.org/photos/${p.id}`
  };
}

async function existingAnimals() {
  const text = await readFile(ANIMALS, "utf8");
  const marker = "window.ANIMALS = ";
  const list = JSON.parse(text.slice(text.indexOf(marker) + marker.length).trim().replace(/;$/, ""));
  return Object.fromEntries(list.map(a => [a.scientific.toLowerCase(), a.id]));
}

// Counts to help decide which animals to add
function summary(species) {
  const cats = [...THREATENED, "LC", "DD", "none"];
  const cat = s => s.iucn && cats.includes(s.iucn) ? s.iucn : "none";
  const rows = Object.keys(GROUPS).map(k => {
    const list = species.filter(s => s.kind === k);
    const threatened = list.filter(s => THREATENED.includes(cat(s)));
    return { k, list, threatened, newThreatened: threatened.filter(s => !s.existingId) };
  });
  const line = cells => "| " + cells.join(" | ") + " |";
  const out = [
    "# Costa Rica species summary", "",
    `Made ${new Date().toISOString().slice(0, 10)} by scripts/build-species.mjs from iNaturalist research-grade sightings in Costa Rica`,
    "and IUCN categories from GBIF (or iNaturalist when GBIF had none). \"none\" = not evaluated / not found.", "",
    "## How many species in each IUCN category", "",
    line(["Group", ...cats, "All"]), line(["---", ...cats.map(() => "---"), "---"]),
    ...rows.map(r => line([r.k, ...cats.map(c => r.list.filter(s => cat(s) === c).length), r.list.length])),
    line(["**Total**", ...cats.map(c => species.filter(s => cat(s) === c).length), species.length]), "",
    "## EX–NT: already on the site vs. new", "",
    line(["Group", "EX–NT", "Already on site", "New"]), line(["---", "---", "---", "---"]),
    ...rows.map(r => line([r.k, r.threatened.length, r.threatened.length - r.newThreatened.length, r.newThreatened.length])),
    line(["**Total**", ...[0, 1, 2].map(i => rows.reduce((n, r) => n + [r.threatened.length, r.threatened.length - r.newThreatened.length, r.newThreatened.length][i], 0))]), "",
    "## Popular LC / DD / not-evaluated animals not on the site yet (by number of sightings)", "",
    line(["Group", "≥ 1000 sightings", "≥ 500", "≥ 200", "≥ 100"]), line(["---", "---", "---", "---", "---"]),
    ...rows.map(r => {
      const pop = r.list.filter(s => !THREATENED.includes(cat(s)) && !s.existingId);
      return line([r.k, ...[1000, 500, 200, 100].map(n => pop.filter(s => s.sightings >= n).length)]);
    }), "",
    "## Top 15 most-seen LC / DD / not-evaluated animals not on the site yet, per group", ""
  ];
  for (const r of rows) {
    const pop = r.list.filter(s => !THREATENED.includes(cat(s)) && !s.existingId).slice(0, 15);
    out.push(`**${r.k}:** ` + pop.map(s => `${s.name.en || s.scientific} (${s.sightings})`).join(", "), "");
  }
  out.push("## New EX–NT animals, per group", "");
  for (const r of rows) out.push(`**${r.k}:** ` + r.newThreatened.map(s => `${s.name.en || s.scientific} [${cat(s)}]`).join(", ") || "—", "");
  return out.join("\n") + "\n";
}

async function main() {
  const existing = await existingAnimals();
  const species = [];
  for (const [kind, { taxon: taxonId, group }] of Object.entries(GROUPS)) {
    console.log(`== ${kind}`);
    const en = await speciesList(group, taxonId, "en");
    const es = await speciesList(group, taxonId, "es");
    const esName = Object.fromEntries(es.map(r => [r.taxon.id, r.taxon.preferred_common_name || null]));
    const ids = en.map(r => r.taxon.id);
    const dEn = await details(ids, "en");
    const dEs = await details(ids, "es");
    for (const r of en) {
      const t = dEn[r.taxon.id] || r.taxon, te = dEs[r.taxon.id] || {};
      const statuses = (t.conservation_statuses || []).map(s => ({
        status: s.status, authority: s.authority || null, place: s.place ? s.place.name : "global" }));
      species.push({
        inat: t.id, scientific: t.name, group, kind, sightings: r.count,
        name: { en: t.preferred_common_name || null, es: esName[t.id] || te.preferred_common_name || null },
        order: ancestor(t, "order"), family: ancestor(t, "family"),
        establishment: t.establishment_means ? t.establishment_means.establishment_means : null,
        extinct: !!t.extinct, inatStatuses: statuses, iucn: null,
        wiki: { en: clean(t.wikipedia_summary).slice(0, 1500) || null, es: clean(te.wikipedia_summary).slice(0, 1500) || null },
        wikiUrl: t.wikipedia_url || null,
        photo: photoOf(t),
        existingId: existing[t.name.toLowerCase()] || null
      });
    }
    console.log(`  ${en.length} species`);
  }
  console.log("== IUCN categories from GBIF");
  for (let i = 0; i < species.length; i++) {
    const s = species[i];
    s.iucn = await iucn(s.scientific);
    if (!s.iucn) {   // GBIF didn't know: use iNaturalist's copy of the global IUCN status, if it has one
      const g = s.inatStatuses.find(x => x.place === "global" && /iucn/i.test(x.authority || ""));
      if (g && /^(EX|EW|CR|EN|VU|NT|LC|DD)$/i.test(g.status)) s.iucn = g.status.toUpperCase();
    }
    if (i % 200 === 0) console.log(`  ${i} / ${species.length}`);
  }
  species.sort((a, b) => a.kind.localeCompare(b.kind) || b.sightings - a.sightings);
  await mkdir(new URL("../data/source/", import.meta.url), { recursive: true });
  await writeFile(OUT, JSON.stringify({
    made: new Date().toISOString().slice(0, 10),
    note: "Notes for writing animal pages. Made by scripts/build-species.mjs. Not loaded by the website.",
    counts: Object.fromEntries(Object.keys(GROUPS).map(k => [k, species.filter(s => s.kind === k).length])),
    species
  }, null, 1) + "\n");
  await writeFile(new URL("../data/source/summary.md", import.meta.url), summary(species));
  console.log("Saved", species.length, "species:", Object.keys(GROUPS).map(k => k + " " + species.filter(s => s.kind === k).length).join(", "));
}

main().catch(e => { console.error(e); process.exit(1); });
