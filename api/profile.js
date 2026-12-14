// ===== Animography profiles: the "middleman" server =====
// This runs on Vercel (not in the browser), so the database key stays secret.
// The key is NOT in this file: Vercel puts it in KV_REST_API_URL and KV_REST_API_TOKEN
// when you connect the Upstash database (Vercel > Storage). Never paste the key here!
//
// What it does (the browser sends POST /api/profile with JSON):
//   { action: "create", name, save }                 -> makes a new profile and a secret code
//   { action: "load",   code }                       -> gives back that profile's progress
//   { action: "save",   code, save, baseUpdatedAt }  -> stores new progress
//   { action: "ex-list" | "ex-save" | "ex-delete" | "ex-copies", code, ... } -> exclusive cards (only the site owner)
//   { action: "trade-create" | "trade-view" | "trade-accept" | "trade-cancel" | "trade-board" | "trade-mine", code, ... }
//   { action: "inbox-ack", code, ids } -> this device got the cards from trades
//   { action: "delete", code } -> delete the profile and everything in it
//   { action: "players-list", code } -> every explorer who has an account (only the site owner)
//   { action: "admin-give", code, to, points, card, copies, message } -> a gift from the site owner
//        to one player (to = their id from players-list) or to everyone (to = "all")
//   { action: "code-redeem", code, hash, card | exclusive, device } -> use a secret code (once per account);
//     "exclusive" gives 1 copy of an exclusive card (its id is shown to the owner when they tap the card)
//
// Secret code cards: a card that came from a secret code can only be traded to an account that was NOT made
// on the same device, or back to the account that used the code. Devices that were ever logged into the
// site owner's account (ADMIN_CODE) don't have these limits.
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
const MAX_EX_CARDS = 500;            // how many exclusive cards the owner can make
const MAX_PHOTO_BYTES = 260 * 1024;  // biggest uploaded photo (the site shrinks photos before sending)   // biggest progress file we accept (150 KB)
const LIMIT_PER_MINUTE = 300;        // requests per minute from one internet address (a whole school can share one)
const BAD_CODE_LIMIT = 60;           // wrong codes allowed per hour from one address (kids mistype!)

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
  else if (p.type === "upload" && /^[a-f0-9]{16,40}$/.test(String(p.pid || ""))) photo = { type: "upload", pid: p.pid };  // keep the photo it already has
  else if (p.type === "link" && typeof p.url === "string" && /^https:\/\/[^\s"'<>]+$/.test(p.url) && p.url.length <= 600) photo = { type: "link", url: p.url };
  else return null;
  photo.credit = str(p.credit, 80);
  return { animalId, rarity: c.rarity, title: str(c.title, 40), note: str(c.note, 140), photo };
}

// Two exclusive cards are "the same" if they have the same name AND the same photo.
function exNameKey(c) { return c.title ? "t:" + c.title.trim().toLowerCase().replace(/\s+/g, " ") : "a:" + c.animalId; }
function photoSum(data) { return crypto.createHash("sha256").update(data).digest("hex"); }
// the website name ignores capital letters; the rest of the address doesn't (Photo.jpg and photo.jpg can be different files)
function linkKey(u) {
  const m = /^https?:\/\/([^/?#]+)([^#]*)/i.exec(String(u || "").trim());
  return m ? m[1].toLowerCase() + m[2] : String(u || "").trim();
}
async function samePhoto(newPhoto, old) {
  const p = old.photo || {};
  if (newPhoto.type === "link") return p.type === "link" && linkKey(p.url) === linkKey(newPhoto.url);
  if (p.type !== "upload") return false;
  if (newPhoto.pid && newPhoto.pid === p.pid) return true;
  if (!newPhoto.sum) return false;
  let sum = p.sum;
  if (!sum && p.pid) { const [data] = await redis([["GET", "exphoto:" + p.pid]]); sum = data ? photoSum(data) : ""; }  // cards made before this check existed
  return !!sum && sum === newPhoto.sum;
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

// All exclusive cards (details only, no photos)
async function loadExCards() {
  const [raw] = await redis([["GET", "excards:all"]]);
  return raw ? JSON.parse(raw) : [];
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


// ===== Secret code cards =====
const DEVICE_ID = /^[a-f0-9]{16,40}$/;
function deviceOf(body) { const d = String(body.device || ""); return DEVICE_ID.test(d) ? d : ""; }
async function isOwnerDevice(dev) {
  if (!dev) return false;
  const [n] = await redis([["SISMEMBER", "ownerdevices", dev]]);
  return Number(n) === 1;
}
// Copies of a card that came from secret codes: [{ dev, owner }, ...]
async function getTags(hash, cardId) {
  const [raw] = await redis([["HGET", "tags:" + hash, cardId]]);
  try { return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
}
function setTagsCommand(hash, cardId, list) {
  return list.length ? ["HSET", "tags:" + hash, cardId, JSON.stringify(list)] : ["HDEL", "tags:" + hash, cardId];
}
// Which copy leaves when a player gives away 1 card: a normal copy if they have one, otherwise a secret code copy
async function tagForGiving(hash, cardId, ownedBefore) {
  const all = await getTags(hash, cardId);
  const tags = all.slice(0, Math.max(0, ownedBefore));    // copies used up elsewhere (e.g. Lento trades) don't count
  let tag = null;
  if (ownedBefore - tags.length < 1) tag = tags.pop() || null;   // no normal copy left: a secret code copy goes
  if (tags.length !== all.length) await redis([setTagsCommand(hash, cardId, tags)]);
  return tag;
}
// Can a secret code card go to this account?
async function tagAllows(tag, toHash, toDev) {
  if (!tag) return true;
  if (toHash === tag.owner) return true;                 // back to the account that used the code
  if (!tag.dev || !toDev || toDev !== tag.dev) return true;  // an account made on a different device
  return isOwnerDevice(tag.dev);                         // the owner's devices have no limits
}
async function addTag(hash, cardId, tag) {
  if (!tag) return;
  const tags = await getTags(hash, cardId);
  tags.push(tag);
  await redis([setTagsCommand(hash, cardId, tags)]);
}
async function profileDev(hash) {
  const [raw] = await redis([["GET", "profile:" + hash]]);
  try { return raw ? (JSON.parse(raw).dev || "") : ""; } catch (e) { return ""; }
}

const PROFILE_ACTIONS = new Set(["load", "save", "inbox-ack", "delete", "code-redeem", "players-list", "admin-give"]);
const NORMAL_ID = /^[a-z0-9-]{2,60}$/;
const EX_ID = /^ex:[a-f0-9]{12}$/;
const MAX_OPEN_OFFERS = 10;   // open trade offers per player
const BOARD_SIZE = 200;       // offers kept on the public board
const TRADE_LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

// Exclusive cards a player owns: { "<card id>": copies }  (kept by the server, so nobody can fake them)
async function getEx(hash) {
  const [flat] = await redis([["HGETALL", "exc:" + hash]]);
  const out = {};
  for (let i = 0; i + 1 < (flat || []).length; i += 2) if (Number(flat[i + 1]) > 0) out[flat[i]] = Number(flat[i + 1]);
  return out;
}
// Cards waiting to be added to a player's collection (from trades), until their device confirms it got them
async function getInbox(hash) {
  const [items] = await redis([["LRANGE", "inbox:" + hash, 0, -1]]);
  return (items || []).map(x => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean);
}
function inboxPush(hash, item) {
  return ["RPUSH", "inbox:" + hash, JSON.stringify({ id: crypto.randomBytes(6).toString("hex"), at: Date.now(), ...item })];
}
// Exclusive card details: all of them (ids = null) or only some
async function defsFor(ids) {
  const all = await loadExCards();
  return ids ? all.filter(c => ids.includes(c.id)) : all.filter(c => !c.retired);
}
function cardIdOk(id) { return typeof id === "string" && (NORMAL_ID.test(id) || EX_ID.test(id)); }

// Take one copy of a card from a player. Returns null if OK, or an error name.
// Normal cards: from their saved progress (their device must be up to date: baseUpdatedAt).
// Exclusive cards: from the server's count.
async function takeCard(P, id, base) {
  if (id.startsWith("ex:")) {
    const exId = id.slice(3);
    const [left] = await redis([["HINCRBY", "exc:" + P.hash, exId, -1]]);
    if (left < 0) { await redis([["HINCRBY", "exc:" + P.hash, exId, 1]]); return "no-card"; }
    if (left === 0) await redis([["HDEL", "exc:" + P.hash, exId]]);
    return null;
  }
  if (Number(base) !== P.rec.updatedAt) return "changed-elsewhere";
  const cards = (P.rec.save && P.rec.save.cards) || {};
  if (!(cards[id] > 0)) return "no-card";
  cards[id] -= 1;
  const updatedAt = Math.max(Date.now(), P.rec.updatedAt + 1);
  const takes = [...(P.rec.takes || []), { id, at: updatedAt }].slice(-50);
  P.rec = { ...P.rec, save: { ...P.rec.save, cards }, updatedAt, takes };
  await redis([["SET", P.key, JSON.stringify(P.rec)]]);
  return null;
}
// Give one copy: exclusive cards right away, normal cards through the inbox
function giveCommands(hash, id, note) {
  if (id.startsWith("ex:")) return [["HINCRBY", "exc:" + hash, id.slice(3), 1], inboxPush(hash, { note })];
  return [inboxPush(hash, { cards: { [id]: 1 }, note })];
}
// What the browser needs after a trade action
async function after(P, extra) {
  const [ex, inbox] = await Promise.all([getEx(P.hash), getInbox(P.hash)]);
  return { ...extra, save: P.rec.save, updatedAt: P.rec.updatedAt, ex, inbox, exDefs: await defsFor(P.admin ? null : Object.keys(ex)) };
}
// An offer as other players see it (never shows who made it, other than their explorer name)
async function offerView(o, P) {
  const exIds = [o.give, o.want && o.want.id].filter(x => x && x.startsWith("ex:")).map(x => x.slice(3));
  return { code: o.code, fromName: o.fromName, give: o.give, want: o.want, public: o.public, created: o.created,
    mine: !!P && o.from === P.hash, fromCode: !!o.tag, exDefs: exIds.length ? await defsFor(exIds) : [] };
}

// ===== Trading between players =====
async function tradeAction(action, body, P, res) {
  if (action === "trade-create") {
    const give = String(body.give || "");
    const w = body.want || {};
    if (!cardIdOk(give)) return send(res, 400, { error: "bad-card" });
    let want;
    if (w.type === "card" && typeof w.id === "string" && NORMAL_ID.test(w.id)) want = { type: "card", id: w.id };
    else if (w.type === "any") want = { type: "any" };
    else if (w.type === "gift") want = { type: "gift" };
    else return send(res, 400, { error: "bad-want" });
    const [open] = await redis([["SCARD", "myoffers:" + P.hash]]);
    if (open >= MAX_OPEN_OFFERS) return send(res, 400, { error: "too-many-offers" });
    if (give.startsWith("ex:") && !(await defsFor([give.slice(3)])).length) return send(res, 400, { error: "bad-card" });
    const ownedBefore = give.startsWith("ex:") ? Number((await getEx(P.hash))[give.slice(3)] || 0) : Number((((P.rec.save || {}).cards || {})[give]) || 0);
    const err = await takeCard(P, give, body.baseUpdatedAt);     // the card waits safely with the offer
    if (err) return send(res, err === "changed-elsewhere" ? 409 : 400, { error: err });
    const tag = await tagForGiving(P.hash, give, ownedBefore);    // a secret code copy?
    let tcode = "";
    for (let tries = 0; tries < 8 && !tcode; tries++) {
      const c = Array.from({ length: 6 }, () => TRADE_LETTERS[crypto.randomInt(TRADE_LETTERS.length)]).join("");
      const offer = { code: c, from: P.hash, fromName: P.name, give, want, public: !!body.public, created: Date.now(), tag };
      const [ok] = await redis([["SET", "offer:" + c, JSON.stringify(offer), "NX"]]);
      if (ok === "OK") tcode = c;
    }
    if (!tcode) { await addTag(P.hash, give, tag); await redis(giveCommands(P.hash, give, { type: "returned", card: give })); return send(res, 500, { error: "try-again" }); }
    const cmds = [["SADD", "myoffers:" + P.hash, tcode]];
    if (body.public) cmds.push(["LPUSH", "board", tcode], ["LTRIM", "board", 0, BOARD_SIZE - 1]);
    await redis(cmds);
    if (give.startsWith("ex:")) await markTraded(give.slice(3));
    return send(res, 200, await after(P, { tradeCode: tcode }));
  }

  if (action === "trade-view") {
    const c = cleanTradeCode(body.tradeCode);
    const [raw] = await redis([["GET", "offer:" + c]]);
    if (!raw) return send(res, 404, { error: "no-offer" });
    return send(res, 200, { offer: await offerView(JSON.parse(raw), P) });
  }

  if (action === "trade-board") {
    const [codes] = await redis([["LRANGE", "board", 0, 59]]);
    if (!codes || !codes.length) return send(res, 200, { offers: [] });
    const raws = await redis(codes.map(c => ["GET", "offer:" + c]));
    const offers = [];
    for (const r of raws) if (r) offers.push(await offerView(JSON.parse(r), P));
    return send(res, 200, { offers });
  }

  if (action === "trade-mine") {
    const [codes] = await redis([["SMEMBERS", "myoffers:" + P.hash]]);
    if (!codes || !codes.length) return send(res, 200, { offers: [] });
    const raws = await redis(codes.map(c => ["GET", "offer:" + c]));
    const offers = [];
    for (const r of raws) if (r) offers.push(await offerView(JSON.parse(r), P));
    return send(res, 200, { offers: offers.sort((a, b) => b.created - a.created) });
  }

  if (action === "trade-cancel") {
    const c = cleanTradeCode(body.tradeCode);
    const [raw] = await redis([["GET", "offer:" + c]]);
    if (!raw) return send(res, 404, { error: "no-offer" });
    const o = JSON.parse(raw);
    if (o.from !== P.hash) return send(res, 403, { error: "not-yours" });
    const [gone] = await redis([["DEL", "offer:" + c]]);
    if (!gone) return send(res, 404, { error: "no-offer" });
    await addTag(P.hash, o.give, o.tag || null);
    await redis([["SREM", "myoffers:" + P.hash, c], ["LREM", "board", 0, c], ...giveCommands(P.hash, o.give, { type: "returned", card: o.give })]);
    return send(res, 200, await after(P, { cancelled: c }));
  }

  if (action === "trade-accept") {
    const c = cleanTradeCode(body.tradeCode);
    const [raw] = await redis([["GET", "offer:" + c]]);
    if (!raw) return send(res, 404, { error: "no-offer" });
    const o = JSON.parse(raw);
    if (o.from === P.hash) return send(res, 400, { error: "own-offer" });
    let back = null;                                     // what this player gives back
    if (o.want.type === "card") back = o.want.id;
    else if (o.want.type === "any") { back = String(body.giveBack || ""); if (!cardIdOk(back)) return send(res, 400, { error: "bad-card" }); }
    // Check they have it before anything changes
    if (back && back.startsWith("ex:")) {
      const ex = await getEx(P.hash);
      if (!(ex[back.slice(3)] > 0)) return send(res, 400, { error: "no-card" });
    } else if (back) {
      if (Number(body.baseUpdatedAt) !== P.rec.updatedAt) return send(res, 409, { error: "changed-elsewhere" });
      if (!(((P.rec.save || {}).cards || {})[back] > 0)) return send(res, 400, { error: "no-card" });
    }
    // Secret code cards can't go to another account made on the same device
    if (!(await tagAllows(o.tag, P.hash, P.rec.dev))) return send(res, 403, { error: "code-card" });
    let backTag = null, backOwned = 0;
    if (back) {
      backOwned = back.startsWith("ex:") ? Number((await getEx(P.hash))[back.slice(3)] || 0) : Number(((P.rec.save || {}).cards || {})[back] || 0);
      const tags = (await getTags(P.hash, back)).slice(0, backOwned);
      if (backOwned - tags.length < 1 && tags.length) {            // only secret code copies left: check the other player
        if (!(await tagAllows(tags[tags.length - 1], o.from, await profileDev(o.from)))) return send(res, 403, { error: "code-card-back" });
      }
    }
    // Claim the offer: only one player can ever get it
    const [claimed] = await redis([["DEL", "offer:" + c]]);
    if (!claimed) return send(res, 404, { error: "no-offer" });
    if (back) {
      const err = await takeCard(P, back, body.baseUpdatedAt);
      if (err) { await redis([["SET", "offer:" + c, raw]]); return send(res, err === "changed-elsewhere" ? 409 : 400, { error: err }); }
      backTag = await tagForGiving(P.hash, back, backOwned);
    }
    // a secret code copy keeps its "where it came from" note when it changes hands
    if (o.tag) await addTag(P.hash, o.give, o.tag);
    if (backTag) await addTag(o.from, back, backTag);
    await redis([
      ["SREM", "myoffers:" + o.from, c], ["LREM", "board", 0, c],
      ...giveCommands(P.hash, o.give, { type: "got", card: o.give, from: o.fromName, gave: back }),
      ...(back ? giveCommands(o.from, back, { type: "accepted", card: back, by: P.name, gave: o.give })
               : [inboxPush(o.from, { note: { type: "accepted", card: null, by: P.name, gave: o.give } })])
    ]);
    if (back && back.startsWith("ex:")) await markTraded(back.slice(3));
    return send(res, 200, await after(P, { got: o.give, gave: back, from: o.fromName }));
  }
  return send(res, 400, { error: "bad-action" });
}
function cleanTradeCode(c) { return String(c || "").toUpperCase().replace(/^TRADE/, "").replace(/[^A-Z0-9]/g, "").slice(0, 6); }
// Once an exclusive card has left the owner's hands, deleting it only "retires" it, so other players keep theirs
async function markTraded(exId) {
  const cards = await loadExCards();
  const c = cards.find(x => x.id === exId);
  if (c && !c.traded) { c.traded = true; await redis([["SET", "excards:all", JSON.stringify(cards)]]); }
}

// ===== All players: only the site owner =====
// Gives back explorer names and a few progress numbers. Never secret codes or anything that could open an account.
const MAX_PLAYERS_LISTED = 5000;
async function listPlayers(ownerHash) {
  const keys = [];
  let cursor = "0", rounds = 0;
  do {
    const [r] = await redis([["SCAN", cursor, "MATCH", "profile:*", "COUNT", 500]]);
    cursor = String(r[0]);
    keys.push(...r[1]);
    rounds++;
  } while (cursor !== "0" && rounds < 200 && keys.length < MAX_PLAYERS_LISTED);
  const unique = [...new Set(keys)].slice(0, MAX_PLAYERS_LISTED);
  const players = [];
  for (let i = 0; i < unique.length; i += 100) {
    const part = unique.slice(i, i + 100);
    const [raws] = await redis([["MGET", ...part]]);
    (raws || []).forEach((raw, j) => {
      if (!raw) return;
      try {
        const r = JSON.parse(raw), s = r.save || {};
        const cards = Object.values(s.cards || {}).reduce((n, c) => n + (Number(c) > 0 ? Number(c) : 0), 0);
        players.push({
          name: String(r.name || "?"),
          created: Number(r.created) || 0,
          lastPlayed: Number(r.updatedAt) || 0,
          id: part[j].slice(8),
          points: Number(s.totalEarned) || Number(s.points) || 0,
          cards,
          you: part[j] === "profile:" + ownerHash
        });
      } catch (e) { /* skip a broken record */ }
    });
  }
  players.sort((a, b) => b.lastPlayed - a.lastPlayed);
  return players;
}

// ===== Gifts from the site owner =====
// Points and normal cards go through the player's inbox (their device adds them next time it opens the site).
// Exclusive cards are added on the server right away, like in trades.
const MAX_GIFT_POINTS = 100000, MAX_GIFT_COPIES = 20;
async function adminGive(body, P) {
  const points = Math.floor(Number(body.points) || 0);
  const copies = Math.floor(Number(body.copies) || 1);
  const card = String(body.card || "");
  const message = String(body.message || "").replace(/\s+/g, " ").trim().slice(0, 140);
  if (points < 0 || points > MAX_GIFT_POINTS) return { status: 400, error: "bad-points" };
  if (card && (!cardIdOk(card) || copies < 1 || copies > MAX_GIFT_COPIES)) return { status: 400, error: "bad-card" };
  if (!points && !card) return { status: 400, error: "empty-gift" };
  let exDef = null;
  if (card.startsWith("ex:")) {
    exDef = (await loadExCards()).find(c => c.id === card.slice(3) && !c.retired);
    if (!exDef) return { status: 404, error: "no-ex-card" };
  }
  // Who gets it
  let targets;
  const to = String(body.to || "");
  if (to === "all") targets = (await listPlayers(P.hash)).filter(p => !p.you).map(p => p.id);
  else if (/^[a-f0-9]{64}$/.test(to) && to !== P.hash) {
    const [raw] = await redis([["GET", "profile:" + to]]);
    if (!raw) return { status: 404, error: "no-player" };
    targets = [to];
  } else return { status: 400, error: "bad-player" };
  const note = { type: "gift", from: P.name, card: card || null, copies: card ? copies : 0, points, message };
  for (let i = 0; i < targets.length; i += 50) {
    const commands = [];
    for (const h of targets.slice(i, i + 50)) {
      if (exDef) commands.push(["HINCRBY", "exc:" + h, exDef.id, copies]);
      const item = { note };
      if (points) item.points = points;
      if (card && !exDef) item.cards = { [card]: copies };
      commands.push(inboxPush(h, item));
    }
    if (commands.length) await redis(commands);
  }
  if (exDef && targets.length && !exDef.traded) await markTraded(exDef.id);   // it has left the owner's hands now
  return { status: 200, sent: targets.length };
}

// ===== Exclusive cards: only the site owner =====
async function exclusiveAction(action, body, P, res) {
  if (!P.admin) return send(res, 403, { error: "not-owner" });
  const cards = await loadExCards();
  if (action === "ex-list") return send(res, 200, { cards: cards.filter(c => !c.retired), ex: await getEx(P.hash) });
  if (action === "ex-copies") {   // how many copies the owner has of one card
    const id = String(body.id || ""), n = Math.floor(Number(body.copies));
    if (!cards.some(c => c.id === id && !c.retired) || !(n >= 0 && n <= 999)) return send(res, 400, { error: "bad-card" });
    await redis([n ? ["HSET", "exc:" + P.hash, id, n] : ["HDEL", "exc:" + P.hash, id]]);
    return send(res, 200, { ex: await getEx(P.hash) });
  }
  if (action === "ex-save") {
    const card = cleanCard(body.card);
    if (!card) return send(res, 400, { error: "bad-card" });
    const old = cards.find(c => c.id === String(body.card.id || "") && !c.retired);
    if (!old && cards.filter(c => !c.retired).length >= MAX_EX_CARDS) return send(res, 400, { error: "too-many" });
    // No two exclusive cards with the same name and the same photo (deleted cards that players still have count too)
    if (card.photo.type === "upload" && card.photo.data) card.photo.sum = photoSum(card.photo.data);
    for (const other of cards) {
      if (old && other.id === old.id) continue;
      if (exNameKey(other) === exNameKey(card) && await samePhoto(card.photo, other)) return send(res, 409, { error: "duplicate", number: other.number });
    }
    const commands = [];
    if (card.photo.type === "upload" && card.photo.data) {          // a new photo: store it on its own
      const pid = crypto.randomBytes(12).toString("hex");
      commands.push(["SET", "exphoto:" + pid, card.photo.data]);
      card.photo = { type: "upload", pid, credit: card.photo.credit, sum: card.photo.sum };
    } else if (card.photo.type === "upload") {                       // keeping the old photo: it must really be this card's
      if (!old || old.photo.pid !== card.photo.pid) return send(res, 400, { error: "bad-card" });
    }
    // Other players may own this card, so an old photo is only deleted if the card never left the owner
    if (old && old.photo.pid && old.photo.pid !== card.photo.pid && !old.traded) commands.push(["DEL", "exphoto:" + old.photo.pid]);
    let full;
    if (old && card.photo.type === "upload" && card.photo.pid === old.photo.pid && old.photo.sum) card.photo.sum = old.photo.sum;
    if (old) full = { ...card, id: old.id, number: old.number, made: old.made, traded: old.traded };
    else {
      const [number] = await redis([["INCR", "excards:counter"]]);   // numbers never repeat, even after deleting
      full = { ...card, id: crypto.randomBytes(6).toString("hex"), number, made: Date.now() };
    }
    const next = old ? cards.map(c => c.id === old.id ? full : c) : [...cards, full];
    commands.push(["SET", "excards:all", JSON.stringify(next)]);
    const copies = Math.floor(Number(body.copies));
    if (copies >= 0 && copies <= 999) commands.push(copies ? ["HSET", "exc:" + P.hash, full.id, copies] : ["HDEL", "exc:" + P.hash, full.id]);
    await redis(commands);
    return send(res, 200, { card: full, ex: await getEx(P.hash) });
  }
  if (action === "ex-delete") {
    const old = cards.find(c => c.id === String(body.id || "") && !c.retired);
    if (!old) return send(res, 404, { error: "no-card" });
    const commands = [["HDEL", "exc:" + P.hash, old.id]];
    if (old.traded) {
      // Other players have copies: keep the card for them, but take it out of the maker
      commands.push(["SET", "excards:all", JSON.stringify(cards.map(c => c === old ? { ...c, retired: true } : c))]);
    } else {
      commands.push(["SET", "excards:all", JSON.stringify(cards.filter(c => c !== old))]);
      if (old.photo.pid) commands.push(["DEL", "exphoto:" + old.photo.pid]);
    }
    await redis(commands);
    return send(res, 200, { ok: true, ex: await getEx(P.hash) });
  }
  return send(res, 400, { error: "bad-action" });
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
      // new profiles per hour from one internet address (a whole class might sign up at once)
      if (await tooMany(`new:${ip}:${Math.floor(Date.now() / 3600000)}`, 100, 7200)) return send(res, 429, { error: "slow-down" });
      for (let tries = 0; tries < 5; tries++) {
        const code = newCode();
        const updatedAt = Date.now();
        const dev = deviceOf(body);
        const record = JSON.stringify({ name: body.name, save: body.save || {}, updatedAt, created: updatedAt, dev });
        const [ok] = await redis([["SET", "profile:" + hashCode(code), record, "NX"]]);
        if (ok === "OK") {
          // codes used (and cards they gave) on this device before the profile existed now belong to the profile
          const h = hashCode(code);
          const m = (body.save && body.save.mascot) || {};
          const used = (Array.isArray(m.redeemed) ? m.redeemed : []).filter(x => /^[a-f0-9]{64}$/.test(x)).slice(0, 200);
          const cmds = used.map(x => ["SADD", "codes:" + h, x]);
          if (!(await isOwnerDevice(dev))) {
            const byCard = {};
            for (const cc of (Array.isArray(m.codeCards) ? m.codeCards : []).slice(0, 200)) {
              if (cc && NORMAL_ID.test(String(cc.card || ""))) (byCard[cc.card] = byCard[cc.card] || []).push({ dev, owner: h });
            }
            for (const [cid, list] of Object.entries(byCard)) cmds.push(setTagsCommand(h, cid, list));
          }
          if (cmds.length) await redis(cmds);
          return send(res, 200, { code, name: body.name, updatedAt });
        }
      }
      return send(res, 500, { error: "try-again" });
    }

    if (PROFILE_ACTIONS.has(action) || action.startsWith("ex-") || action.startsWith("trade-")) {
      const code = cleanCode(body.code);
      const badKey = `bad:${ip}:${Math.floor(Date.now() / 3600000)}`;
      const [badCount] = await redis([["GET", badKey]]);
      if (Number(badCount) >= BAD_CODE_LIMIT) return send(res, 429, { error: "slow-down" });

      const hash = hashCode(code);
      const key = "profile:" + hash;
      const [raw] = await redis([["GET", key]]);
      if (!raw) {
        await redis([["INCR", badKey], ["EXPIRE", badKey, 7200]]);
        return send(res, 404, { error: "no-profile" });
      }
      const rec = JSON.parse(raw);
      const admin = isAdmin(code);
      const P = { hash, key, rec, admin, name: rec.name };

      if (action === "load") {
        if (admin && deviceOf(body)) await redis([["SADD", "ownerdevices", deviceOf(body)]]);   // this device was logged into the owner's account
        const [ex, inbox] = await Promise.all([getEx(hash), getInbox(hash)]);
        return send(res, 200, { name: rec.name, save: rec.save, updatedAt: rec.updatedAt, admin, ex, inbox,
          exDefs: await defsFor(admin ? null : Object.keys(ex)) });
      }

      if (action === "players-list") {
        if (!admin) return send(res, 403, { error: "not-owner" });
        return send(res, 200, { players: await listPlayers(hash) });
      }

      if (action === "admin-give") {
        if (!admin) return send(res, 403, { error: "not-owner" });
        const r = await adminGive(body, P);
        return send(res, r.status, r.error ? { error: r.error } : { ok: true, sent: r.sent });
      }

      if (action === "inbox-ack") {
        const ids = Array.isArray(body.ids) ? body.ids.map(String).slice(0, 100) : [];
        const items = await redis([["LRANGE", "inbox:" + hash, 0, -1]]).then(r => r[0] || []);
        const del = items.filter(x => { try { return ids.includes(JSON.parse(x).id); } catch (e) { return true; } });
        if (del.length) await redis(del.map(x => ["LREM", "inbox:" + hash, 0, x]));
        return send(res, 200, { ok: true });
      }

      // Use a secret code: once per account (devices that were logged into the owner's account have no limit)
      if (action === "code-redeem") {
        const h2 = String(body.hash || "");
        if (!/^[a-f0-9]{64}$/.test(h2)) return send(res, 400, { error: "bad-code" });
        const dev = deviceOf(body);
        const ownerDev = await isOwnerDevice(dev);
        const [added] = await redis([["SADD", "codes:" + hash, h2]]);
        if (!added && !ownerDev) return send(res, 409, { error: "code-used" });
        const exId = String(body.exclusive || "");
        if (exId) {                                       // an exclusive card prize
          const def = (await loadExCards()).find(c => c.id === exId && !c.retired);
          if (!def) { if (added) await redis([["SREM", "codes:" + hash, h2]]); return send(res, 404, { error: "no-ex-card" }); }
          await redis([["HINCRBY", "exc:" + hash, exId, 1]]);
          if (!ownerDev) await addTag(hash, "ex:" + exId, { dev, owner: hash });
          if (!def.traded) await markTraded(exId);        // it has left the owner's hands now
          const ex = await getEx(hash);
          return send(res, 200, { ok: true, ex, exDefs: await defsFor(admin ? null : Object.keys(ex)), card: def });
        }
        const card = String(body.card || "");
        if (card && NORMAL_ID.test(card) && !ownerDev) await addTag(hash, card, { dev, owner: hash });
        return send(res, 200, { ok: true });
      }

      // Delete this profile and everything in it (open trade offers are removed too)
      if (action === "delete") {
        const [codes] = await redis([["SMEMBERS", "myoffers:" + hash]]);
        const cmds = [];
        for (const c of codes || []) cmds.push(["DEL", "offer:" + c], ["LREM", "board", 0, c]);
        cmds.push(["DEL", key], ["DEL", "exc:" + hash], ["DEL", "inbox:" + hash], ["DEL", "myoffers:" + hash], ["DEL", "tags:" + hash], ["DEL", "codes:" + hash]);
        await redis(cmds);
        return send(res, 200, { deleted: true });
      }

      if (action.startsWith("ex-")) return exclusiveAction(action, body, P, res);
      if (action.startsWith("trade-")) return tradeAction(action, body, P, res);

      // save: if the profile changed on another device since this device last synced, don't overwrite it
      if (!body.force && Number(body.baseUpdatedAt) !== rec.updatedAt) {
        return send(res, 409, { error: "changed-elsewhere", name: rec.name, save: rec.save, updatedAt: rec.updatedAt });
      }
      if (!saveText) return send(res, 400, { error: "bad-save" });
      const save = body.save;
      // A device that was offline might still have cards that were put into a trade since then: take them out again
      for (const tk of rec.takes || []) {
        if (tk.at > Number(body.baseUpdatedAt || 0) && save.cards && save.cards[tk.id] > 0) save.cards[tk.id] -= 1;
      }
      const updatedAt = Math.max(Date.now(), rec.updatedAt + 1);
      await redis([["SET", key, JSON.stringify({ ...rec, save, updatedAt })]]);
      return send(res, 200, { updatedAt });
    }

    return send(res, 400, { error: "bad-action" });
  } catch (e) {
    return send(res, 500, { error: "server" });
  }
};

// shared with api/exphoto.js and the test script
module.exports.redis = redis;
module.exports.nameIsAllowed = nameIsAllowed;
module.exports.NAME_ADJ = NAME_ADJ;
module.exports.NAME_ANIMAL = NAME_ANIMAL;
