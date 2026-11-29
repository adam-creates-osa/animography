// ===== Sends one exclusive-card photo: GET /api/exphoto?id=<photo id> =====
// Photo ids are long random codes, and a photo never changes (editing a card's photo makes a new id),
// so browsers and Vercel can keep a copy for a whole year. That keeps the site fast and saves database actions.
const { redis } = require("./profile.js");

module.exports = async function handler(req, res) {
  const id = String((req.query && req.query.id) || new URL(req.url, "http://x").searchParams.get("id") || "");
  if (!/^[a-f0-9]{16,40}$/.test(id)) { res.statusCode = 400; return res.end("bad id"); }
  try {
    const [data] = await redis([["GET", "exphoto:" + id]]);
    const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(data || "");
    if (!m) { res.statusCode = 404; res.setHeader("Cache-Control", "no-store"); return res.end("not found"); }
    res.statusCode = 200;
    res.setHeader("Content-Type", m[1]);
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.end(Buffer.from(m[2], "base64"));
  } catch (e) {
    res.statusCode = 500; res.setHeader("Cache-Control", "no-store"); res.end("error");
  }
};
