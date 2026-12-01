# しゃべり Shaberi

Speak everyday Japanese and score points for it. Shaberi plays a short everyday
phrase, listens while you say it back, and scores the attempt on **words**, **pitch
accent** and **rhythm**. Runs, combos, a best score and a daily streak turn the
practice into a game.

Everything runs in the browser from static files. There are no accounts, no server
and no build step. Sister apps: [Kanji Nexus](https://kanjinexus.concatn8.com/) and
[Reibun](https://reibun.concatn8.com/).

## Arcade

Practice points unlock arcade games for good, and the games pay out points too.

| Game | Style | What you practise |
| :--- | :--- | :--- |
| **瞬間しゃべり Flash Speak** | Few-second microgames, 4 lives, faster every 5 clears | Set phrases for everyday situations, counting with 〜つ, pitch accent (雨が vs 飴が) |
| **相づちグルーヴ Aizuchi Groove** | Rhythm game: answer on your beat while a friend tells a story | Aizuchi (うん, へえ, ほんと？) and conversational timing |

Flash Speak's Reply and Count rounds need speech recognition. Aizuchi Groove only
needs the microphone: it times when your voice starts, measured on the same audio
clock as the music, after practice bars that learn your device's delay.

The first practice run each day also earns a bonus that grows with your streak.

## How scoring works

| Part | How | Weight |
| :--- | :--- | :--- |
| **Words** | The browser's speech recognition (Web Speech API), compared with the phrase's written form, its kana and known variants. Chrome sends audio to Google, Safari uses Apple's recogniser and Firefox has none. Without it, this part is skipped. | 40% |
| **Pitch accent** | Your pitch is tracked on the device (YIN), the speech is divided evenly into mora, and each rise and fall of the Tokyo accent pattern is checked: about 1.5 semitones in the right direction gets full marks. | 35% |
| **Rhythm** | How long you took compared with the model, with a penalty for pauses in the middle. | 25% |

The pitch and rhythm analysis never leaves the device.

## Browsers

Shaberi is written for current browsers. Every change runs the browser tests (`tests/browsers.json`) once on its way through development in Chrome, Edge, Chromium, Firefox and WebKit, at desktop size and as an Android phone and an iPhone, and a deploy only goes out when they pass. Real Safari runs weekly. ✅ means checked on the date shown; ❔ means not checked yet, not that it fails. Real phones are checked by hand (the "Testing in browsers" guide in concatn8-modules).

| Browser | Opens and works | Install | Works offline | Last checked |
| --- | :---: | :---: | :---: | --- |
| Chrome / Edge, desktop | ✅ | ✅ | ✅ | 2026-12-01, automated (Chrome, Edge and Chromium) |
| Firefox, desktop | ✅ | not offered by Firefox | ✅ | 2026-12-01, automated |
| Safari, macOS | ✅ | ❔ | ✅ | 2026-12-01, automated in WebKit, Safari's engine. Real Safari: ❔ until the weekly run |
| Chrome, Android | ✅ | ✅ | ✅ | 2026-12-01, automated on an emulated Pixel 7. A real phone: ❔ |
| Safari, iPhone and iPad | ✅ | ❔ (Add to Home Screen) | ✅ | 2026-12-01, automated on an emulated iPhone 14 (WebKit). A real phone: ❔ |

The microphone isn't part of the automated tests: recording and scoring are checked by hand on real phones (the sound check page helps).

## Running it

The microphone only works on `localhost` or HTTPS.

```bash
docker compose up -d            # nginx on http://localhost:8890
node --test tests/*.test.mjs    # engine tests (Node 22)
```

## Licences

The optional on-device word check downloads [Whisper](https://github.com/openai/whisper)
tiny (MIT; ONNX conversion by onnx-community on Hugging Face) and runs it with
[transformers.js](https://github.com/huggingface/transformers.js) (Apache 2.0), both
fetched from Hugging Face and jsDelivr the first time. Recordings are processed on
the device and never uploaded.

The model voices are recordings made with VOICEVOX (VOICEVOX:剣崎雌雄, VOICEVOX:春日部つむぎ).
They live in `site/audio/`, are **not** covered by the MIT licence, and may not be
redistributed; see `site/audio/README.md`. Regenerate them with
`node tools/voice/build-phrases.mjs` (instructions in the file).

Code: MIT. Latin text uses a subset of [Inter](https://rsms.me/inter/) (SIL Open Font
License, `site/fonts/inter-LICENSE.txt`); icons follow [Lucide](https://lucide.dev) (ISC).
