---
name: securewithvikash-daily
description: Make and queue the daily SecureWithVikash content pack (2 fox-mascot poster reels + 1 verified scam/cyber news carousel) as Buffer drafts for Instagram, Facebook and TikTok. Use for the daily scheduled run, or when Vikash says "make today's content", "make today's news" or "make a reel for SecureWithVikash".
---

# SecureWithVikash daily content pack

SecureWithVikash is Vikash's cybersecurity news and education brand (UK-based, plain English, aimed at ordinary
people, not experts). Every day this skill produces:

| item | how many | format | goes to |
|---|---|---|---|
| News carousel | 1 | 4-5 slides, 1080x1350 PNG (news template cover + explainer slides + follow slide) | Instagram carousel, Facebook multi-photo, TikTok photo post |
| Reels | 2 | 1080x1920 MP4, **Fox poster style** (fox_reel.py), 28-40 s, voiced by Miles (ElevenLabs) | Instagram reel, Facebook reel, TikTok video (YouTube by hand) |

**Strategy (agreed with Vikash, 5 Dec 2026; test runs for at least 30 days, do NOT change the visual style):**
niche = **stopping everyday scams in the UK** (Royal Mail / HMRC / bank / WhatsApp "Hi Mum" / parcel / fake shop /
account-takeover), for ordinary people, not hackers. Every reel should be something a viewer would SEND to a parent
or friend ("if you get this text, it's a scam") because sends per reach is Instagram's top signal for reaching
non-followers. The old 4-5 single-image news posts are retired (they got ~0 views). From 12 Dec Vikash also posts
his own face-to-camera videos (recorded in Saturday batches); those are his, this skill only writes their scripts
when he asks. Improve hooks/scripts a little each day, but keep the look the same.

Everything lands in **Buffer as drafts**. Vikash reviews them in the Buffer app and taps "Add to queue".
**Never publish or schedule live yourself**: always `saveToDraft: true`, never `mode: shareNow`. Publishing under his
name needs his tap on the day, and a scheduled run cannot give that.

`SKILL` = this folder. The reel engine is **`SKILL/scripts/fox_reel.py` + `SKILL/scripts/poster.py`** (the Fox
poster style, since 6 Dec 2026). The Deep Dive 3D reels are RETIRED (Vikash: "3D is not engaging"); don't build 3D
reels or 3D avatars. Only the bright-3D news-still fallback in section 1 may still use the Deep Dive kit.

## 0. Setup (every run starts from a clean machine)
1. `bash <faceless-shorts>/scripts/setup.sh`. Whisper's model download is blocked on the cloud machine, so it
   reports a FAIL for that one item; that is fine. With the built-in voice, `voice.py` gives exact line timings and
   `words.py` falls back to spreading words inside each line.
2. `python3 -c "import PIL" || pip install --break-system-packages pillow`.
3. Media repo: `add_repo(owner=<Vikash's GitHub user>, repo="securewithvikash-media", access="push")`, clone it,
   `register_repo_root`. If you can't get push access, stop the Buffer step and tell Vikash what's missing (GitHub
   connector in claude.ai Settings → Connectors). Still make the content and send the files with SendUserFile.
4. Read `log/posted.json` in the media repo: topics and headlines already used. Never repeat a news story or a reel
   topic from the last 60 days.

## 0b. Check what today already has (do this before making anything)
**News is for today; reels are for TOMORROW (one day ahead).** `list_posts` for the organization with `dueAt` = today
00:00 → tomorrow 23:59 (UK) and status draft/scheduled/sent. Count, per channel, TODAY's news posts (image assets) and
TOMORROW's reels (video assets). Vikash sometimes makes or schedules content
himself, and earlier days may already be planned. Make only what is missing: ONE news carousel for today,
reels for tomorrow up to 2. If today is already full, make nothing new and just report that. Never create a second post in a slot
that already has one. Also read `kit/day-notes.md`: if it has a line for today's date, follow it (it records things
Vikash did outside Buffer, e.g. a reel he posted himself), then delete that line in your final commit.

## 0c. Morning trend research (10 min, before choosing reel topics)
Reels are picked from what is actually spreading right now, not only from the weekday theme. Search (WebSearch, a
few queries, several sources): this week's UK scam warnings (Which? scam alerts, Report Fraud, NCSC, banks, Ofcom),
cyber stories going viral (BBC tech, The Register, BleepingComputer), and what cybersecurity Shorts/TikToks/Reels are
doing well ("viral cybersecurity tiktok this week", "scam warning tiktok trend"). Pick the 2 reel topics that are
(a) new to the log, (b) relevant to ordinary people in the UK, (c) scary-but-true with a simple fix. The weekday theme
is the tie-breaker. Put 3 short lines of what you found (with links) in the final summary under "Trends today".

## 1. News carousel (ONE a day, since 6 Dec)
Pick the single most useful story of the day for ordinary UK people (a live scam warning beats a breach; a breach
of a popular service beats an exploit). **Find:** WebSearch the last 24-48 h of cyber news. Prefer, in order: UK stories (NCSC, UK gov, UK companies,
councils, NHS), things ordinary people can act on (app/phone updates, scams, breaches of popular services), then big
global incidents. Skip vendor marketing, tiny CVEs, and anything only experts care about.
**Verify:** fetch at least one reliable article per story (BBC, The Register, BleepingComputer, SecurityWeek, The
Record, Reuters, official .gov.uk/ncsc.gov.uk, the company's own statement). Ransomware *claims* are claims: say
"claims" unless the company confirmed. Note the source for the caption.
**Write the headline:** your own words, 20-32 words, one or two sentences, plain English, no hype words ("shocking",
"massive"), facts only, a number if there is one. End with an action when there is one ("Update your phone").
**Make the image.** First choice: a REAL, LICENSED photo of the place, building, object or scene in the story
(e.g. the company's HQ building, a hospital/council building, a pay machine, a server room, a phone). Search
Openverse (`https://api.openverse.org/v1/images/?q=<query>&license_type=commercial&page_size=20`; it covers Flickr and
Wikimedia Commons). **Download through Openverse's proxy**, `https://api.openverse.org/v1/images/<id>/thumb/?full_size=true&compressed=false`
(Flickr and upload.wikimedia.org refuse direct downloads from this workspace). Use only CC0, Public Domain, CC BY or
CC BY-SA, at least 1000 px wide, colour, recent-looking, bright; keep its author + licence. A company's store front or
building with its sign is fine (it shows the real place); a bare logo is not. Landscape photos: centre-crop to
1080x880 first and use `crop_y: 0`. Put the credit on the image (`"credit": "Photo: <author> / <licence>"` in posts.json) and in the
caption. NEVER: news-agency/press photos (Getty, Reuters, AP, PA, AFP, newspaper photos), screenshots of other
outlets, photos of real people (no faces, no public figures), or a company's logo as the main image. If those
sites are unreachable or nothing fits well, use a BRIGHT 3D still instead (never the old dark Night File look):
a Deep Dive project with `SKILL/reel-kit/deep-dive/core/*` (study room + live laptop screen showing the email /
sign-in page / alert, campus, etc.), rendered with `QS='&res=0.85&aa=1&shadow=2048&nocap=1'` (add the `nocap` check
to main.js's `drawCaption` call) and `exposure: 0.95`; keep the subject between y 360 and 1160 and use `crop_y: 360`.
**Compose (Vikash's chosen layout, 5 Dec):** write `posts.json` like `SKILL/references/example-posts.json`: id, image,
crop_y, **tag** = the sub-category in a red chip (DATA BREACH / PHISHING / RANSOMWARE / SCAM ALERT / ANDROID / AI),
**place** (white chip: UK, AUSTRALIA, USA, WORLDWIDE; omit if unclear), **stat** + **stat_label** = the story's one big
number on a yellow sticker over the photo ("14M" / "RECORDS", "326" / "ACCOUNTS", "85" / "FLAWS FIXED"; omit if the
story has no number), **credit** for licensed photos, date "5 DEC 2026", headline. Run
`python3 SKILL/scripts/make_post.py posts.json out/`. No "what to do" box (Vikash removed it); the action goes in
the headline's last sentence or the caption. (make_post2.py is an unused draft; don't use it.)
**Carousel (since 6 Dec, Vikash's request): every news post is a 4-5 slide carousel**, not one image. Add `"slides"` to
each post (2-3 explainer slides, each a title + 2-3 short points, `*red*` for the key words; usual titles: "What
happened", "What was taken" / "Who's affected", "Why it matters", "What to do"), then run
`python3 SKILL/scripts/make_carousel.py posts.json out/` → `<id>-1.png` (the cover, = make_post.py) … `<id>-N.png`
(the follow slide). Every point must be true to the sources (no guessed details); one idea per point, max ~20 words.
Upload all slides; in Buffer put them in order as several image assets on the SAME post: Instagram
(`type: "post"`, a carousel), Facebook (multi-photo post), TikTok (photo post, notification mode).
**QA:** open every PNG and check: headline spelled right and true to the source, nothing overlaps (label, handle,
brand mark, sticker, credit), the image matches the story, the sticker number matches the headline.

## 2. Reels (2, for tomorrow)
**The two daily reels have different jobs (Vikash, 5 Dec; modelled on @contentlab.cc and @yash.starky):**
- **Reel 1 (12:00) = TOOL DROP #N** (series number from log/posted.json). One free, official tool from
  `SKILL/tools-backlog.md` (or a new find from the trend research that meets its rules). Shape: hook that makes it
  personal ("Type your email here. If it goes red, your password is already out there.") → SHOW the tool working on
  screen (a `card` poster drawn like the real page, then the result going red/green)
  → why it matters for YOU → the CTA. The tool's name and link are NOT shown on screen and NOT in the caption: the
  viewer has to comment to get it. Top pill: `TOOL DROP #N`. Also add the tool to the top of `toolkit/README.md`
  (date, linked name, one line) and mark it used in the backlog.
- **Reel 2 (20:00) = STORY / EXPLAINER** (the scam or hack of the day, as before).
- **CTA for both:** if `kit/config.json` has `"dm_keyword_live": true`: "Follow me, then comment **TOOL** and I'll DM
  you the link" (Tool Drop) / the story's keyword. Otherwise: "Free link in my bio — follow for a new tool every day".
- **Visual identity (fixed):** the hacker fox in a bottom corner of every poster, a yellow DAY pill + series label
  ("Tool Drop #N" / "Scam Alert #N") at the top, a huge headline with red danger words and yellow key words, one
  clear visual in the middle. Don't redesign it; improve the writing.

**Retention formula (read before writing; this is what decides reach).** Instagram ranks Reels mainly on watch time,
then sends (DM shares) per reach, then likes per reach; TikTok and YouTube Shorts judge the first 2-3 seconds.
- **Hook (0-2 s):** one line, said over a moving shot, no intro, no "today I'll show you". Speak to "you", promise
  something the viewer must keep watching to collect, never answer it in the hook. Fear is fine **only when it is
  true and general** ("Your WhatsApp can be stolen with one six-digit code"), never a fake alert, never "you have
  been hacked" as a claim about the viewer, never a fake notification that looks real. Meta can refuse monetization
  for clickbait or sensational posts, so every scary line must be backed by the source.
  Hook patterns to rotate: *"Stop doing X"* · *"If your phone does X, someone may be in it"* · *"This [everyday
  thing] is how scammers get you"* · *"You have [N] seconds to spot the scam"* · an odd, specific number from the
  source ("98% picked it up") · a question about the viewer ("Would you plug this in?").
- **Pace:** a new shot or a big camera move every 2-3 s (8-12 visual changes in 30 s). If a shot runs past 3 s,
  add a push-in, a whip or an insert. Put a whoosh or thud cue on every cut.
- **Middle:** 2-3 escalating beats ("and it gets worse…"), then ONE clear fix the viewer can do in 30 s.
- **Ending (last 4 s):** always ask for a **follow** (never "subscribe"; one video goes to every platform): end with
  "Follow for more" and the @SecureWithVikash pill. Before it, a send prompt ("Send this to someone who…") AND the comment prompt. If
  `kit/config.json` has `"dm_keyword_live": true`, the comment prompt is the keyword: *"Comment HACKED and I'll send
  you the free 10-minute check"* (keywords and links are in `toolkit/README.md`); otherwise use an easy YES/NO or
  one-word question. Cut the last frame so it loops cleanly into the first.
- **Length:** 28-40 s. (TikTok Creator Rewards only pays for videos over 1 minute and needs 10k followers; we
  switch one reel a day to 61-70 s once we are close to 10k AND the ElevenLabs plan has room. Not yet.)
- **Music:** `"music": "cyber"` (the SecureWithVikash pulse; it ducks under the voice, adds a hit on frame 1 and a
  riser into the CTA). Copy `SKILL/reel-kit/tools/mix.py` over the project's `tools/mix.py` before mixing.
- **Credits:** the ElevenLabs Starter plan is 40,000 credits a month, about 2 reels a day. Never generate a voice
  twice for the same reel unless the first one is unusable, and never generate music or sound effects with ElevenLabs.
**Topic:** pick by TOMORROW's weekday (UK time), from the theme list; never a topic in the log.
Mon scam alert · Tue "how hackers do X" · Wed myth vs fact · Thu one quick fix (2FA, updates, password manager,
backups) · Fri "what would you do if…" · Sat the week's biggest news, explained · Sun answer a common question.
**Script:** 85-100 words (30-40 s), spoken like a friend. Hook in the first line (a surprising claim or a question
about *you*), 2-3 escalating steps, one clear fix, and end with a call to action: a comment prompt that is easy to
answer ("Comment 'pwned' or 'safe'") and/or "Follow for more." Every number checked against a source and listed
in script.json "sources". Numbers written as words.
**Voice: always Miles (ElevenLabs)**. The brand's voice; never switch voices (it hurts credibility).
1. Write the script.json first (lines + caps), then call ElevenLabs `creative_generate_speech` with
   `voice_id: "rNzVNTrvSffyxdrTbLKv"` (Miles - Technical, Precise and British), `model_id: "eleven_v4"`,
   `generations_count: 1`, and the prompt = every script line **on its own paragraph (blank line between lines)**
   so the voice pauses between lines. Call it once only (each call spends credits; ~600 per reel).
2. Wait ~25 s, then `creative_get_generations` with the flow_id + generation_id → take `preview_url`, download it
   with `curl -sS -o vo.mp3 "<preview_url>"` (elevenlabsusercontent.com is allowed), then
   `ffmpeg -i vo.mp3 -ac 1 -ar 24000 data/narration.wav`.
3. Time it: `python3 SKILL/scripts/vo_lines.py <project>` (picks the line breaks from the pauses, spreads words,
   snaps commas/full stops; writes data/lines.json + words.json and prints the line table). Check the table: every
   line should start where the speaker starts it. If it says there are too few pauses, the voice ran lines together:
   generate once more with a blank line between every line.
4. In script.json set `"voice": "elevenlabs:Miles"`, music `"cyber"`. Do NOT run voice.py/words.py.
Fallback if ElevenLabs is unreachable or out of credits (likely at the end of a month): use the free local Kokoro
voice from the faceless-shorts skill with a British male voice (`bm_george`, else `bm_lewis`), via
`SKILL/scripts/voice.py <proj>`, then time it with vo_lines.py as usual. If Kokoro cannot be installed either, skip the
reel. Either way, say clearly in the summary which voice each reel used.
**Show, don't just tell (Vikash's rule, 5 Dec): the visuals must explain the story on their own.** Mute test:
with the sound off, a viewer should still understand the reel from the posters alone. Each poster's headline is the
line being said (shortened), and its visual shows exactly that thing: the scam text itself on a phone, the fake page
as a card, the number as a big stat, the fix as numbered steps.

**Fox poster style (the reel look since 6 Dec 2026; don't change it during the 30-day test).**
Write `<proj>/script.json`:
```json
{"day": 7, "series": "Scam Alert #04", "music": "cyber",
 "lines": [{"text": "If you get this text, don't click it.", "scene": {"headline": "Got *this* text? | _Don't click_", "visual": {"type": "phone", "from": "Royal Mail", "text": "Your parcel is on hold. Pay £1.45:", "link": "royal-mai1.co/pay", "stamp": "SCAM"}, "fox": "shock"}},
           {"text": "It's not Royal Mail.", "scene": {...}}, ...]}
```
- Full worked example (the Have I Been Pwned test reel, 13 posters): `SKILL/references/example-fox-reel-script.json`.
- `day` = days since the series started (log/posted.json); `series` = "Tool Drop #N" for reel 1, "Scam Alert #N" for reel 2.
- **A new poster ("scene") every 1-2 lines, never longer than ~3.5 s** (fox_reel.py prints a WARNING if one is): 9-13
  posters in a 35 s reel. A line without "scene" keeps the previous poster.
- Headline: 2-6 words per line, `|` for a line break, `*red*` = danger words, `_yellow_` = key words. Banner (red
  ribbon) and sub (small white line) are optional, one per poster at most.
- Visual types (see `poster.py`): `icons` (2-3 emoji tiles with labels; tile colour [255,46,63] = red), `phone`
  (an SMS/WhatsApp with optional link and SCAM stamp; make it look like the real UK scam), `card` (a website/tool UI:
  title, field, result, ok true=green/false=red), `stat` (a big number + label, from the source), `steps` (2-3 short
  fix steps), `comment` (an Instagram comment + our reply: the CTA poster), `photo` (a licensed photo, credit).
  Never draw a real bank's or company's logo; names in plain text are fine.
- Fox poses (`SKILL/assets/fox/`): `shock` (hook / bad news), `think`, `point_up` (pointing at the visual above),
  `point_side`, `phone`, `laptop` (tool demos), `facepalm` (victim mistakes), `thumbs` (the fix), `cross` (calm
  expert), `point_you` (CTA: "you"/"follow"). `fox_side: "left"` flips him to the other corner; vary the pose every
  poster and don't repeat the same one twice in a row. The first poster's fox is the most expressive one.
- Last poster: `fox: "point_you"` or `"thumbs"`, headline asking to follow, banner = the comment prompt.
**Render:** put the voice at `<proj>/data/narration.wav`, then `python3 SKILL/scripts/fox_reel.py <proj>` (~1-2 min:
times the lines with vo_lines.py, builds the posters, adds whooshes/pops and the cyber music, writes
`renders/final.mp4` + `renders/cover.jpg`). If the line table looks wrong (a line starting before its words),
fix with `--retime` after editing, but never generate the voice twice. QA: grab 9 frames
(`ffmpeg -ss <t> -i renders/final.mp4 -frames:v 1`) into a contact sheet and look at it: nothing overlaps the fox's
face, every headline is readable, spelling is right, numbers match the sources.

## 3. Upload the files
Copy into the media repo as `media/YYYY-MM-DD/<id>.png|mp4` (plus `<id>-cover.jpg` for reels), commit
"content YYYY-MM-DD", push. Public URL: `https://raw.githubusercontent.com/<user>/securewithvikash-media/main/<path>`.
Check every URL with `curl -sSI` (200 and the right content-type) before giving it to Buffer.
Delete `media/` folders older than 14 days in the same commit (Buffer has copied them by then).

## 4. Buffer drafts
`get_account` (organization "My organization", timezone Europe/London; use its currentTime for dates) →
`list_channels` (Instagram, Facebook, TikTok; Threads is no longer used: if it is still connected, skip it). For each item create a post with `saveToDraft: true`,
`schedulingType: "automatic"`, `mode: "customScheduled"`, `dueAt` = the slot below: **news on today's date** (the run starts ~06:30 and finishes ~07:30; Vikash approves by 08:30), **reels on tomorrow's date** (approved any time before then), with
the UK offset (+00:00 in winter, +01:00 in summer: use get_account's currentTime offset).

| slot (UK) | item |
|---|---|
| 12:00 | reel 1 (tomorrow): Tool Drop |
| 18:00 | news carousel (today) |
| 20:00 | reel 2 (tomorrow): Scam Alert / story |

Per channel:
- **Instagram news:** image asset (altText = the headline), `metadata.instagram: {type: "post", shouldShareToFeed: true}`.
- **Instagram reel:** video asset, `metadata.instagram: {type: "reel", shouldShareToFeed: true, isAiGenerated: true}`.
- **Facebook news:** image asset, `metadata.facebook: {type: "post"}`. **Facebook reel:** video, `{type: "reel"}`.
- **TikTok news (since 6 Dec, Vikash's request):** every news PNG also goes to TikTok as a photo post (image asset),
  `schedulingType: "notification"` (NOT automatic), same slot as Instagram, saved as a draft like everything else.
  Reason: TikTok's API can't attach a trending sound, so at the slot Buffer pings Vikash's phone, he opens it in TikTok,
  picks a trending sound and posts (about 30 s each). Caption: the headline in one short line + "Follow for daily cyber
  news 🛡️" + 4-5 hashtags incl. #cybernews #technews #scamalert. `metadata.tiktok: {title: <short headline, under 90
  chars>}` (no AI label: the news cards are drawn by code). If Buffer refuses an image post for TikTok, put the card in
  the manual-posting sheet instead and say so in the summary.
- **TikTok reels:** video asset, `metadata.tiktok: {title: <hook, under 90 chars>, isAiGenerated: true}`;
  caption = hook line + comment/send prompt + 5-8 hashtags incl. #techtok #learnontiktok. If no TikTok channel is
  connected yet, put the TikTok caption in the manual-posting sheet instead.
- **AI label, always:** every reel uses an AI voice (ElevenLabs) and an AI-generated mascot, and Meta requires a label
  for realistic AI audio. Instagram reels: `metadata.instagram.isAiGenerated: true`. TikTok: `isAiGenerated: true`.
  Facebook (Buffer has no AI switch for it): end the caption with the line `🤖 AI voice and AI-generated visuals.`
  and tell Vikash in the summary to tick "AI info" if Facebook asks. YouTube (manual): the sheet reminds him to set
  "Altered or synthetic content: Yes". News images are drawn by code, not AI, so they need no label.
- Buffer channel ids (organization 6b11ad8c448f94fe5de52510): Instagram 6b11af0b8541f09ecb33ac40,
  Facebook 6b11af908541f09ecb33be84; TikTok 6b1328568541f09ecb49a843 (confirm with list_channels).
Free plan: 10 scheduled posts per channel at once. If Buffer refuses, keep the rest as drafts and say so.
Tag every post with a Buffer tag `daily-YYYY-MM-DD` (create it if missing).

## 4b. YouTube (manual, by Vikash), and TikTok if it is not in Buffer yet
Do NOT schedule YouTube, and never use Metricool. Vikash uploads them himself each evening. For each reel
made today (for tomorrow), include in the final message a ready-to-paste block:
- **TikTok:** caption (hook line + comment prompt, under 150 characters) + 5-8 hashtags incl. #techtok #learnontiktok;
  remind him to switch on "AI-generated content" (AI voice + generated visuals).
- **YouTube Shorts:** title (under 60 characters, hook-first, ends with #Shorts), a 2-3 line description with the source,
  and 8-12 comma-separated tags; "Altered or synthetic content": Yes.
Plus the raw GitHub link to each MP4 so he can download it on his phone.
Also save the same blocks as `media/<reel date>/manual-posting.md` (one section per reel: MP4 link, TikTok caption +
hashtags, YouTube title, description, tags, AI-label reminders) and commit it, so he can open it any time at
`https://github.com/vikash321-sudo/securewithvikash-media/blob/main/media/<reel date>/manual-posting.md`.

## 5. Captions (house style)
News: a one-line hook with one emoji, 2-3 short lines of facts, one question to the reader ("Good move or risky? 👇"),
`Source: <outlet>`, then 5-7 hashtags (#cybersecurity #cybernews + 3-5 specific).
Reels: hook line, the fix in one line, the comment prompt, "Follow @SecureWithVikash for more 🛡️", 6-9 hashtags.
TikTok: one short line + 5-7 hashtags.

## 6. Finish
Append today's items to `log/posted.json` (`{date, kind, id, topic, headline, sources}`), commit, push.
Send Vikash one message (SendUserMessage, and PushNotification if available): "Today's pack is ready in Buffer drafts: approve by 08:30. TikTok/YouTube captions: <link to manual-posting.md>", the list of each item with its time, headline/reel title, the TikTok/YouTube blocks from 4b, and anything that failed. Also send the PNGs, the MP4s and manual-posting.md with SendUserFile so he can
preview and copy them on his phone.

## Facts to keep straight
- UK fraud reporting is **Report Fraud** (reportfraud.police.uk, 0300 123 2040) since Dec 2025; Action Fraud no
  longer exists (only cite it as the source of older statistics). Scotland: Police Scotland 101. Scam emails:
  report@phishing.gov.uk. Scam texts: 7726. Bank fraud line: 159.

## Never
Publish or schedule live; use real news photos, logos, or photos of real people; copy another outlet's wording;
state a ransomware gang's claim as fact; repeat a logged topic; give instructions that would help someone attack
(explain how attacks work at awareness level only, always ending on the defence).
