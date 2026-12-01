# Changelog

Versions follow [semver](https://semver.org/). The version lives in
`site/js/core/version.js`; every release needs an entry here (CI checks it). Each
deploy also carries a build id (commit hash), shown next to the version in the app.

## [0.1.21] — 2026-12-01 — Main features tested offline

Nothing changes on screen. The browser tests' offline check now uses the language switch and the Arcade and sound check pages once online, then again with the network off, so it checks that the main features work offline and not only that the pages open. Takes concatn8-modules 0.1.9's copy of the tests.

## [0.1.20] — 2026-12-01 — Deploy after a tested release

Nothing changes on screen. 0.1.19 reached master but didn't deploy: when the browser tests were skipped because development had already passed the same code, GitHub skipped the deploy job too. The deploy job now runs whenever the build succeeds. This release deploys 0.1.19's changes.

## [0.1.19] — 2026-12-01 — Browser tests once per change

Nothing changes on screen. The browser tests now run once per change instead of on every pull request and push, which roughly halves their CI minutes: on every push to development, and on master only for code that hasn't already passed them on development, so every release is still tested before it deploys. Pull requests skip them. Takes concatn8-modules 0.1.7's copy of the tests.

## [0.1.18] — 2026-12-01 — Browser tests

Nothing changes on screen. Every push and pull request now checks Shaberi in Chromium, Chrome, Edge, Firefox and WebKit (the engine in Safari), at desktop size and as an Android phone and an iPhone, and a deploy only goes out when they pass. Real Safari runs once a week on macOS.

### Added

- The concatn8 browser tests (concatn8-modules 0.1.6's `browsers` module), copied into
  `tests/c8/browsers/`, with Shaberi's pages and steps in `tests/browsers.json`. They
  cover all three pages: the home screen, the arcade cabinets and the sound check, and the language switch. The microphone itself stays on the by-hand checklist. Every page must also open offline after one visit, and the manifest must meet the install rules.
- A `browsers` job in the deploy workflow, which the build needs, and a weekly
  `safari.yml` for real Safari.

### Changed

- `tools/check-copy.sh` refreshed from concatn8-modules 0.1.6: it ignores the browser
  tests' installed `node_modules`. CI checks `tests/c8` too.

## [0.1.17] — 2026-12-01 — Shared service worker

### Changed

- `site/sw.js` now loads the service worker the other concatn8 apps share
  (concatn8-modules 0.1.4's `sw` module, `js/c8/sw/core.js`) and only names Shaberi's
  cache. It works the same: network first, offline from the cache. Nothing changes on
  screen.

## [0.1.16] — 2026-12-01 — Shared web core

### Changed

- **Shared code:** language and theme preferences, the install prompt and service worker,
  and small helpers now come from concatn8-modules (web-core 0.1.0, copied into
  `site/js/c8/`), the same code Reibun and Avalon use. Shaberi's colours and icons stay its
  own. Nothing changes on screen, and your language and theme choices carry over.

### Build

- Deploys are stamped by `bh static stamp` from build-helpers 0.1.2 instead of this
  repository's own `tools/stamp-deploy.sh`, which is gone. The deployed files are the same.

## [0.1.15] — 2026-11-29 — concatn8 app picker

### Added
- **App picker,** in the header next to the language button. The footer's sister-app
  links now include Avalon too.
  Behind the concatn8 badge (C+8) in the header, a menu lists every concatn8 app
  (Avalon, Reibun, Kanji Nexus, Shaberi) with its emblem and a one-line description,
  marks the one you're in, and links to concatn8.com. It stays in the header on phones,
  and works with the keyboard (arrow keys, Escape). The picker is loaded from
  concatn8.com, so changes to it reach all four apps without releasing them; the
  bundled copy (`site/js/core/concatn8-apps.js`) shows at once and covers being
  offline, and the service worker keeps the last hosted copy for installed apps.

## [0.1.14] — 2026-11-28 — New emblem

### Changed
- **New emblem,** part of a shared look across the concatn8 language tools: a raised
  speech bubble holding a voice waveform, with a gold pitch-accent line and a gold
  sparkle, on a rose tile. `icon.svg` is the detailed version (app icons); the new
  `favicon.svg` is a simplified cut for the browser tab and the header badge. PNG icons
  regenerated.

## [0.1.13] — 2026-11-28 — Answers aren't cut off

### Fixed
- **瞬間しゃべり's アクセント rounds often counted you wrong before you'd said
  anything.** Any brief sound (the pop of the microphone switching on, a tap, the end of
  the last round's sound effect) was taken as the start of your answer, and 0.45 s of
  quiet after it ended the recording. Now a sound only counts as speech once it has
  lasted 0.15 s, the first 0.25 s after the mic opens is ignored, and short blips are
  forgotten. The same applies to practice and on-device-checked answers.

## [0.1.12] — 2026-11-28 — Faster on-device check

### Fixed
- **The on-device check timed out in 瞬間しゃべり.** It ran the speech model's audio
  encoder (the slow part) once for every candidate answer, about a dozen per round:
  roughly 12 seconds in a desktop browser and far longer on a phone. It now encodes
  your recording once and compares every candidate against that, with identical
  results: about 1.8 seconds for a whole round's candidates in a desktop browser.
  Word scoring in practice gets faster the same way.
- **The fuse kept burning while your answer was being checked**, so even a quick check
  looked like running out of time. The clock now stops as soon as you've answered,
  「確認中…」 shows while it's checked, and if a check ever takes more than 8 seconds
  the round doesn't count rather than costing a life.

## [0.1.11] — 2026-11-28 — Natural voices, quick Groove

### Changed
- **The model voices sound natural again.** Since 0.1.3 every recording had its pitch
  flattened into textbook high/low steps and was re-timed to an exact pace, which made
  both voices stiff. Now they're VOICEVOX as is: only the accent and the particle
  reading (は → わ) come from our data. The speed levels use VOICEVOX's own speed
  setting (×0.85, as is, ×1.12, ×1.25), shown as "speed ×…" under the speed buttons.
  Your pitch is still scored against the recording itself, so the scoring follows the
  natural melody; the graph still shows the dictionary accent.

### Fixed
- **相づちグルーヴ made you wait up to three seconds to answer** at はやめ and ネイティブ:
  0.1.10 gave each line two bars there. Every turn is one 4-beat bar again at every
  tempo (the line from beat 1, your answer on beat 4), so the back-and-forth stays quick.
  At the fast tempos the friend talks faster to fit (most lines need no speed-up; the
  longest is ×1.48 at ネイティブ).

## [0.1.10] — 2026-11-28 — Playtest fixes

### Fixed
- **は sounded like "ha"** in 「今日はいい天気ですね」 and 「駅はどこですか」. The model
  recordings now say the particles は and へ as わ and え (both voices, every speed).
- **瞬間しゃべり stuck on 「音声認識のエラー（network）」.** That error means the browser's
  speech recognition can't reach its server (always in Brave, and in Chrome when
  offline). The game now stops retrying straight away, doesn't count the round, and,
  if the on-device check is on, uses it for the reply and counting rounds: it records
  your answer and checks whether it's closer to the right answer than to any other.
  Without it, a clear message explains how to turn it on.
- **The live pitch line was jumpy and laggy.** It now takes a reading every 10 ms
  instead of every 43 ms, smooths out one-off misreads, starts from your usual pitch
  (remembered from your last attempt), and spans the graph the way the scored curve
  does, so it no longer jumps when the result appears.
- **Stray marks on the scored pitch curve** (and the pitch score they affected):
  readings far outside your voice's range and specks shorter than 60 ms are dropped.

### Changed
- **相づちグルーヴ keeps a steady 4-beat feel** at every tempo: the count-in and bars are
  always 4 beats. At はやめ and ネイティブ each turn spans two bars (you answer on the
  4th beat of the second) instead of using 5-beat bars.
- **相づちグルーヴ has six stories** (the cat on the train, a café treat, a rainy day,
  tomorrow's test, the mountain monkey, the new job), picked at random and never the
  same one twice in a row. The story's title shows when the scored part starts.
- The しゃべり logo at the top left now goes back to the home screen.

## [0.1.9] — 2026-11-27 — Earbuds stay earbuds; Groove tempos

### Fixed
- **Bluetooth earbuds went silent after a practice run**, even for other pages, until
  Bluetooth was restarted. With earbuds connected, the default microphone is the
  earbuds' own, and using it puts them into call mode, which could get stuck. Shaberi
  now records with the phone's own microphone whenever a Bluetooth microphone is
  present (better quality for pitch, too), and doesn't use the browser's speech
  recognition in practice or 瞬間しゃべり then (it would use the earbuds' mic). Use the
  on-device word check for words. The sound check explains how to recover if earbuds
  are already stuck (turn Bluetooth off and on).

### Added
- **相づちグルーヴ tempos:** ゆっくり 84 · ふつう 100 · はやめ 116 · ネイティブ 132 BPM,
  with points ×1 to ×2. The first two are open; 80+ on your fastest open tempo opens
  the next. Faster tempos have tighter timing windows (a share of the beat) and the
  friend speaks a little faster; the two fastest use 5-beat bars (4·3·2·1·いま！) so
  the lines still fit at a natural speaking speed. Each tempo has its own recordings
  and best score. ふつう is the new default.

## [0.1.8] — 2026-11-27 — Words on any device

### Added
- **Word scoring on the device itself** (home screen card, optional one-time download
  of about 50 MB). A small speech model (Whisper tiny) checks your recording right on
  the phone, so words are scored in any browser, Android and Brave included, and
  your voice never leaves the device. Because Shaberi knows the phrase you're
  practising, it asks "how close is this to the expected phrase?" rather than
  transcribing freely, which is far more reliable: in tests, right phrases scored
  79–100 and wrong phrases 0. When it's on, the browser's own speech recognition
  isn't used in practice (which is what clashed with the pitch recording on
  Android).

## [0.1.7] — 2026-11-27 — Friendlier arcade

### Changed
- **相づちグルーヴ, rebuilt for learners:**
  - Real voices: 春日部つむぎ tells the story, 剣崎雌雄 demonstrates each aizuchi.
  - Every line comes twice: first the model answers (お手本), then it's your turn,
    with a 「3・2・1・いま！」 countdown on screen.
  - Slower (84 BPM) with much wider timing windows: ±0.1 s for ぴったり, ±0.2 s
    for いいね, up to ±0.35 s.
  - Shorter story lines spoken at natural speed, a step-by-step how-to on the
    start screen, and a note that Bluetooth earbuds may go silent (the mic stays
    on for the whole song).
- **瞬間しゃべり, easier to start:** 7 seconds per round at first (never under 4),
  and a hint with the answer appears partway through each round.

### Fixed
- **瞬間しゃべり didn't hear you on Android.** Speech recognition there needs the
  microphone to itself, and the game was holding it. The mic now opens only for
  accent rounds. A new indicator shows 「聞いています…」, then 「声が聞こえています！」
  as soon as a voice is detected, or an error if recognition can't start.

## [0.1.6] — 2026-11-27 — Earbuds and friendlier pitch

### Fixed
- **No model voice through Bluetooth earbuds.** While a page holds the microphone,
  Android switches earbuds into call mode and ordinary playback stops reaching them.
  The microphone is now opened only while you're recording (「準備中…」 shows while it
  starts) and released straight after, so the model always plays with it closed. The
  arcade also lets go of it when a game ends.
- **Pitch scoring was too strict.** It now compares the shape of your pitch with the
  model recording's: your attempt is lined up with the model by time-warping (so your
  syllables needn't be evenly timed) and scored on rising and falling where the accent
  does (60%) and on how closely your pitch follows the model's shape (40%). A rise or
  fall now counts fully at 1 semitone instead of 1.5, and partly even when slight.
  The warping is kept narrow, so it can't bend a wrong accent into a right one.
- **Rhythm alone could give an S** when pitch couldn't be heard (e.g. a Bluetooth
  call microphone) and words weren't available. Such scores are now capped at 60,
  with a note saying why.

### Changed
- Your pitch curve on the graph is drawn lined up under the model's syllables.
- Each recording now carries its pitch curve and syllable timings for scoring.

## [0.1.5] — 2026-11-27 — Fairer timing

### Fixed
- **Short phrases scored 0 for rhythm and pitch** when a stray sound (a tap, a breath,
  an earbud crackle) landed before or after the speech: the app measured from the first
  loud sound to the last, so one blip stretched "your speech" to several times its
  length. It now finds the main burst of speech and leaves small isolated sounds out;
  a real pause mid-phrase is still counted and flagged.

### Added
- **▶ 自分の声 / ▶ お手本** on the result card: play back exactly what the microphone
  recorded, and the model again, to compare.
- **くわしく (Details)** on the result card: recording and speech length, the model's
  length, the ratio, pauses, your pitch and which microphone was used.

### Changed
- The model recordings' rhythm targets are now measured on the final files the app
  plays, with the same speech detection as your voice.

## [0.1.4] — 2026-11-27 — Speed levels

### Added
- **「速すぎる」/「遅すぎる」 buttons** under the practice controls. They slow the model
  voice down or speed it up a step and play it again. Four levels, remembered:
  ゆっくり (6 morae/s), ふつう (7), はやめ (8) and ネイティブ (9).
- **Faster pays more:** a phrase's points are ×0.8, ×1, ×1.25 or ×1.5 by speed (shown
  on the result card and in the Next button's points).
- **Faster is stricter:** the rhythm check's full-marks window narrows with speed,
  from 0.75–1.45× the model's time at ゆっくり to 0.9–1.12× at ネイティブ, and the
  score falls off faster outside it. If you're too slow for the level, the result
  suggests slowing the model down.

- **サウンドチェック (sound check):** linked from the home screen as 「音が聞こえない？」.
  It plays test sounds through each way the app makes sound, with and without the
  microphone on, plus a left/right test, and builds a copyable report with your
  answers and the device's audio details.

### Fixed
- **No model voice through Bluetooth earbuds on some Android phones** (reported with
  one earbud in). The voice now plays like music apps do (an ordinary media player)
  instead of through the microphone's audio session, which falls back to the old
  route, then to the phone's own speech.

### Changed
- Every phrase is recorded at each speed (160 recordings, 1.9 MB), timed from the
  voice engine's own syllable lengths so each level is exactly its pace. The new
  ふつう is a touch brisker than 0.1.3's recordings; ゆっくり is close to the old pace.

## [0.1.3] — 2026-11-27 — Real model voices

### Added
- **The 聞く button plays real recordings** of every practice phrase, in two VOICEVOX
  voices: 剣崎雌雄 (male) and 春日部つむぎ (female). Pick one on the home screen. They
  sound the same on every device, work offline, and no longer depend on the phone
  having a Japanese voice. Credits are in the footer.
- Each recording says the phrase with exactly the pitch accent shown in the graph,
  at a learner-friendly pace (about 7 syllables a second), and its length is now the
  rhythm target.

### Fixed
- ください had the wrong accent in three phrases' pitch graphs (it falls after さ,
  not after だ).

## [0.1.2] — 2026-11-26 — Words on Android

### Fixed
- **Words scored 0 on Android Chrome** even when you said the phrase well. Android's
  speech recognition often can't use the microphone while Shaberi is recording it,
  so it heard nothing. Shaberi now hands the recogniser its own microphone track
  where the browser supports that. When the recogniser still comes back empty after
  a clear, full-length attempt, Words is left unscored (with a note saying so)
  instead of counting as 0. Wrong words still score low.
- The section tabs no longer float over the phrase card when you scroll.
- Long phrases break between words (コーヒーを／ひとつください) instead of in the
  middle of one (くださ／い).

## [0.1.1] — 2026-11-26 — Arcade

### Added
- **ゲーセン (Arcade):** a new tab where practice points unlock games for good
  (tap twice to confirm). Playing them earns points too, and each keeps a high score.
  The practice home screen shows progress towards the next unlock.
- **瞬間しゃべり (Flash Speak):** quick voice microgames against a burning fuse, with
  4 lives and a speed-up every 5 clears. *Reply* (say the right set phrase for a
  situation), *Count* (count objects with 〜つ) and *Accent Snap* (say 雨が vs 飴が
  with the pitch pattern shown). Reply and Count are won the moment the speech
  recogniser hears the answer; without speech recognition only Accent Snap is used.
- **相づちグルーヴ (Aizuchi Groove):** a rhythm game. A friend tells a story to the
  beat and you answer うん／へえ／ほんと？ on your beat, judged on when your voice
  starts (Perfect / Nice / Early / Late / Miss). Three practice bars measure your
  device's audio delay first. Headphones recommended.
- **Daily bonus:** the first practice run each day earns +50, plus 10 per streak day
  (up to +150).

### Changed
- Points are now a spendable balance; lifetime points are kept separately. Saves
  from 0.1.0 carry over.

## [0.1.0] — 2026-11-26 — Proof of concept

### Added
- **Runs of 5 everyday phrases:** hear the model (browser text-to-speech), say it back,
  get a grade (S–D), a 0–100 score and tips; retry as often as you like, and the best
  attempt counts.
- **Scoring on three parts:** words (speech recognition, where the browser has it),
  pitch accent (your pitch rises and falls vs. the Tokyo accent pattern, drawn live
  over the model) and rhythm (speed vs. the model, pauses).
- **Game layer:** points, combo multiplier (up to ×2), grade bonuses, best run and a
  daily streak, kept in this browser (no account). Confetti for S and A.
- Installable PWA with offline support, light/dark theme, Japanese/English UI.
