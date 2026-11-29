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
  box.append(
    part("scene-palm", SCENE_PALM),
    part("scene-banana", SCENE_BANANA),
    part("scene-swim scene-turtle", SCENE_TURTLE),
    part("scene-swim scene-fish fish-1", SCENE_FISH("#ffa94d", "#f76707")),
    part("scene-swim scene-fish fish-2", SCENE_FISH("#ffd43b", "#fab005")),
    part("scene-weed weed-1", SCENE_WEED),
    part("scene-weed weed-2", SCENE_WEED),
    part("scene-weed weed-3", SCENE_WEED),
    part("scene-bubble b1", ""), part("scene-bubble b2", ""), part("scene-bubble b3", "")
  );
})();
