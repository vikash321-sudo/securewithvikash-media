---
name: securewithvikash-daily
description: Make and queue the daily SecureWithVikash content pack (4-5 verified cyber news posts + 2 Night File 3D reels) as Buffer drafts for Instagram, Facebook and TikTok. Use for the daily scheduled run, or when Vikash says "make today's content", "make today's news" or "make a reel for SecureWithVikash".
---

# SecureWithVikash daily content pack

SecureWithVikash is Vikash's cybersecurity news and education brand (UK-based, plain English, aimed at ordinary
people, not experts). Every day this skill produces:

| item | how many | format | goes to |
|---|---|---|---|
| News posts | 4-5 | 1080x1350 PNG (news template) | Instagram feed post, Facebook post |
| Reels | 2 | 1080x1920 MP4, Night File 3D, ~30-40 s | Instagram reel, Facebook reel, TikTok |

Everything lands in **Buffer as drafts**. Vikash reviews them in the Buffer app and taps "Add to queue".
**Never publish or schedule live yourself**: always `saveToDraft: true`, never `mode: shareNow`. Publishing under his
name needs his tap on the day, and a scheduled run cannot give that.

`SKILL` = this folder. The reel engine is the **faceless-shorts** skill (Night File 3D style). Read its SKILL.md and
`styles/night-file/STYLE.md` before making a reel.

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

## 1. News posts (4-5)
**Find:** WebSearch the last 24-48 h of cyber news. Prefer, in order: UK stories (NCSC, UK gov, UK companies,
councils, NHS), things ordinary people can act on (app/phone updates, scams, breaches of popular services), then big
global incidents. Skip vendor marketing, tiny CVEs, and anything only experts care about.
**Verify:** fetch at least one reliable article per story (BBC, The Register, BleepingComputer, SecurityWeek, The
Record, Reuters, official .gov.uk/ncsc.gov.uk, the company's own statement). Ransomware *claims* are claims: say
"claims" unless the company confirmed. Note the source for the caption.
**Write the headline:** your own words, 20-32 words, one or two sentences, plain English, no hype words ("shocking",
"massive"), facts only, a number if there is one. End with an action when there is one ("Update your phone").
**Make the image** (never use news photos, logos or photos of real people; everything is drawn in our 3D style):
copy the faceless-shorts Night File example into a stills project, replace `src/core/{kit,sets3d,captions}.js` with
`SKILL/reel-kit/core/*`, and write one still per story in `src/shots.js` following
`SKILL/reel-kit/examples/news-stills.shots.js` (fake 1-second timing per story: lines.json + empty words.json).
Scene library: red server room (breach/ransomware) · red hacker at his monitor (attack) · "you" at a laptop with a
custom screen message (outage, scam page, login) · phone with a custom screen (app/OS update, SMS scam, 2FA) · case
wall with labelled polaroids (many victims) · a 2D card/note with a stamp (ransom note, letter, email).
Keep the important part between y 460 and 1340 (that band is cropped). Render with
`SOFTWARE_GL=1 QS='&res=1&aa=0&shadow=2048' node tools/capture.mjs frames review/s "0.5,1.5,..."`.
**Compose:** write `posts.json` like `SKILL/references/example-posts.json` (id, image, crop_y 460, tag e.g. UK /
DATA BREACH / ANDROID / SCAM ALERT, date "4 DEC 2026", headline) and run
`python3 SKILL/scripts/make_post.py posts.json out/`.
**QA:** open every PNG and check: headline spelled right and true to the source, nothing overlaps (label, handle,
brand mark), the image matches the story.

## 2. Reels (2)
**Topic:** pick by weekday (UK time), from the theme list; never a topic in the log.
Mon scam alert · Tue "how hackers do X" · Wed myth vs fact · Thu one quick fix (2FA, updates, password manager,
backups) · Fri "what would you do if…" · Sat the week's biggest news, explained · Sun answer a common question.
**Script:** 85-100 words (30-40 s), spoken like a friend. Hook in the first line (a surprising claim or a question
about *you*), 2-3 escalating steps, one clear fix, and end with a call to action: a comment prompt that is easy to
answer ("Comment 'pwned' or 'safe'") and/or "Follow for more." Every number checked against a source and listed
in script.json "sources". Numbers written as words.
**Voice:** built-in Kokoro `bm_george` (UK male, documentary), `speed` 1.0, music `"tension"`.
**Build:** `bash <faceless-shorts>/scripts/new_video.sh night-file <name>`, then copy `SKILL/reel-kit/core/*.js` over
`src/core/` (adds the desk room, server room, car park with a USB stick, cyber inserts: usbStick, stamp, pwField, emailCard, loginCard, pwCard, phone,
dumpSheet, searchCard, commentCard, followCard; and the `{word}` caption anchor). Use the two example reels in
`SKILL/reel-kit/examples/` as the model for shots and script.json. Red = the hacker (glows red); "you" = dark witness.
4:5-safe layout always: captions at y 1450 (already set in kit.js), top text at y ≥ 330, nothing important below
y 1520 or above y 230. Last shot: `K.followCard` with @SecureWithVikash.
**Render:** `node tools/capture.mjs check` → `cues` → `py tools/mix.py .` → QA sheet (`sheet review/all.jpg 1 8` with
`SOFTWARE_GL=1 QS='&res=0.5&aa=0&shadow=1024'`) and fix everything the faceless-shorts QA list catches → video with
`SOFTWARE_GL=1 QS='&res=0.6&aa=0&shadow=1024' FPS=24` (~8 min per reel; run each in the foreground with a 600000 ms
timeout). Look at a final contact sheet of the MP4 before using it.

## 3. Upload the files
Copy into the media repo as `media/YYYY-MM-DD/<id>.png|mp4` (plus `<id>-cover.jpg` for reels), commit
"content YYYY-MM-DD", push. Public URL: `https://raw.githubusercontent.com/<user>/securewithvikash-media/main/<path>`.
Check every URL with `curl -sSI` (200 and the right content-type) before giving it to Buffer.
Delete `media/` folders older than 14 days in the same commit (Buffer has copied them by then).

## 4. Buffer drafts
`get_account` (organization "My organization", timezone Europe/London; use its currentTime for dates) →
`list_channels` (Instagram, Facebook, TikTok). For each item create a post with `saveToDraft: true`,
`schedulingType: "automatic"`, `mode: "customScheduled"`, `dueAt` = the slot below for **tomorrow** (or today if
the slot is still 2+ hours away), with the UK offset.

| slot (UK) | item |
|---|---|
| 08:00 | news 1 |
| 12:00 | reel 1 |
| 15:00 | news 2 |
| 18:00 | news 3 |
| 20:00 | reel 2 |
| 21:30 | news 4 (+ news 5 at 10:00 if there is a fifth) |

Per channel:
- **Instagram news:** image asset (altText = the headline), `metadata.instagram: {type: "post", shouldShareToFeed: true}`.
- **Instagram reel:** video asset, `metadata.instagram: {type: "reel", shouldShareToFeed: true}`.
- **Facebook news:** image asset, `metadata.facebook: {type: "post"}`. **Facebook reel:** video, `{type: "reel"}`.
- **TikTok:** reels only (video asset, `metadata.tiktok.title` = the hook line). No news posts on TikTok.
Free plan: 10 scheduled posts per channel at once. If Buffer refuses, keep the rest as drafts and say so.
Tag every post with a Buffer tag `daily-YYYY-MM-DD` (create it if missing).

## 5. Captions (house style)
News: a one-line hook with one emoji, 2-3 short lines of facts, one question to the reader ("Good move or risky? 👇"),
`Source: <outlet>`, then 5-7 hashtags (#cybersecurity #cybernews + 3-5 specific).
Reels: hook line, the fix in one line, the comment prompt, "Follow @SecureWithVikash for more 🛡️", 6-9 hashtags.
TikTok: one short line + 5-7 hashtags.

## 6. Finish
Append today's items to `log/posted.json` (`{date, kind, id, topic, headline, sources}`), commit, push.
Send Vikash one message (SendUserMessage, and PushNotification if available): how many drafts are waiting in
Buffer, each headline and reel title, anything that failed. Also send the PNGs and MP4s with SendUserFile so he can
preview on his phone.

## Never
Publish or schedule live; use real news photos, logos, or photos of real people; copy another outlet's wording;
state a ransomware gang's claim as fact; repeat a logged topic; give instructions that would help someone attack
(explain how attacks work at awareness level only, always ending on the defence).
