# Pi-Ano

An interactive piano for the browser: pick a song, watch the notes fall, and play along with a mouse, touch or computer keyboard. It runs entirely in the browser. There is no backend; progress is kept in LocalStorage.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on http://localhost:5173 |
| `npm run build` | Static build in `build/client` |
| `npm start` | Serves that build on port 3000 |
| `npm run typecheck` | Route type generation and TypeScript |
| `npm test` | Unit tests |
| `npm run songs:build` | Compiles scores and rebuilds the song catalog (needs Node 22.18+) |

The app is a single-page app (`ssr: false`), so any static host works as long as unknown paths fall back to `index.html`. The `Dockerfile` does this with nginx, on port 80.

## Playing

- Every computer key has its own note. `Z X C … /` then `Q W E … ]` are the white keys from C3 to C6, with the black keys on the rows above them. Shift reaches one octave further out on each side.
- The simpler one-row layout (`A S D F G H J K L ;`, arrows change octave) is in the settings.
- Space plays and pauses.
- **Watch** plays the song. **Learn** waits for each note. **Practice** scores your timing: a note counts if you press it within 180 ms of its moment.
- How long you hold a key is not scored.
- **Letter sheet** in the player lists every key of a song in order. Lyrics can be pasted in; one syllable goes under each note, skipping notes marked `wordless` (`_` in the score notation).
- **Free play** (`/free-play`) is an open piano with a metronome. A song's letter sheet can be kept open above the keys. Space records what you play; a saved recording becomes a song under My songs.

## How it fits together

```
app/
  data/songs/          one JSON file per song, plus the generated catalog.json
  features/
    audio/             the only AudioContext, instruments and samples
    playback/          PlaybackEngine (clock and scheduling) and previews
    practice/          PlayerController, NoteMatcher, session recording
    piano/             keyboard layout, key mapping, per-key visual state
    free-play/         open piano: recording, replay, metronome
    import/            MIDI files to songs
    songs/             Zod schema and songService
  services/            LocalStorage access, validated on every read
  stores/              Zustand stores for low-frequency UI state
  components/, routes/ UI
scripts/               score notation, fingering and cover generation
```

Song position is always derived from the audio clock. Audio is scheduled slightly ahead; the canvas, keys and progress bar read `getPosition()` once per frame and bypass React rendering.

## Adding a song

Either write a score in `scripts/scores/` (see `scripts/score.ts` for the notation; bar lengths are checked), or put a JSON file that matches `app/features/songs/song-schema.ts` in `app/data/songs/`. Then run `npm run songs:build`.

## Importing MIDI

The **Nhập file MIDI / Import MIDI file** button on the Songs page turns a `.mid` file into a song. It is parsed in the browser and kept in LocalStorage; drums are ignored and a single piano track is split between the hands. See `app/features/import/`.

## Credits

- Piano samples: [Salamander Grand Piano V3](https://archive.org/details/SalamanderGrandPianoV3) by Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- Instruments on the listening page: [FluidR3 GM](https://github.com/gleitz/midi-js-soundfonts) by Frank Wen, rendered by Benjamin Gleitzman, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- Bamboo flute: [SP-Bamboo-Flute](https://github.com/NeoSoundFonts/SP-Bamboo-Flute) by Simone Piervergili (CC0), retuned, cleaned and looped for this app.
- MP3 encoding of recordings: [lamejs](https://github.com/gideonstele/lamejs) (LGPL-3.0).
- Songs are public-domain works in simplified arrangements, or originals written for this app.
- Exception: "Sóng Gió", "Bạc Phận" (Jack, K-ICM), "Người Dưng" (Jack - J97), "Chúng Ta Không Thuộc Về Nhau" and "Buông Đôi Tay Nhau Ra" (Sơn Tùng M-TP) are under copyright and included for personal practice. Get permission or remove them before publishing the app; `song-gio.ts`, `bac-phan.ts`, `nguoi-dung.ts`, `chung-ta-khong-thuoc-ve-nhau.ts` and `buong-doi-tay-nhau-ra.ts` in `scripts/scores` list the files.

## Languages

Vietnamese (default) and English. Interface text lives in `app/i18n/vi.ts` and `en.ts`; `en.ts` must match the shape of `vi.ts`, so a missing translation fails the type check. Text in data files is either one string or `{ "vi": …, "en": … }`.
