---
name: securewithvikash-daily
description: Make and queue the daily SecureWithVikash content pack (2 bright Deep Dive 3D reels: the Secure Yourself 30-day series + a scam alert, and 1 verified news carousel) as Buffer drafts for Instagram, Facebook and TikTok. Use for the daily scheduled run, or when Vikash says "make today's content", "make today's news" or "make a reel for SecureWithVikash".
---

# SecureWithVikash daily content pack

SecureWithVikash is Vikash's cybersecurity news and education brand (UK-based, plain English, aimed at ordinary
people, not experts). Every day this skill produces:

| item | how many | format | goes to |
|---|---|---|---|
| Cyber incident of the day | 1 | carousel, 4-5 slides, 1080x1350 PNG (news template cover + explainer slides + follow slide) | TikTok photo post only (since 13 Dec) |
| Reels | 2 | 1080x1920 MP4, bright Deep Dive 3D (people acting the story), 25-32 s, voiced by Miles (ElevenLabs) | Instagram reel, Facebook reel, TikTok video (YouTube by hand) |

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

`SKILL` = this folder. The reel engine is the **faceless-shorts** skill, **bright Deep Dive 3D style** (Vikash's
choice, confirmed again 5 Dec 2026 after trying a mascot poster style; the soft-bright lighting he approved that
morning). Read its SKILL.md and `styles/deep-dive/STYLE.md` before making a reel. **The look is LOCKED for 30 days
from 7 Dec 2026**: improve hooks, scripts, pacing and the mute test, not the style. The fox poster engine
(`scripts/poster.py`, `fox_reel.py`, `assets/fox/`) is parked: don't use it unless Vikash asks.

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

## 1. CYBER INCIDENT OF THE DAY (one carousel, 15:00 TikTok only since 13 Dec (was 20:00 on all three); Vikash's final format, locked)
One real incident of the last 24-48 h, explained in full in one carousel, so a normal person understands it and
knows what to do. Pick the single most useful one for ordinary UK people (a live scam campaign beats a breach; a
breach of a popular service beats an exploit). Cover tag = the category as before; add the series line
"CYBER INCIDENT OF THE DAY" (put it in the cover's `tag`, e.g. "INCIDENT OF THE DAY · DATA BREACH"). Explainer
slides, in this order: **What happened** · **How they got in** (awareness level only) · **Who's affected / what was
taken** · **What you should do now**, then the follow slide. Caption line 1: "🚨 Cyber incident of the day: …". **Find:** WebSearch the last 24-48 h of cyber news. Prefer, in order: UK stories (NCSC, UK gov, UK companies,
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
Upload all slides; in Buffer put them in order as several image assets on ONE TikTok photo post (notification
mode). **TikTok only since 13 Dec (Vikash approved): on Instagram and Facebook the carousel got ~0 reach, on TikTok
it is the best format (Hargreaves 325, Royal Mail cards 305, DoorDash 291 views).** Don't post it to Instagram or Facebook.
**QA:** open every PNG and check: headline spelled right and true to the source, nothing overlaps (label, handle,
brand mark, sticker, credit), the image matches the story, the sticker number matches the headline.

## 2. Reels (2, for tomorrow)
**The two daily reels have different jobs (Vikash, 5 Dec; modelled on @contentlab.cc and @yash.starky):**
- **Reel 1 (12:00) = SECURE YOURSELF IN 30 DAYS, Day N/30** (Vikash's series, from Mon 7 Dec 2026 = Day 1).
  Take the next unposted day from `SKILL/series-secure-yourself.md` (in order; never skip, never repeat; mark it
  posted there). Each day = ONE action the viewer can do today in under 5 minutes + the free official tool for it.
  Shape: hook (why this matters to YOU, true and specific) → SHOW the danger in 3D (people acting it) → SHOW the
  fix being done on a phone/laptop screen, step by step → "That's Day N. Tomorrow: <next day's title>" → CTA.
  Top pill every shot: `DAY N/30 · SECURE YOURSELF`. The tool's name may be said and shown (the series is a public
  checklist), but the link goes by comment-to-DM / bio, never in the caption. Add the day's tool to the top of
  `toolkit/README.md` (date, linked name, one line). Caption line 1: "Day N/30 of securing yourself: <title>".
  Not every day is a tool (Vikash, 5 Dec): a day can be a short guide, a to-do or a setting; show it being done.
  **Series reels underperform (YouTube, 8 Dec): Day 1 377 views, Day 2 "password check" 76 views in 8 h, while the
  18:00 scam stories got 1.1-1.3K in 2-3 h.** A chore ("run a check", "Day 2/30") gives a stranger no reason to stop.
  From 10 Dec every series reel opens as a SCAM MOMENT: frame 1 = the bad thing happening to a person (a stranger
  logging into their email, a "your account is locked" text, money leaving the bank) with a scammer quote or
  "Would you…?" question on screen, and only then the day's fix as the way to stop it. The `DAY N/30` pill appears
  from 3 s, not in the first frame; the YouTube title names the threat first and keeps "Day N/30" at the end.
  Each video's DM sends ONLY that video's thing (the day's tool link, or a one-page guide made for that day), never
  the whole 30-day plan.
  When Day 30 is done, tell Vikash and propose Season 2 (don't start it on your own).
- **Reel 2 (18:00) = FREE CHOICE (Vikash, 5 Dec: "can be anything, up to you")**: the strongest topic of the
  morning's trend research. Default is a SCAM ALERT that helps people protect themselves (top pill `SCAM ALERT`); it
  can also be a viral cyber story, a myth vs fact, a "what would you do" or an awareness OSINT tool (safe, legal,
  official only; never people-search or face-search). Pick whatever is most likely to be sent to a friend.
- **CTA + comment-to-DM, one per video (Vikash, 5 Dec; LinktoDM is live on Instagram):** every reel has its OWN
  keyword: one short, memorable word tied to that video (e.g. PWNED, BACKUP, SAFEWORD, PARCEL), said in the voice-over
  ("Comment PWNED and I'll send you the link") and shown big on screen in the last shot. Never reuse a keyword from
  the last 60 days (check `log/posted.json` field `dm_keyword` and `kit/dm-keywords.md`). The DM sends ONLY that
  video's deliverable: the official tool link, or, when the video is a guide / to-do, a one-page guide made the same
  morning (`toolkit/guides/<date>-<slug>.md` + PDF via google-chrome --print-to-pdf, same style as
  `toolkit/am-i-hacked.html`). Write the setup into `media/<reel date>/dm-setup.md` (one block per reel: keyword(s),
  3 public replies, DM text under 600 characters ending "Follow @securewithvikash…", button label under 20
  characters, button link) and append the keyword to `kit/dm-keywords.md`. You can't log in to LinktoDM from the
  scheduled run: in the morning message, tell Vikash the keywords and the dm-setup link, and that they must be live
  in LinktoDM before the reel's slot (he sets them up, or asks Claude in chat to do it on his laptop).
  **Any comment counts (Vikash, 6 Dec):** before the reel exists, the automation is "Any post or reel" + the keyword
  in 3-5 spellings (KEY, key, Key, keys, an emoji). Public replies must not contain any of the keywords or emojis
  (LinktoDM refuses them). Once the reel is live on Instagram, switch that automation to "a specific post or reel" =
  that reel + trigger "any word", so ANY comment on it gets the DM (Claude does this when Vikash's laptop is on, or he
  does it). Never use "any word" with "any post" (every comment on every post would get every DM).
  If `kit/config.json` has `"dm_keyword_live": false`, say "Free link in my bio" instead and skip dm-setup.md.
- **Visual identity (fixed):** bright 3D people acting the story, a series pill at the top (`DAY N/30 · SECURE
  YOURSELF` or `SCAM ALERT`), numbers as pills, captions at y 1450 with 1-2 highlighted words.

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
- **Ending (last 3 s; the comment prompt comes earlier, at ~70%):** always ask for a **follow** (never "subscribe"; one video goes to every platform): end with
  "Follow for more" and the @SecureWithVikash pill. Before it, a send prompt ("Send this to someone who…") AND the comment prompt. If
  `kit/config.json` has `"dm_keyword_live": true`, the comment prompt is the keyword: *"Comment HACKED and I'll send
  you the free 10-minute check"* (keywords and links are in `toolkit/README.md`); otherwise use an easy YES/NO or
  one-word question. Cut the last frame so it loops cleanly into the first.
- **Suspense, not a list (Vikash, 6 Dec: "it sounds like someone just reading a script, no suspense and no gap").**
  Write every reel as a tiny STORY, not facts in a row:
  1. **Open loop in the first 5 s:** promise a payoff and hold it back ("…and one tiny detail gives it away. I'll
     show you at the end."). Pay it off just before the CTA, never earlier.
  2. **A person and a moment:** "Sarah's phone buzzes at 11pm…" beats "Scammers send texts". Second person ("you")
     for the hook, a named character for the story.
  3. **Escalation with a turn:** normal → something feels off → the twist ("But it wasn't her bank.").
  4. **No drama sounds (Vikash, 7 Dec, repeated 8 Dec: "we already dropped the idea of drama sound").** No music
     drops or cut-outs, no `[pause]` silences added for effect, no slam / alarm / thud / riser / hit cues, and no
     `drop` cues in data/cues.json. Soft whoosh, pop, tock, zip and sparkle on cuts are fine. The story carries the
     suspense, not the sound.
     **EXCEPTION, 3-day sound test approved by Vikash 13 Dec: the 18:00 scam reel posted 15, 16 and 17 Dec (made on
     the 14, 15 and 16 Dec runs) gets the dramatic sound back.** In its `script.json` set `"drama": true` (a hit on
     frame 1); in `data/cues.json` add a `drop` cue (dur 0.6, hit true) just before the twist line and another just
     before the fix line, and a `riser` cue (dur 1.2) ending where the CTA starts. Everything else stays exactly as
     now: calm voice tags, length, on-screen hook, titles; the 12:00 series reel stays calm. Note "SOUND TEST" in
     that day's manual-posting.md. On 18 Dec compare YouTube views and the Instagram 3-s skip rate of those three
     reels with the calm 18:00 reels of 9-13 Dec (reviews/2026-12-13-week2.md), then go back to calm unless Vikash
     decides otherwise.
  5. **Calm voice:** start the ElevenLabs text with `[calmly]` and use `[warmly]` for the fix and CTA. Never
     `[whispers]`, `[dramatically]`, `[cautiously]` or `[pause]`. Short sentences, spoken like a friend.
  6. **Pace:** steady and clear; atempo at most 1.05 (a faster take sounds rushed). If the take runs long, cut a line.
  Read the script out loud in your head before generating: if any 3 lines in a row sound the same, rewrite one.
  Example: "[calmly] Your phone buzzes. A parcel, held at the depot. You tap the link. It looks exactly like Royal
  Mail. But look at the address bar: royal-mail-redelivery-dot-info. [warmly] Real Royal Mail never texts you a
  payment link."
- **What our own data says (7 Dec, first 9 reels).** People leave after 5-10 s of a 40 s reel (10-25% watched), and
  on TikTok it got worse over the week. The two "Would you…?" question hooks (USB stick, WhatsApp code) had the
  longest watch time and the most comments on Instagram AND TikTok. On YouTube the winners were concrete everyday UK
  scams with the scam named in the title (parking QR 1,306 views, gift cards 1,138, Christmas shop 921). So, from 9 Dec:
  1. **Frame 1 is a question on screen**, before the voice starts: big text in the top third (y 300-560, 2 lines max,
     white on a dark pill) asking the viewer something about THEM: "Would you scan this?", "Would you send this code?",
     "Is this text real?". Keep it on screen for the first 2 s. Default to a "Would you…?" or "Is this real?" hook
     for the scam alert reel; the series reel may use its own hook but still opens with on-screen text.
  2. **Name the scam and say UK** in the on-screen text, the TikTok caption and the YouTube title ("UK parking QR code
     scam", "Fake Royal Mail text UK"). People search TikTok and YouTube for scams by name.
  3. **Shorter: 25-32 s, 65-80 words.** Keep the story, the open loop and the fix, but only ONE escalation beat and
     no added pauses. Cut every line that repeats the hook.
- **Fake police call reel, YouTube Studio, first 2.5 h (7 Dec): our best start ever.** 1,152 views, 54.2% stayed to
  watch (best yet), 24 likes. It opened on the scammer's own words, "This is the police. Your bank card has been
  cloned." So a **quoted scammer line on screen in frame 1 works as well as a "Would you…?" question**: use either.
  Its weak spots, which these rules now fix:
  1. **People left around 20 s, once they understood the trick, before the fix.** The core defence line ("Real police
     never ask for cash or your card") must land by about 60% of the reel (by ~18 s in a 30 s reel), straight after
     the reveal. The open loop pays off with the reveal/twist, not with the fix; never hold the fix back to the end.
  2. **The comment prompt came at 35 s, when most viewers had gone: 1 comment.** Put the spoken comment prompt at
     ~70% of the reel, and keep the last 3 s for "Follow for more" + the loop.
  3. **Spoken "Comment X and I'll send you…" stays (Vikash, 7 Dec).** LinktoDM answers it on Instagram; on YouTube,
     TikTok and Facebook Vikash replies by hand while volume is low. In the manual-posting sheet, give him a ready
     reply per platform: YouTube "The free guide is in the description 👆" (links in YouTube comments often get held
     as spam); Facebook the guide link; TikTok the one-line fix itself (TikTok comment links aren't clickable).
- **Length:** 25-32 s (was 28-40 s until 8 Dec). (TikTok Creator Rewards only pays for videos over 1 minute and needs 10k followers; we
  switch one reel a day to 61-70 s once we are close to 10k AND the ElevenLabs plan has room. Not yet.)
- **Music:** `"music": "cyber"` (the SecureWithVikash pulse; it ducks under the voice; no hook hit and no riser
  since 8 Dec). Copy `SKILL/reel-kit/tools/mix.py` over the project's `tools/mix.py` before mixing.
- **Credits:** the ElevenLabs Starter plan is 40,000 credits a month, about 2 reels a day. Never generate a voice
  twice for the same reel unless the first one is unusable, and never generate music or sound effects with ElevenLabs.
**Topic:** pick by TOMORROW's weekday (UK time), from the theme list; never a topic in the log.
Mon scam alert · Tue "how hackers do X" · Wed myth vs fact · Thu one quick fix (2FA, updates, password manager,
backups) · Fri "what would you do if…" · Sat the week's biggest news, explained · Sun answer a common question.
**Script:** 65-80 words (25-32 s), spoken like a friend. Hook in the first line (a surprising claim or a question
about *you*), one escalating step (two at most), one clear fix, and end with a call to action: a comment prompt that is easy to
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
   Better timing (6 Dec): `creative_get_flow_run_status` returns per-word timestamps; take each line's first-word start and
   last-word end and run `python3 SKILL/scripts/el_align.py <project> <tempo> '[[s,e],...]'` instead of vo_lines.py. If the take
   is over 32 s, speed it up slightly with `ffmpeg -af atempo=1.02-1.05` (or cut a line) (pass the same tempo). 2D overlays (series pill,
   phone mock-up, laptop-screen card, comment card, tick/cross rows, stamps) are in `SKILL/reel-kit/deep-dive/core/ui2d.js`;
   laptop screens are unreadable in 3D close-ups in 9:16, so show them as a 2D screen card over an over-the-shoulder shot.
Fallback if ElevenLabs is unreachable or out of credits (likely at the end of a month): use the free local Kokoro
voice from the faceless-shorts skill with a British male voice (`bm_george`, else `bm_lewis`), via
`SKILL/scripts/voice.py <proj>`, then time it with vo_lines.py as usual. If Kokoro cannot be installed either, skip the
reel. Either way, say clearly in the summary which voice each reel used.
**Show, don't just tell (Vikash's rule, 5 Dec): the visuals must explain the story on their own.** Mute test:
with the sound off, a viewer should still understand what happened from the pictures alone. Every line of the script
gets a picture of exactly that action or fact (the stick is picked up, the file opens, the screen turns red, the keys
type by themselves, the stick is handed in), every number appears on screen as a pill or counter, every "how it
works" step is shown (x-ray into the device, data moving, a fake page next to the real one). Never a generic shot
under a specific line, never a shot that only "sets the mood". When planning, write the shot list as "line → what we
SEE happen" and reject any line whose picture doesn't show its meaning.
**Look (Vikash's rule, 5 Dec):** the lighting follows the story. Default: bright, pleasant, real-looking daylight or
warm indoor light. When the story needs it (a break-in at night, a scammer's room, a power cut, a tense moment), a
scene can go darker or moody, as long as everything stays clearly visible and it suits that moment; never dark just
for "cyber" style. Show **people acting the story** (the student finds the stick, picks it up, plugs it into a laptop, hands
it in), in real places: campus, office, kitchen, high street, café, bus stop, car park by day, living room. The
invisible part (malware, data leaving, a fake login) is shown as the Deep Dive "x-ray": the device turns into cyan
glass with a red glowing threat inside, then back to the real world. Red = danger, green = safe. Camera always moves;
new shot every 1.5-3 s; numbers as pills at y 330; captions at y 1450 (4:5-safe). Lighting (Vikash, 5 Dec): bright and clearly
visible but NOT washed out ("like a flashlight"): use the example's looks as they are (outdoor `exposure: 0.9`,
bloom 0.1; indoor `exposure: 0.92`, bloom 0.15), and keep the sky blue and the ground textured, never white haze.
**Build:** `bash <faceless-shorts>/scripts/new_video.sh deep-dive <name>`, then copy `SKILL/reel-kit/deep-dive/core/*.js`
into `src/core/` (`cyber.js`: `campus(E)` sunny quad with paths, brick buildings, trees, benches, lamp posts and
scattered sticks; `studyRoom(E)` bright room with a desk, window, shelves and a live `laptop()` (canvas screen via
`.draw(fn)`, keys via `.press(set)`, `.portPos()`); `usbStick()`, `backpack()`, `xrayUsb(xmat)`; `captions.js` = y 1450).
Use `SKILL/reel-kit/deep-dive/example/shots-usb-campus.js` as the model: it wraps `add()` so `out()/inside()` call
`blit()` after every render (without blit the frame is black), seats a `Human` at a desk, holds props in a hand
(`hero.arm.R.el.add(stick)` at `[0, -0.37, 0.05]`), walks people (`walkPose`), draws laptop screens (explorer, photos,
red "compromised", self-typing terminal) and puts the stick on screen above the caption zone. New topics need new
sets: build them in `cyber.js` the same way (sdf clay props, canvas textures, `lightRig` with a warm sun) and keep
them; commit new sets back to `SKILL/reel-kit/deep-dive/core/` so the library grows. Last shot: wide, the hero walks
away, pill `@SecureWithVikash`.
**Render:** `node tools/capture.mjs check` → `cues` → `py tools/mix.py .` → QA sheet (`sheet review/all.jpg 1 8` with
`SOFTWARE_GL=1 QS='&res=0.5&aa=0&shadow=1024'`) and fix everything the faceless-shorts QA list catches → final video with the **high-quality renderer** (`SKILL/reel-kit/tools/render_hq.sh`: res 0.85, anti-aliasing,
2048 shadows, the SecureWithVikash colour grade). `bash render_hq.sh <proj> count` gives the number of 12 s segments;
render them **two at a time in parallel** in one foreground command with a 600000 ms timeout
(`bash render_hq.sh <proj> seg 0 & bash render_hq.sh <proj> seg 1 & wait`, ~6 min per pair), then
`bash render_hq.sh <proj> final renders/final.mp4`. About 20 min per reel. Look at a final contact sheet of the MP4 before using it.

**Two fixes to make after every new_video.sh (16 Dec):** (1) set `const fade = 1` in `src/main.js`, or frame 1 is black instead of the hook;
(2) `screen(vec3, cam)` is not exported by look2d.js: define it in shots.js (a missing import makes `capture.mjs check` hang).

**Shared helpers (17 Dec):** `deep-dive/core/reelkit.js` now exports `V3, lerpV, DARK, rr, hookCard, fitCard, screenCard, finger, longHair, walkPose, sit, screen`:
import them instead of pasting them into every shots.js. `cyber.js` gained `router3d(xmat?)` (home router, also as x-ray glass) and `shopTill(E)`
(shop with a card terminal). ElevenLabs returns exact word times: write them straight into data/words.json + lines.json. Carousel explainer slides hold 3 points
of about 18 words; a 4th runs into the footer.
**Sound test is finished (reels of 15-17 Dec): reels are calm again from 18 Dec. The 18 Dec run still does the comparison described in section 2.**

**More shared sets (21 Dec):** `cyber.js` gained `bicycle(col)`, `suitcase(col)`, `airport(E)` (departures hall; `.board(fn)`, hide it with `.boardGroup.visible = false`
behind pills, dark on dark is unreadable) and `station(E)` (platform + unbranded high-speed train, for travel news stills). Phone-to-ear pose and the headset are in
`examples/reel-fake-helpline.shots.js`. `commentCard` now shrinks long keywords to fit. Openverse throttled this workspace on 21 Dec (about 7 h), so that cover used a 3D still.

**Captions with web addresses (27 Dec):** `deep-dive/core/captions.js` now matches a caption chunk that starts with an address
(`*relay.firefox.com`, `*report@phishing.gov.uk`) by its first part, so it lands on the spoken word "relay" / "report". Copy it over
the project's `src/core/captions.js` with the other core files.

**New Year's Eve set (28 Dec):** `cyber.js` gained `eventGate(E)` (evening event lane with crowd barriers, ENTRY arch, string lights, ticket-check
post, lit skyline; call `.fireworks(t)` every frame for the bursts). Good for any ticket, concert or event story.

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
| 12:00 | reel 1 (tomorrow): Secure Yourself, Day N/30 |
| 18:00 | reel 2 (tomorrow): evening reel (scam alert by default) |
| 15:00 | Cyber Incident of the Day carousel (today), TikTok only (moved from 20:00 on 13 Dec) |
| 20:00 | Vikash's FACE video (Mon-Fri, recorded and edited by him; posted from media/face/, no AI label). If
|       | `media/face/youtube-packages.md` has a block for that day, copy it into the day's manual-posting.md as a
|       | third YouTube block ("Altered or synthetic content" = No). |

(Slots changed 6 Dec from Metricool's TikTok audience data: weekday peaks are 10:00, 12:00 and 18:00; 20:00 is about
30% lower than 18:00. Reels take the peaks, the carousel takes 20:00.)

Per channel:
- **Instagram news:** image asset (altText = the headline), `metadata.instagram: {type: "post", shouldShareToFeed: true}`.
- **Instagram reel:** video asset, `metadata.instagram: {type: "reel", shouldShareToFeed: true, isAiGenerated: true}`.
- **Facebook news:** image asset, `metadata.facebook: {type: "post"}`. **Facebook reel:** video, `{type: "reel"}`.
- **Facebook caption is its own text, not the Instagram one (from 8 Dec).** Facebook's audience is older (parents,
  grandparents) and it pays per engagement, so write it for them: plain words, no jargon, the one action to take in the
  caption itself, and end with a share line like "Share this with your mum, dad or nan before a scammer calls them."
  No "Comment X and I'll DM you" line: comment-to-DM (LinktoDM) runs on Instagram only, so on Facebook it is a broken
  promise. If there is a guide or link, write "Free guide: <link>" in the caption instead. 2-3 hashtags at most.
  Keep the AI label line at the end.
- **TikTok news (since 6 Dec, Vikash's request):** every news PNG also goes to TikTok as a photo post (image asset),
  `schedulingType: "notification"` (NOT automatic), same slot as Instagram, saved as a draft like everything else.
  Reason: TikTok's API can't attach a trending sound, so at the slot Buffer pings Vikash's phone, he opens it in TikTok,
  picks a trending sound and posts (about 30 s each). Caption: the headline in one short line + "Follow for daily cyber
  news 🛡️" + 4-5 hashtags incl. #cybernews #technews #scamalert. `metadata.tiktok: {title: <short headline, under 90
  chars>}` (no AI label: the news cards are drawn by code). If Buffer refuses an image post for TikTok, put the card in
  the manual-posting sheet instead and say so in the summary.
- **TikTok reels:** video asset, `metadata.tiktok: {title: <hook, under 90 chars>, isAiGenerated: true}`;
  caption = hook line that names the scam and says UK (searchable: "UK parking QR code scam") + comment/send prompt
  + 5-8 hashtags incl. #techtok #learnontiktok #ukscams. If no TikTok channel is
  connected yet, put the TikTok caption in the manual-posting sheet instead.
- **AI label, always:** every reel uses an AI voice (ElevenLabs) and generated 3D visuals, and Meta requires a label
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
- **YouTube descriptions must not contain "<" or ">"** (YouTube rejects angled brackets): write menu paths with "→" (Settings → Account → Two-step verification).
- **YouTube Shorts (main platform, 5-10x our Instagram/TikTok views as of 7 Dec):** put this block FIRST in the sheet.
  Title names the concrete scam in plain words, like the winners "The parking QR code scam" and "Why scammers want gift
  cards" (under 60 characters, ends with #Shorts; no vague topic titles). A 2-3 line description with the source, and
  8-12 comma-separated tags; "Altered or synthetic content": Yes. Remind him of the upload time (12:00 / 18:00).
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
Send Vikash one message (SendUserMessage, and PushNotification if available): "Today's pack is ready in Buffer drafts: approve by 08:30. TikTok/YouTube captions: <link to manual-posting.md>", the list of each item with its time, headline/reel title, the TikTok/YouTube blocks from 4b, a one-line Facebook reminder ("After 18:00: share tonight's scam reel from the Page into 2 groups from kit/facebook-groups.md, rotating, and reply to every comment"), and anything that failed. Also send the PNGs, the MP4s and manual-posting.md with SendUserFile so he can
preview and copy them on his phone.

## Facts to keep straight
- UK fraud reporting is **Report Fraud** (reportfraud.police.uk, 0300 123 2040) since Dec 2025; Action Fraud no
  longer exists (only cite it as the source of older statistics). Scotland: Police Scotland 101. Scam emails:
  report@phishing.gov.uk. Scam texts: 7726. Bank fraud line: 159.

## Never
Publish or schedule live; use real news photos, logos, or photos of real people; copy another outlet's wording;
state a ransomware gang's claim as fact; repeat a logged topic; give instructions that would help someone attack
(explain how attacks work at awareness level only, always ending on the defence).
