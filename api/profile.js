// ===== Animography profiles: the "middleman" server =====
// This runs on Vercel (not in the browser), so the database key stays secret.
// The key is NOT in this file: Vercel puts it in KV_REST_API_URL and KV_REST_API_TOKEN
// when you connect the Upstash database (Vercel > Storage). Never paste the key here!
//
// What it does (the browser sends POST /api/profile with JSON):
//   { action: "create", name, save }                 -> makes a new profile and a secret code
//   { action: "load",   code }                       -> gives back that profile's progress
//   { action: "save",   code, save, baseUpdatedAt }  -> stores new progress
//   { action: "ex-list" | "ex-save" | "ex-delete", code, ... } -> exclusive cards (only the site owner)
// No emails, no real names, no passwords: just an explorer name + a secret code.
//
// The site owner is recognised by their SECRET CODE (not their explorer name, because names can repeat).
// Put your code in Vercel > Settings > Environment Variables as ADMIN_CODE. Never put it in this file!
// The database only keeps a scrambled (hashed) version of each code, never the code itself.

const crypto = require("crypto");

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const ADMIN_HASH = process.env.ADMIN_CODE ? hashCode(cleanCode(process.env.ADMIN_CODE)) : "";
const MAX_SAVE_BYTES = 150 * 1024;
const MAX_EX_CARDS = 60;             // how many exclusive cards the owner can make
const MAX_PHOTO_BYTES = 260 * 1024;  // biggest uploaded photo (the site shrinks photos before sending)   // biggest progress file we accept (150 KB)
const LIMIT_PER_MINUTE = 30;         // requests per minute from one internet address
const BAD_CODE_LIMIT = 15;           // wrong codes allowed per hour from one address

// Words for secret codes: easy to read and spell, nothing that looks alike
const CODE_WORDS = ("TOUCAN MANGO RIVER JAGUAR COCONUT VOLCANO OCELOT TAPIR SLOTH QUETZAL MACAW IGUANA GECKO TURTLE " +
  "DOLPHIN WHALE CORAL REEF ORCHID BANANA PAPAYA CACAO COFFEE CLOUD RAIN THUNDER RAINBOW SUNSET MOON STAR COMET " +
  "FOREST JUNGLE CANYON ISLAND BEACH WAVE LAGOON MEADOW VALLEY PEBBLE BOULDER CRYSTAL LANTERN COMPASS ROCKET " +
  "KITE CANOE PADDLE ANCHOR HARBOR CASTLE BRIDGE GARDEN MAPLE CEDAR FERN MOSS LILY LOTUS TULIP DAISY CLOVER " +
  "CACTUS PEPPER LEMON LIME CHERRY GRAPE MELON PEACH PLUM BERRY HONEY BISCUIT PANCAKE MUFFIN NOODLE PRETZEL " +
  "PUMA MARGAY KINKAJOU COATI ARMADILLO ANTEATER PECCARY MANATEE HERON EGRET PELICAN OSPREY FALCON CONDOR " +
  "HUMMINGBIRD KINGFISHER WOODPECKER PARROT OWL ROBIN SPARROW FINCH BEETLE CRICKET FIREFLY BUTTERFLY MORPHO " +
  "DRAGONFLY LADYBUG SNAIL OTTER BEAVER BADGER RABBIT HAMSTER PANDA KOALA ZEBRA GIRAFFE CAMEL LLAMA BISON MOOSE " +
  "PENGUIN WALRUS SEAL SHARK MARLIN TUNA SALMON STINGRAY OCTOPUS SQUID STARFISH SEAHORSE JELLYFISH LOBSTER " +
  "CRAB SHRIMP CLAM OYSTER PEARL SHELL SAND DUNE OASIS DESERT GLACIER ICEBERG SNOWFLAKE BLIZZARD BREEZE " +
  "TORNADO GEYSER SPRING WATERFALL STREAM PUDDLE MARBLE PUZZLE ROBOT WIZARD DRAGON KNIGHT PIRATE NINJA " +
  "EXPLORER RANGER CAPTAIN PILOT SAILOR ARTIST DRUMMER GUITAR VIOLIN TRUMPET PIANO BANJO FLUTE HARP RHYTHM " +
  "SILVER GOLDEN COPPER EMERALD RUBY SAPPHIRE AMBER JADE TOPAZ VELVET COTTON WOOL FEATHER WHISKER PAW TAIL " +
  "NEST BURROW HIVE ACORN PINECONE SEED SPROUT BLOSSOM PETAL LEAF BRANCH ROOT TRUNK BARK VINE BAMBOO " +
  "PLANET GALAXY ORBIT NEBULA METEOR SATURN JUPITER MARS VENUS MERCURY NEPTUNE PLUTO ZENITH HORIZON " +
  "SUMMIT RIDGE CLIFF CAVE TUNNEL TRAIL PATH MAP ATLAS GLOBE TRAVEL VOYAGE JOURNEY QUEST TREASURE").split(" ");

// Explorer names are built from these, so nobody types a real name or a rude word
const NAME_ADJ = ["Brave", "Clever", "Happy", "Swift", "Curious", "Mighty", "Gentle", "Sneaky", "Sunny", "Lucky",
  "Wild", "Bold", "Quiet", "Speedy", "Sparkly", "Jolly", "Cosmic", "Fuzzy", "Daring", "Wise"];
const NAME_ANIMAL = ["Toucan", "Jaguar", "Sloth", "Frog", "Macaw", "Tapir", "Ocelot", "Turtle", "Dolphin", "Quetzal",
  "Iguana", "Coati", "Kinkajou", "Hummingbird", "Manatee", "Puma", "Gecko", "Armadillo", "Butterfly", "Whale"];
function nameIsAllowed(name) {
  const m = /^([A-Z][a-z]+)([A-Z][a-z]+)(\d{1,3})?$/.exec(String(name || ""));
  return !!m && NAME_ADJ.includes(m[1]) && NAME_ANIMAL.includes(m[2]);
}

function newCode() {
  const pick = () => CODE_WORDS[crypto.randomInt(CODE_WORDS.length)];
  return `${pick()}-${pick()}-${pick()}-${String(crypto.randomInt(100)).padStart(2, "0")}`;
}
function cleanCode(code) {
  return String(code || "").toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function hashCode(code) { return crypto.createHash("sha256").update("animography:" + code).digest("hex"); }

function isAdmin(code) {
  if (!ADMIN_HASH) return false;
  const a = Buffer.from(hashCode(code)), b = Buffer.from(ADMIN_HASH);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const RARITY_NAMES = ["common", "rare", "special", "secretRare"];
const str = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : "";
// Check an exclusive card before saving it. Returns the clean card, or null if something's wrong.
function cleanCard(c) {
  if (!c || typeof c !== "object") return null;
  const animalId = str(c.animalId, 80);
  if (!/^[a-z0-9-]+$/.test(animalId) || !RARITY_NAMES.includes(c.rarity)) return null;
  const p = c.photo || {};
  let photo;
  if (p.type === "upload" && typeof p.data === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p.data)
      && Buffer.byteLength(p.data) <= MAX_PHOTO_BYTES) photo = { type: "upload", data: p.data };
  else if (p.type === "link" && typeof p.url === "string" && /^https:\/\/[^\s"'<>]+$/.test(p.url) && p.url.length <= 600) photo = { type: "link", url: p.url };
  else return null;
  photo.credit = str(p.credit, 80);
  return { animalId, rarity: c.rarity, title: str(c.title, 40), note: str(c.note, 140), photo };
}

// Talk to the Upstash database through its web (REST) address
async function redis(commands) {
  const r = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands)
  });
  if (!r.ok) throw new Error("database error " + r.status);
  const out = await r.json();
  return out.map(x => { if (x.error) throw new Error(x.error); return x.result; });
}

function ipOf(req) {
  return String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
}
async function tooMany(key, limit, seconds) {
  const [n] = await redis([["INCR", key], ["EXPIRE", key, seconds]]);
  return n > limit;
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "method" });
  if (!URL_ || !TOKEN) return send(res, 503, { error: "not-set-up" });
  // Only accept JSON (this also stops other websites from sending requests in the background)
  if (!String(req.headers["content-type"] || "").includes("application/json")) return send(res, 415, { error: "json" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body !== "object") return send(res, 400, { error: "bad-request" });

  try {
    const ip = ipOf(req);
    if (await tooMany(`rl:${ip}:${Math.floor(Date.now() / 60000)}`, LIMIT_PER_MINUTE, 120)) return send(res, 429, { error: "slow-down" });

    const { action } = body;
    if (typeof action !== "string") return send(res, 400, { error: "bad-action" });
    const saveText = body.save === undefined ? null : JSON.stringify(body.save);
    if (saveText && Buffer.byteLength(saveText) > MAX_SAVE_BYTES) return send(res, 413, { error: "too-big" });
    if (saveText && (typeof body.save !== "object" || Array.isArray(body.save) || body.save === null)) return send(res, 400, { error: "bad-save" });

    if (action === "create") {
      if (!nameIsAllowed(body.name)) return send(res, 400, { error: "bad-name" });
      if (await tooMany(`new:${ip}:${Math.floor(Date.now() / 3600000)}`, 10, 7200)) return send(res, 429, { error: "slow-down" });
      for (let tries = 0; tries < 5; tries++) {
        const code = newCode();
        const updatedAt = Date.now();
        const record = JSON.stringify({ name: body.name, save: body.save || {}, updatedAt, created: updatedAt });
        const [ok] = await redis([["SET", "profile:" + hashCode(code), record, "NX"]]);
        if (ok === "OK") return send(res, 200, { code, name: body.name, updatedAt });
      }
      return send(res, 500, { error: "try-again" });
    }

    if (action === "load" || action === "save" || action.startsWith("ex-")) {
      const code = cleanCode(body.code);
      const badKey = `bad:${ip}:${Math.floor(Date.now() / 3600000)}`;
      const [badCount] = await redis([["GET", badKey]]);
      if (Number(badCount) >= BAD_CODE_LIMIT) return send(res, 429, { error: "slow-down" });

      const key = "profile:" + hashCode(code);
      const [raw] = await redis([["GET", key]]);
      if (!raw) {
        await redis([["INCR", badKey], ["EXPIRE", badKey, 7200]]);
        return send(res, 404, { error: "no-profile" });
      }
      const rec = JSON.parse(raw);

      if (action === "load") return send(res, 200, { name: rec.name, save: rec.save, updatedAt: rec.updatedAt, admin: isAdmin(code) });

      // ----- exclusive cards (owner only) -----
      if (action.startsWith("ex-")) {
        if (!isAdmin(code)) return send(res, 403, { error: "not-owner" });
        const [idxRaw] = await redis([["GET", "excards:index"]]);
        const index = idxRaw ? JSON.parse(idxRaw) : [];
        if (action === "ex-list") {
          if (!index.length) return send(res, 200, { cards: [] });
          const raws = await redis(index.map(id => ["GET", "excard:" + id]));
          return send(res, 200, { cards: raws.filter(Boolean).map(r => JSON.parse(r)) });
        }
        if (action === "ex-save") {
          const card = cleanCard(body.card);
          if (!card) return send(res, 400, { error: "bad-card" });
          let id = /^[a-z0-9]{6,20}$/.test(String(body.card.id || "")) && index.includes(body.card.id) ? body.card.id : null;
          let number, made = Date.now();
          if (id) {                                   // editing: keep the card's number
            const [oldRaw] = await redis([["GET", "excard:" + id]]);
            const old = oldRaw ? JSON.parse(oldRaw) : {};
            number = old.number; made = old.made || made;
          } else {                                    // new card: next number (numbers never repeat, even after deleting)
            if (index.length >= MAX_EX_CARDS) return send(res, 400, { error: "too-many" });
            id = crypto.randomBytes(6).toString("hex");
            index.push(id);
            [number] = await redis([["INCR", "excards:counter"]]);
          }
          const full = { ...card, id, number, made };
          await redis([["SET", "excard:" + id, JSON.stringify(full)], ["SET", "excards:index", JSON.stringify(index)]]);
          return send(res, 200, { card: full });
        }
        if (action === "ex-delete") {
          const id = String(body.id || "");
          if (!index.includes(id)) return send(res, 404, { error: "no-card" });
          await redis([["DEL", "excard:" + id], ["SET", "excards:index", JSON.stringify(index.filter(x => x !== id))]]);
          return send(res, 200, { ok: true });
        }
        return send(res, 400, { error: "bad-action" });
      }

      // save: if the profile changed on another device since this device last synced, don't overwrite it
      if (!body.force && Number(body.baseUpdatedAt) !== rec.updatedAt) {
        return send(res, 409, { error: "changed-elsewhere", name: rec.name, save: rec.save, updatedAt: rec.updatedAt });
      }
      if (!saveText) return send(res, 400, { error: "bad-save" });
      const updatedAt = Math.max(Date.now(), rec.updatedAt + 1);
      await redis([["SET", key, JSON.stringify({ ...rec, save: body.save, updatedAt })]]);
      return send(res, 200, { updatedAt });
    }

    return send(res, 400, { error: "bad-action" });
  } catch (e) {
    return send(res, 500, { error: "server" });
  }
};

// shared with the test script
module.exports.nameIsAllowed = nameIsAllowed;
module.exports.NAME_ADJ = NAME_ADJ;
module.exports.NAME_ANIMAL = NAME_ANIMAL;
