// ===== The sea at the bottom of every page: palm tree, banana leaves, a swimming turtle, fish, bubbles =====
// All drawings are original, made for Animography. Colors can be changed here.
// It's only decoration, so screen readers skip it (aria-hidden in index.html).

const SCENE_PALM = `<svg viewBox="0 0 220 260" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M70 260 C78 200 92 150 120 100" stroke="#7a5230" stroke-width="16" fill="none" stroke-linecap="round"/>
<g stroke="#5e3d22" stroke-width="2.5" fill="none" opacity="0.7">
<path d="M66 240 l16 3"/><path d="M70 218 l16 4"/><path d="M75 196 l16 4"/><path d="M82 175 l15 5"/><path d="M90 155 l15 5"/><path d="M100 135 l14 6"/><path d="M110 117 l13 6"/>
</g>
<g fill="#1f9d55">
<path d="M120 100 C 95 70 55 70 20 95 C 55 82 90 88 120 100 Z"/>
<path d="M120 100 C 110 60 80 35 45 30 C 80 48 105 70 120 100 Z"/>
<path d="M120 100 C 130 55 160 35 200 40 C 165 55 140 75 120 100 Z"/>
<path d="M120 100 C 155 80 195 90 218 120 C 185 100 150 98 120 100 Z"/>
</g>
<g fill="#2fb36a">
<path d="M120 100 C 120 65 125 35 140 10 C 132 45 128 72 120 100 Z"/>
<path d="M120 100 C 100 95 70 110 50 140 C 75 118 98 108 120 100 Z"/>
<path d="M120 100 C 145 100 170 120 180 150 C 162 125 142 110 120 100 Z"/>
</g>
<circle cx="114" cy="106" r="8" fill="#6b4a2b"/><circle cx="127" cy="108" r="7.5" fill="#7d5733"/><circle cx="120" cy="116" r="7" fill="#5e3d22"/>
</svg>`;

const SCENE_BANANA = `<svg viewBox="0 0 220 240" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M150 240 C150 190 148 150 145 120" stroke="#3f8f3a" stroke-width="14" fill="none" stroke-linecap="round"/>
<path d="M145 125 C 110 80 60 70 15 95 C 60 85 105 100 145 125 Z" fill="#2fa84f"/>
<path d="M145 125 C 110 80 60 70 15 95" stroke="#1d7a38" stroke-width="2.5" fill="none"/>
<path d="M145 120 C 140 70 160 25 200 5 C 175 40 162 80 145 120 Z" fill="#40c057"/>
<path d="M145 120 C 140 70 160 25 200 5" stroke="#2b8a3e" stroke-width="2.5" fill="none"/>
<path d="M148 130 C 170 100 200 100 220 115 C 195 112 172 120 148 130 Z" fill="#37b24d"/>
<path d="M140 140 C 110 130 85 150 70 185 C 95 160 115 148 140 140 Z" fill="#2f9e44"/>
<path d="M146 118 C 120 60 95 35 70 30 C 100 55 125 85 146 118 Z" fill="#51cf66"/>
<path d="M146 118 C 120 60 95 35 70 30" stroke="#2f9e44" stroke-width="2" fill="none"/>
<g transform="translate(60 150) rotate(-10)">
<path d="M0 0 L0 80" stroke="#2b8a3e" stroke-width="4"/>
<path d="M0 10 L-16 18 L0 24 Z" fill="#e03131"/><path d="M0 26 L16 34 L0 40 Z" fill="#f03e3e"/>
<path d="M0 42 L-16 50 L0 56 Z" fill="#e03131"/><path d="M0 58 L16 66 L0 72 Z" fill="#f03e3e"/>
<path d="M-16 18 l-3 -2 M16 34 l3 -2 M-16 50 l-3 -2 M16 66 l3 -2" stroke="#ffd43b" stroke-width="3" stroke-linecap="round"/>
</g>
</svg>`;

const SCENE_TURTLE = `<svg viewBox="0 0 90 50" xmlns="http://www.w3.org/2000/svg" focusable="false">
<ellipse cx="22" cy="14" rx="14" ry="6" fill="#8fd19e" transform="rotate(-25 22 14)"/>
<ellipse cx="22" cy="38" rx="14" ry="6" fill="#8fd19e" transform="rotate(25 22 38)"/>
<ellipse cx="58" cy="12" rx="11" ry="5" fill="#8fd19e" transform="rotate(30 58 12)"/>
<ellipse cx="58" cy="40" rx="11" ry="5" fill="#8fd19e" transform="rotate(-30 58 40)"/>
<ellipse cx="78" cy="26" rx="10" ry="8" fill="#a9e3b5"/>
<circle cx="82" cy="23" r="1.8" fill="#0b3d2e"/>
<ellipse cx="44" cy="26" rx="27" ry="19" fill="#2b8a3e"/>
<g fill="#51cf66" opacity="0.9">
<ellipse cx="44" cy="26" rx="8" ry="6"/><ellipse cx="30" cy="20" rx="6" ry="5"/><ellipse cx="30" cy="32" rx="6" ry="5"/>
<ellipse cx="57" cy="19" rx="6" ry="4.5"/><ellipse cx="57" cy="33" rx="6" ry="4.5"/>
</g>
</svg>`;

const SCENE_FISH = (body, fin) => `<svg viewBox="0 0 40 24" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M8 12 L0 3 L0 21 Z" fill="${fin}"/>
<ellipse cx="22" cy="12" rx="15" ry="9" fill="${body}"/>
<path d="M18 4 q4 8 0 16" stroke="${fin}" stroke-width="2.5" fill="none"/>
<circle cx="31" cy="10" r="2" fill="#fff"/><circle cx="31.6" cy="10" r="1" fill="#0b2545"/>
</svg>`;

const SCENE_WEED = `<svg viewBox="0 0 60 50" xmlns="http://www.w3.org/2000/svg" focusable="false" preserveAspectRatio="xMidYMax meet">
<path d="M12 50 C 4 38 18 28 10 16 C 6 10 12 4 14 0" stroke="#2b8a3e" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M24 50 C 30 40 20 32 28 22" stroke="#37b24d" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M42 50 q-6 -10 2 -18 q6 -6 -2 -14" stroke="#ff8787" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M44 32 l8 -6 M42 40 l-8 -5" stroke="#ff8787" stroke-width="4" stroke-linecap="round"/>
</svg>`;

(function buildScenery() {
  const box = document.querySelector(".waves");
  if (!box) return;
  const part = (cls, html) => { const d = document.createElement("div"); d.className = cls; d.innerHTML = html; return d; };
  // Everything that swims stays inside the water (so it never makes the page wider on phones)
  const water = document.createElement("div");
  water.className = "scene-water";
  water.append(
    part("scene-swim scene-turtle", SCENE_TURTLE),
    part("scene-swim scene-fish fish-1", SCENE_FISH("#ffa94d", "#f76707")),
    part("scene-swim scene-fish fish-2", SCENE_FISH("#ffd43b", "#fab005")),
    part("scene-weed weed-1", SCENE_WEED),
    part("scene-weed weed-2", SCENE_WEED),
    part("scene-weed weed-3", SCENE_WEED),
    part("scene-bubble b1", ""), part("scene-bubble b2", ""), part("scene-bubble b3", "")
  );
  box.append(part("scene-palm", SCENE_PALM), part("scene-banana", SCENE_BANANA), water);
})();

// ===== Jungle on both sides of the page (only on wide screens, see css) =====
const JG_LEAVES = (c1, c2) => `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M0 50 C 30 10 80 5 120 20 C 85 25 45 35 0 50 Z" fill="${c1}"/>
<path d="M0 55 C 40 45 95 50 150 75 C 100 75 45 68 0 55 Z" fill="${c2}"/>
<path d="M10 50 C 35 70 60 85 95 88 C 60 70 35 60 10 50 Z" fill="${c1}"/>
<path d="M5 48 C 40 30 80 25 115 22 M5 55 C 50 55 100 62 145 74" stroke="#1d6b33" stroke-width="2" fill="none" opacity="0.5"/>
</svg>`;

const JG_BRANCH = `<svg viewBox="0 0 180 40" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M0 22 C 50 18 110 26 175 14" stroke="#6b4a2b" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M120 22 C 135 8 150 6 165 4" stroke="#6b4a2b" stroke-width="5" fill="none" stroke-linecap="round"/>
<ellipse cx="168" cy="6" rx="12" ry="5" fill="#2f9e44" transform="rotate(-15 168 6)"/>
<ellipse cx="60" cy="30" rx="10" ry="4" fill="#37b24d" transform="rotate(25 60 30)"/>
</svg>`;

const JG_VINE = `<svg viewBox="0 0 60 400" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M30 0 C 10 60 50 110 30 170 C 12 230 48 280 30 340 C 22 365 30 385 28 400" stroke="#2b8a3e" stroke-width="4" fill="none"/>
<g fill="#40c057">
<ellipse cx="20" cy="40" rx="9" ry="5" transform="rotate(-30 20 40)"/><ellipse cx="42" cy="95" rx="9" ry="5" transform="rotate(30 42 95)"/>
<ellipse cx="20" cy="150" rx="9" ry="5" transform="rotate(-30 20 150)"/><ellipse cx="40" cy="210" rx="9" ry="5" transform="rotate(30 40 210)"/>
<ellipse cx="22" cy="265" rx="9" ry="5" transform="rotate(-30 22 265)"/><ellipse cx="40" cy="320" rx="9" ry="5" transform="rotate(30 40 320)"/>
<ellipse cx="24" cy="372" rx="8" ry="4.5" transform="rotate(-30 24 372)"/>
</g>
</svg>`;

// keel-billed toucan, facing right
const JG_TOUCAN = `<svg viewBox="0 0 110 100" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M22 60 L6 96 L22 92 L30 70 Z" fill="#1b1b1b"/>
<ellipse cx="34" cy="55" rx="22" ry="28" fill="#1b1b1b"/>
<path d="M24 76 q6 6 14 4" stroke="#e03131" stroke-width="5" fill="none" stroke-linecap="round"/>
<ellipse cx="44" cy="40" rx="14" ry="16" fill="#ffd43b"/>
<path d="M44 30 C 60 18 95 20 106 34 C 98 44 70 46 50 44 Z" fill="#94d82d"/>
<path d="M62 24 C 75 20 88 22 96 28 C 85 30 72 30 62 30 Z" fill="#ff922b"/>
<path d="M98 29 C 104 31 106 33 106 34 C 102 38 98 40 94 41 Z" fill="#e03131"/>
<path d="M52 44 C 70 46 90 44 100 39" stroke="#1971c2" stroke-width="2" fill="none" opacity="0.7"/>
<circle cx="42" cy="30" r="6" fill="#94d82d"/><circle cx="42" cy="30" r="3" fill="#111"/><circle cx="43" cy="29" r="1" fill="#fff"/>
<path d="M30 82 l-4 8 M38 82 l2 8" stroke="#4dabf7" stroke-width="4" stroke-linecap="round"/>
</svg>`;

// scarlet macaw, facing left
const JG_MACAW = `<svg viewBox="0 0 90 170" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M44 90 L36 168 L48 150 L54 168 L58 92 Z" fill="#e03131"/>
<path d="M50 100 L52 160 L56 140 Z" fill="#1c7ed6"/>
<ellipse cx="48" cy="64" rx="20" ry="32" fill="#e03131"/>
<path d="M58 50 C 74 62 74 92 60 104 C 56 86 54 68 58 50 Z" fill="#ffd43b"/>
<path d="M62 78 C 72 90 70 104 60 110 C 60 98 60 88 62 78 Z" fill="#1c7ed6"/>
<circle cx="42" cy="32" r="16" fill="#e03131"/>
<ellipse cx="38" cy="32" rx="8" ry="7" fill="#fff"/>
<circle cx="37" cy="31" r="2.6" fill="#ffd43b"/><circle cx="37" cy="31" r="1.4" fill="#111"/>
<path d="M28 30 C 16 30 14 44 22 50 C 22 44 26 40 30 40 Z" fill="#f1e8d8"/>
<path d="M26 42 C 24 46 26 50 30 48 Z" fill="#212529"/>
<path d="M42 96 l-4 8 M52 96 l2 8" stroke="#495057" stroke-width="4" stroke-linecap="round"/>
</svg>`;

// Geoffroy's spider monkey, hanging by its tail and one arm
const JG_MONKEY = `<svg viewBox="0 0 100 170" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M70 4 C 90 4 92 22 80 28 C 70 34 74 60 62 80" stroke="#6e4b2a" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M30 4 C 30 30 36 50 42 70" stroke="#6e4b2a" stroke-width="8" fill="none" stroke-linecap="round"/>
<circle cx="30" cy="5" r="5" fill="#6e4b2a"/>
<ellipse cx="52" cy="96" rx="18" ry="26" fill="#8a5a34"/>
<ellipse cx="52" cy="102" rx="10" ry="16" fill="#d9a46b"/>
<path d="M38 112 C 28 130 26 150 32 164 M66 112 C 76 130 78 150 72 164" stroke="#6e4b2a" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M64 88 C 78 100 82 116 76 128" stroke="#6e4b2a" stroke-width="7" fill="none" stroke-linecap="round"/>
<circle cx="50" cy="66" r="15" fill="#6e4b2a"/>
<ellipse cx="50" cy="70" rx="10" ry="9" fill="#e8c296"/>
<circle cx="46" cy="66" r="2.2" fill="#111"/><circle cx="54" cy="66" r="2.2" fill="#111"/>
<path d="M46 74 Q50 77 54 74" stroke="#5a3a1e" stroke-width="1.6" fill="none" stroke-linecap="round"/>
</svg>`;

// hummingbird with fast wings
const JG_HUMMER = `<svg viewBox="0 0 70 50" xmlns="http://www.w3.org/2000/svg" focusable="false">
<g class="jg-wing"><path d="M34 22 C 30 4 40 -2 50 2 C 46 10 40 18 34 22 Z" fill="#a5d8ff" opacity="0.85"/></g>
<path d="M14 30 L2 40 L10 30 L2 24 Z" fill="#2b8a3e"/>
<ellipse cx="28" cy="28" rx="16" ry="9" fill="#2f9e44" transform="rotate(-15 28 28)"/>
<ellipse cx="32" cy="32" rx="8" ry="5" fill="#e6fcf5"/>
<circle cx="42" cy="22" r="7" fill="#2b8a3e"/>
<path d="M40 25 q4 3 6 2" stroke="#c2255c" stroke-width="3" fill="none"/>
<circle cx="44" cy="20" r="1.6" fill="#111"/>
<path d="M48 22 L68 18" stroke="#212529" stroke-width="2" stroke-linecap="round"/>
</svg>`;

const JG_HELICONIA = `<svg viewBox="0 0 60 140" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M30 140 L30 10" stroke="#2b8a3e" stroke-width="4"/>
<path d="M30 20 L10 30 L30 36 Z" fill="#e03131"/><path d="M30 38 L50 48 L30 54 Z" fill="#f03e3e"/>
<path d="M30 56 L10 66 L30 72 Z" fill="#e03131"/><path d="M30 74 L50 84 L30 90 Z" fill="#f03e3e"/>
<path d="M10 30 l-3 -3 M50 48 l3 -3 M10 66 l-3 -3 M50 84 l3 -3" stroke="#ffd43b" stroke-width="3" stroke-linecap="round"/>
<path d="M30 110 C 10 100 2 112 0 130 C 12 118 22 114 30 110 Z" fill="#37b24d"/>
</svg>`;

// red-eyed tree frog sitting on a leaf
const JG_FROG = `<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M0 60 C 30 30 80 30 120 50 C 80 70 30 70 0 60 Z" fill="#2f9e44"/>
<path d="M4 59 C 40 50 80 50 116 51" stroke="#1d6b33" stroke-width="2" fill="none" opacity="0.6"/>
<ellipse cx="60" cy="40" rx="22" ry="13" fill="#69db7c"/>
<path d="M44 44 C 52 50 68 50 76 44" stroke="#4dabf7" stroke-width="4" fill="none"/>
<circle cx="47" cy="30" r="7" fill="#69db7c"/><circle cx="73" cy="30" r="7" fill="#69db7c"/>
<circle cx="47" cy="29" r="5" fill="#e03131"/><circle cx="73" cy="29" r="5" fill="#e03131"/>
<rect x="45.5" y="26" width="3" height="6" rx="1.5" fill="#111"/><rect x="71.5" y="26" width="3" height="6" rx="1.5" fill="#111"/>
<path d="M52 38 Q60 42 68 38" stroke="#2b8a3e" stroke-width="1.5" fill="none"/>
<g fill="#ff922b"><circle cx="38" cy="50" r="3.5"/><circle cx="82" cy="50" r="3.5"/><circle cx="46" cy="52" r="3"/><circle cx="74" cy="52" r="3"/></g>
</svg>`;

// blue morpho butterfly (the wings flap with css)
const JG_MORPHO = `<svg viewBox="0 0 60 44" xmlns="http://www.w3.org/2000/svg" focusable="false">
<g class="jg-wl"><path d="M30 22 C 20 0 0 2 2 16 C 4 26 18 26 30 22 Z" fill="#1c7ed6"/><path d="M30 24 C 18 28 8 40 18 42 C 26 42 30 32 30 24 Z" fill="#228be6"/><path d="M8 12 C 10 18 18 20 26 20" stroke="#a5d8ff" stroke-width="2" fill="none"/></g>
<g class="jg-wr"><path d="M30 22 C 40 0 60 2 58 16 C 56 26 42 26 30 22 Z" fill="#1c7ed6"/><path d="M30 24 C 42 28 52 40 42 42 C 34 42 30 32 30 24 Z" fill="#228be6"/><path d="M52 12 C 50 18 42 20 34 20" stroke="#a5d8ff" stroke-width="2" fill="none"/></g>
<ellipse cx="30" cy="24" rx="2.2" ry="10" fill="#212529"/>
<path d="M29 15 C 26 8 24 6 22 5 M31 15 C 34 8 36 6 38 5" stroke="#212529" stroke-width="1.2" fill="none"/>
</svg>`;

// two green parrots flying across the sky
const JG_PARROT = `<svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" focusable="false">
<path d="M4 18 L-0 24 L10 20 Z" fill="#2b8a3e"/>
<ellipse cx="26" cy="18" rx="16" ry="6" fill="#40c057"/>
<circle cx="44" cy="16" r="6" fill="#40c057"/><path d="M49 15 q5 1 4 5 q-3 -1 -5 -2 Z" fill="#ffd43b"/>
<circle cx="45" cy="14.5" r="1.3" fill="#111"/>
<g class="jg-flap"><path d="M20 16 C 22 2 34 -2 40 2 C 34 6 30 12 30 16 Z" fill="#2f9e44"/></g>
</svg>`;

(function buildJungle() {
  const part = (cls, html) => { const d = document.createElement("div"); d.className = cls; d.innerHTML = html; return d; };
  const left = document.createElement("div");
  left.className = "jungle jungle-left"; left.setAttribute("aria-hidden", "true");
  left.append(
    part("jg-trunk", ""),
    part("jg-vine jg-vine-1", JG_VINE),
    part("jg-branch jg-branch-l1", JG_BRANCH),
    part("jg-toucan", JG_TOUCAN),
    part("jg-leaves jg-leaves-l1", JG_LEAVES("#2f9e44", "#40c057")),
    part("jg-frog", JG_FROG),
    part("jg-morpho", JG_MORPHO),
    part("jg-leaves jg-leaves-l2", JG_LEAVES("#37b24d", "#2b8a3e"))
  );
  const right = document.createElement("div");
  right.className = "jungle jungle-right"; right.setAttribute("aria-hidden", "true");
  right.append(
    part("jg-trunk", ""),
    part("jg-vine jg-vine-2", JG_VINE),
    part("jg-branch jg-branch-r1", JG_BRANCH),
    part("jg-macaw", JG_MACAW),
    part("jg-branch jg-branch-r2", JG_BRANCH),
    part("jg-monkey", JG_MONKEY),
    part("jg-heliconia", JG_HELICONIA),
    part("jg-hummer", JG_HUMMER),
    part("jg-leaves jg-leaves-r1", JG_LEAVES("#2f9e44", "#51cf66"))
  );
  const sky = document.createElement("div");
  sky.className = "jungle-sky"; sky.setAttribute("aria-hidden", "true");
  sky.append(part("jg-parrot p1", JG_PARROT), part("jg-parrot p2", JG_PARROT));
  document.body.prepend(left, right, sky);
})();

// ===== Jungle canopy: leaves along the top of the page, with vines hanging down =====
// It sits behind the top bar and the page (so nothing is covered or blocked) and scrolls away with the page.
const CANOPY_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="72" viewBox="0 0 240 72">
<path d="M0 0H240V14Q228 26 210 16Q194 28 176 15Q158 27 140 15Q122 28 104 15Q86 26 68 15Q50 27 32 15Q16 25 0 14Z" fill="#1f7a3a"/>
<g fill="#2f9e44"><ellipse cx="14" cy="28" rx="7" ry="17" transform="rotate(18 14 28)"/><ellipse cx="62" cy="30" rx="8" ry="19" transform="rotate(-14 62 30)"/>
<ellipse cx="118" cy="27" rx="7" ry="16" transform="rotate(10 118 27)"/><ellipse cx="170" cy="31" rx="8" ry="20" transform="rotate(-20 170 31)"/><ellipse cx="222" cy="27" rx="7" ry="16" transform="rotate(15 222 27)"/></g>
<g fill="#40c057"><ellipse cx="38" cy="24" rx="6" ry="13" transform="rotate(-25 38 24)"/><ellipse cx="90" cy="25" rx="6" ry="14" transform="rotate(22 90 25)"/>
<ellipse cx="146" cy="23" rx="6" ry="12" transform="rotate(-18 146 23)"/><ellipse cx="196" cy="25" rx="6" ry="14" transform="rotate(25 196 25)"/></g>
<g fill="#51cf66"><ellipse cx="26" cy="40" rx="5" ry="10" transform="rotate(-8 26 40)"/><ellipse cx="132" cy="41" rx="5" ry="11" transform="rotate(12 132 41)"/><ellipse cx="208" cy="42" rx="5" ry="10" transform="rotate(-10 208 42)"/></g>
<g stroke="#1d6b33" stroke-width="1.4" opacity="0.55" fill="none"><path d="M14 13V44M62 13V48M118 13V42M170 13V50M222 13V42"/></g>
</svg>`;

// A vine of a given length (pixels), with leaves along it and a little bunch at the end
function canopyVine(len) {
  let d = "M15 0", leaves = "";
  for (let y = 0, i = 0; y < len; y += 30, i++) {
    const x = i % 2 ? 21 : 9;
    d += ` Q${x} ${y + 15} 15 ${Math.min(y + 30, len)}`;
    if (y > 8 && y < len - 10) {
      const side = i % 2 ? 1 : -1;
      leaves += `<ellipse cx="${15 + side * 7}" cy="${y + 12}" rx="7" ry="4" fill="${i % 3 ? "#40c057" : "#2f9e44"}" transform="rotate(${side * 30} ${15 + side * 7} ${y + 12})"/>`;
    }
  }
  const end = `<ellipse cx="9" cy="${len}" rx="6" ry="10" fill="#37b24d" transform="rotate(25 9 ${len})"/><ellipse cx="21" cy="${len + 2}" rx="6" ry="10" fill="#2f9e44" transform="rotate(-25 21 ${len + 2})"/>`;
  return `<svg viewBox="0 0 30 ${len + 14}" xmlns="http://www.w3.org/2000/svg" focusable="false"><path d="${d}" stroke="#2b8a3e" stroke-width="3" fill="none" stroke-linecap="round"/>${leaves}${end}</svg>`;
}

(function buildCanopy() {
  const box = document.createElement("div");
  box.className = "canopy"; box.setAttribute("aria-hidden", "true");
  const strip = document.createElement("div");
  strip.className = "canopy-strip";
  strip.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(CANOPY_TILE)}")`;
  box.append(strip);
  // where the vines hang (from the left edge, in % of the screen) and how long they are; "big" ones only on wider screens
  const vines = [
    { x: 11, len: 150, big: true }, { x: 20, len: 85, big: true }, { x: 33, len: 40 }, { x: 47, len: 28, big: true },
    { x: 62, len: 50 }, { x: 76, len: 95, big: true }, { x: 88, len: 135 }, { x: 97, len: 190, big: true }
  ];
  vines.forEach((v, i) => {
    const d = document.createElement("div");
    d.className = "canopy-vine" + (v.big ? " vine-big" : "");
    d.style.left = v.x + "%";
    d.style.height = (v.len + 14) + "px";
    d.style.animationDuration = (5 + (i % 3) * 1.5) + "s";
    d.style.animationDelay = (-i * 0.9) + "s";
    d.innerHTML = canopyVine(v.len);
    box.append(d);
  });
  document.body.prepend(box);
})();
