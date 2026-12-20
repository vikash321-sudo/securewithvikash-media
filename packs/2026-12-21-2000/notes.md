# Edit notes: AI PIN face video v2 (pack 2026-12-21-2000)

- v2 re-edit of Vikash's higher-quality original (original-1080.mp4, 720x1280). Replaces v1, which was cut from the
  nine low-res raw clips (still in git history, commit f992d7d).
- Final: final.mp4, 1080x1920, 30 fps, H.264 + AAC 48 kHz stereo, 32.4 s, -14 LUFS.
- Style matches the 14-17 Dec face videos: full-frame hook with a big caption on frame 1, navy split layout with a
  graphic card, word-by-word captions (active word blue) and the face in a glowing rounded box, then full frame for
  the CTA, ending on the "One scam a day · Follow" chip.
- Added this time: music bed under the voice, whooshes on every layout change, pops on reveals, ticks on the
  4-in-10 tiles, a ding on Follow. Music and sounds are generated in code (original, royalty-free). If Vikash has
  a music track he used on the earlier videos, send it and it can be swapped in; it's a 2-minute change.
- Ending: follow + share only. No "Tomorrow" teaser (Vikash, 20 Dec).
- Kept Vikash's "Guess what?" from his cut. Pauses tightened and sped up 1.12x: his cut was 38.6 s, final is 32.4 s,
  inside the 25-32 s target from shoot-1 lessons (rounded).
- Last phrase captioned "to understand one scam a day" (transcript: "to understand a one is camera day"). Worth a quick listen.
- Comment keyword PIN: the one-page "full list" guide is not made yet.
- No ChatGPT or Astra mentioned anywhere.
- Rebuild: tools/ has edl2.py (cut list), cut2.py (cut + voice), render2.py (graphics, needs Poppins from kit/fonts),
  audio.py (music + SFX), and the timeline/cue files.
