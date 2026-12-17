# 🌿 Animography

Learn about the endangered animals of Costa Rica and how to help them, with trivia, points, blind boxes and collectible cards.
English and Spanish. Works on phones and computers.

---

## 1. Try it on your computer
Double-click **`index.html`**. That's it, nothing to install. (Photos and the rounded font need internet.)

## 2. Where everything lives

| File | What it is | Edit it? |
|---|---|---|
| `data/animals.js` | All the animals: names, facts, how to help, status, photos | ✅ Yes, change the words between the quotes |
| `data/trivia.js` | Trivia questions. **The first answer is always the right one** (the game shuffles them) | ✅ Yes |
| `data/animal-updates.js` | Small fixes to animals without replacing `animals.js` (keeps the robot's photos safe) | ✅ Yes |
| `data/game-rules.js` | Points, bonus, blind box price, card tickets (odds), which status = which rarity | ✅ Yes, just change the numbers |
| `js/i18n.js` | Every button and label in English and Spanish | ✅ Yes |
| `css/styles.css` | Colors and layout. Main color is `--seafoam` at the top | ✅ Carefully |
| `js/*.js` | The code that makes it all work | ⚠️ Ask Claude first |
| `scripts/update-status.mjs` | Asks the IUCN Red List for each animal's status | ⚠️ Ask Claude first |
| `.github/workflows/` | Robots that publish the site and update statuses on the 1st of each month | ⚠️ Ask Claude first |

**Photos:** only **Public domain, CC0 or CC BY** photos are used. Each animal's `"photo"` in `data/animals.js` saves the photographer, license and a link.
CC BY photos show the photographer's name on the animal page **and on the card** (the license requires credit).
To keep a photo you picked yourself, add `"photoLocked": true` to that animal so the photo robot never replaces it.

---

## 3. Put it on the internet (GitHub Pages, free)

### Step A: Make a GitHub account
Go to **github.com** and sign up (free).

### Step B: Create the repository
1. Click **+** (top right) → **New repository**.
2. Name: `animography`. Choose **Public** (free GitHub Pages needs public).
3. Click **Create repository**.

### Step C: Upload the files
The easiest way is **GitHub Desktop** (free app: desktop.github.com):
1. In GitHub Desktop: **File → Clone repository** → pick `animography`.
2. Copy **everything** from this folder into the cloned folder, including the hidden **`.github`** folder and `.nojekyll`.
   - Mac: press `Cmd + Shift + .` in Finder to see hidden files.
   - Windows: File Explorer → View → Show → **Hidden items**.
3. Back in GitHub Desktop: type a summary like "First version" → **Commit to main** → **Push origin**.

> ⚠️ If you upload through the github.com website instead, it can skip the hidden `.github` folder. Without it, the site won't publish and statuses won't update.

### Step D: Turn on GitHub Pages
1. In your repository on github.com: **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Go to the **Actions** tab → **Publish website** → **Run workflow** (or just push any change).
4. After 1–2 minutes your site is live at:
   **`https://YOUR-USERNAME.github.io/animography/`**

Every time you push a change, the site updates by itself.

---

## 4. Automatic IUCN status updates (1st of every month)

The website never contains the secret key. A GitHub robot uses it once a month (on the 1st, to keep our use of the IUCN API light), saves any new statuses into `data/animals.js`, and re-publishes the site.

### Step A: Get a free IUCN token
1. Go to **api.iucnredlist.org** and create an account.
2. Ask for a token, explaining it's for a non-commercial educational website about Costa Rica's endangered animals.
3. Read their terms of use. Approval can take some time.

### Step B: Give the token to GitHub (secretly)
1. In your repository: **Settings → Secrets and variables → Actions → New repository secret**.
2. Name: `IUCN_TOKEN` (exactly like that). Secret: paste your token. **Add secret**.
3. **Never** paste the token into any file in this folder.

### Step C: Test it
**Actions** tab → **Update IUCN statuses** → **Run workflow**. Click the run to see the log:
- `✓` = status still the same · `✎` = status changed (saved automatically) · `?` = not found on the Red List
- When a status is confirmed, trivia is allowed to ask about it, and the "checked" date on the animal page updates.

> 💡 GitHub pauses scheduled robots in public repositories after **60 days without any activity**. If that happens, you'll get an email. Just go to **Actions → Update IUCN statuses → Enable workflow**.

---

## 5. Photo robot (run it once after publishing)

Finds a real photo for every animal on **iNaturalist**, accepting **only CC0 or CC BY** licenses, Costa Rica photos first.

1. **Actions** tab → **Find animal photos** → **Run workflow** → mode **missing** → **Run workflow**.
2. It takes about 10–15 minutes (iNaturalist asks robots to go slowly). Then the site republishes by itself.
3. Open the run's log to see the list: `📷` = photo added · `–` = no CC0/CC BY photo exists yet · `?` = species not found on iNaturalist.
4. Run it again in a few months: people upload new photos to iNaturalist every day, so missing animals may get one later.
   Choose mode **all** only if you want it to look again for every animal (locked photos are always kept).

---

## 7. Lento the sloth (mascot) and secret codes

**Change his name, tips, messages and rewards:** `data/mascot.js` (English and Spanish).

**Learning rewards:** every 5 NEW animal pages a player reads (at least 8 seconds each), Lento gives 10–30 random bonus points.

**Wild IQ (🧠 button):** a just-for-fun score from 70 to 200 with 7 ranks (Sleepy Sprout → Legendary Naturalist). It grows with animal pages read, perfect trivia rounds, codes and best trivia scores. Change the numbers and rank names in `data/mascot.js` (the `iq` part).

**Trivia milestones:** perfect rounds (10/10, any level) earn personal secret codes: 1 perfect round, 3 perfect rounds, 5 perfect in a row, and 10 perfect rounds. Change them in `data/mascot.js`.

**Your own secret codes (for events, friends, schools…):**
1. Open `tools/code-maker.html` (on your computer, or at `https://YOUR-USERNAME.github.io/animography/tools/code-maker.html`).
2. Type a code (at least 5 letters/numbers) and choose the prize: points, a random Rare, Special or Secret Rare card, or a specific card.
3. Copy the line it gives you into `data/secret-codes.js`, then upload.
4. Share the code with players. Each code works once per player (per device and browser).

The website only keeps a scrambled version ("hash") of each code, so nobody can read your codes in the files.
There's an example code, **PURAVIDA** (50 points), that you can delete when you don't need it.

> Honest limits: everything is saved in the player's browser, so a tech-savvy person could still give themselves points. Truly cheat-proof rewards would need accounts and a server.

---

## 7a. Blind box chances (card tickets)

Rarities (`rarityByStatus` in `data/game-rules.js`): 🌿 Common = Least Concern, Data Deficient, Not Evaluated · 💎 Rare = Near Threatened, Vulnerable · 🔮 Special = Endangered, Critically Endangered · ✨ Secret Rare = Extinct.

Every card gets "tickets" by rarity (`cardWeights`): Common 8, Rare 4, Special 2, Secret Rare 1. One ticket is drawn per box.
So each level is half as likely as the one before it, no matter how many cards you add. The My Cards screen works out and shows the real percentages automatically.

---

## 7b. Talk to your animals (card chat)

In 🃏 My Cards, tap a card → **💬 Talk to me**. The animal chats back in English or Spanish.

- **How it works now (free):** the animal recognizes what the player is asking (hi, "you're my favorite", where do you live, what do you eat, are you in danger, how can I help, fun fact, joke, thanks, bye…) and answers using its own fact sheet from `data/animals.js`. Nothing the player types leaves their device.
- **Change replies, jokes, sounds and suggestion buttons:** `data/chat.js`. Each reply list can have several versions; the animal picks one at random. `{name}`, `{where}`, `{help}` and the other words in curly brackets are filled in automatically — keep them as they are.
- **Teach it new words:** add words to the `match` lists in `data/chat.js` (lowercase, no accents).

**Future real-AI version (not turned on):** set `mode: "ai"` and `aiEndpoint` to the address of YOUR middleman server (for example a free Cloudflare Worker). That server keeps the AI key secret and answers with `{ "reply": "..." }`. **Never put an AI key in `data/chat.js`.** If the server fails, the free chat answers automatically.

---

## 7c. Explorer profiles (log in from any device)

Players can make a profile with an explorer name (like WiseFrog92) and get a secret code (like CLAM-TREASURE-BANJO-35).
Typing that code on another phone or computer loads their progress. No emails, real names or passwords.

- `api/profile.js` is the small server ("middleman") that runs on Vercel. It talks to a free Upstash database.
- The database key is **never** in the code: Vercel stores it as `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
- The database only keeps a scrambled (hashed) copy of each secret code.
- `js/account.js` is the profile page and the syncing. Explorer names come from the word lists in both files (keep them the same).
- Free plan: 500,000 database actions a month. Each save uses about 3, and the site waits 15 seconds after a change before saving.

**Exclusive cards (site owner only):** in Vercel → Settings → Environment Variables, add `ADMIN_CODE` with the owner's secret code, then redeploy.
The server recognises the owner by that code (not by explorer name, because names can repeat). The owner gets a "Make exclusive cards"
button in My Cards; the cards (and their photos) are stored in the database and appear in the owner's "Exclusive cards" pocket.
Every other player has the pocket too, but it stays empty.
Up to 500 exclusive cards. Card details are kept in one database record; each uploaded photo is its own record, sent by `api/exphoto.js` (only when the card is on screen, and cached for a year).

**Trading between players (`js/trading.js`):** logged-in players can trade any card, including exclusive cards.
An offer gives 1 copy of a card and asks for a specific card, "let them choose", or nothing (a gift). It can be private
(share the code TRADE-XXXXXX) or posted on the public trading board. The server does the swap: the offered card waits
safely with the offer, and only one player can ever accept it. Normal cards arrive through an "inbox" that the server keeps
until the player's device has saved them. Exclusive card copies are counted by the server, so nobody can fake them.
If the owner deletes an exclusive card that other players have, it is only "retired": they keep their copies.
Limits: 10 open offers per player, 300 requests a minute and 100 new profiles an hour per internet address (schools share one).

**Setup (once):** Vercel → your project → Storage → Create Database → Upstash (Redis) → Free plan → connect it to the project → Redeploy.

## 7d. For parents & teachers (#/grownups)

A page for grown-ups: what Animography is, safety, what it saves, profiles and secret codes, classroom ideas,
sources, accessibility, every photo credit (made automatically from the animal data) and contact.
The words are in `data/grownups.js` — keep the "What does Animography save?" part true if the site ever changes.
Players can delete their own profile (My Explorer Profile → Delete my profile).

## 7e. Secret codes and accounts

- Logged in: each secret code works **once per account**, on any device (the server remembers it).
  Not logged in: once on that device.
- Each account remembers which device it was made on (a random id saved in the browser, not linked to the person).
- A card that came from a secret code can only be traded to an account that was **not made on the same device**,
  or back to the account that used the code. Normal copies of the same animal trade freely.
- Devices that were ever logged into the owner's account (ADMIN_CODE) have no limits: codes can be reused there,
  and their cards trade freely.
- Logging out gives the next explorer a fresh start (only "already met Lento" stays).
- **Exclusive cards as code prizes:** tap an exclusive card in your pocket to see its ID, then in
  `tools/code-maker.html` choose "An exclusive card" and paste the ID. Players must be logged in; each account
  can use the code once and gets 1 copy. Copies from codes follow the same trading rule as other code cards.
- No two exclusive cards can have the same name AND the same photo (the server checks, including deleted cards
  that players still own).

## 7f. Favicon, cookie notice, sticky top bar

- Favicon: `favicon.svg` (plus `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`).
- Cookie notice (`js/cookies.js`): Animography has no ads, no tracking and no cookies of its own; it only saves the game
  (which it needs to work), so the notice just explains this once, with "Learn more" → parents page.
- Sticky top bar: always at the top; after scrolling it gets a background and gets slimmer (Lento shrinks).

## 7g. Cards in 3-D

Tap any card you own (normal or exclusive) → "🧊 See it in 3-D" (`js/card3d.js`). Drag to turn it, Flip to see the back,
Spin, ⟲ ⟳, arrow keys, and ◀ ▶ to go through all your cards. Special, secret rare and exclusive cards get a rainbow shine.
Exclusive cards may reuse the animal's normal photo only if they have their own special name.

## 8. Good to know
- **Saving:** favorites, points, scores and cards are saved in each visitor's browser (no accounts). They don't move between devices, and someone tech-savvy could edit their points.
- **Card protection:** cards are built by the website (not image files), have a "© Animography" watermark, block right-click saving, and are hidden when printing. Because the repository is public, a determined person could still find how the cards are made. Truly hidden rare cards would need accounts and a server (a future "nice to have").
- **Copyright:** © Animography for the card designs and game. Animal photos belong to their photographers (credited on each animal page, licenses on Wikimedia Commons).
