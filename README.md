# Chord Flow

**Chord Flow** (`chord-flow`) is a 100% local, offline-ready chord progression generator built for phones, tablets, and desktop browsers. Explore diatonic scale chords, secondary dominants, and borrowed chords, hear smooth voice-led Web Audio accompaniment instantly, print or copy chord sheets, and export standard MIDI (`.mid`) files — with no login, no ads, and no paywall.

> Status: `v001 · Beta` (pending GitHub Pages deployment via single-line publisher).
> Planned public URL: `https://peterkuo.github.io/chord-flow/`

## Core features

- **Out-of-the-box example & 8 classic presets**: Opens with a playable `I–V–vi–IV` Pop Anthem progression, plus Jazz `ii–V–I`, J-Pop Royal Road, 50s Classic, Minor Pop, Mixolydian Rock, Andalusian, and 12-Bar Blues.
- **Smart chord suggestions (all unlocked)**: Context-aware next chord recommendations, in-key diatonic triads & 7th chords across 6 scales (`Major`, `Minor`, `Dorian`, `Mixolydian`, `Harmonic Minor`, `Lydian`), plus borrowed modal interchange chords and secondary dominants.
- **Instant voice-led accompaniment**: Pure Web Audio API synthesis (zero external samples, iOS Safari friendly) with 4 warm tones (`E-Piano`, `Felt Piano`, `Warm Pad`, `Acoustic`), 6 groove styles (`Sustained`, `Pop Pulse`, `Ballad`, `Arp Up`, `Arp Wave`, `Bossa`), tempo `40–220 BPM`, loop, metronome click, and volume slider.
- **Full chord editor & voicing keyboard**: Edit root, 19 chord qualities/extensions, inversions & slash bass, duration (`1–8` beats), move/copy/remove, transpose `±1` semitone, Undo/Redo (30 steps), and preview exact notes on a 2-octave SVG piano keyboard.
- **Export, share & backup**:
  - One-click **Standard MIDI File (`.mid`, Format 0)** matching your tempo, instrument program, and accompaniment groove.
  - Copyable, downloadable (`.txt`), and printable **Chord Sheet**.
  - Shareable URL hash link (`#c=...`) containing only progression data.
  - Local **Saved Library** with one-click **JSON Backup & Restore**.

## Privacy & page views

All progressions, settings, and saved ideas stay in your browser (`localStorage`). Nothing is uploaded to any server.

On the official GitHub Pages site only, [GoatCounter](https://www.goatcounter.com/help/privacy) counts anonymous online page visits under the fixed path `/chord-flow/` with a fixed title and random cache buster. URL parameters, hash fragments (`#c=...`), progression content, local previews, and downloaded offline HTML files are never sent.

## Updates, offline use & Add to Home Screen

- **Browser tabs** check for a newer release when opened or reloaded.
- **Installed app** (iPhone/iPad Safari: Share → Add to Home Screen; Android Chrome: ⋮ → Install / Add to Home screen) stays pinned until you click **? → Check for updates and install**.
- **Offline HTML**: Press `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a fixed standalone copy that never auto-updates.
- **Version history**: Expand **? → Version history** when online to inspect older published versions (empty on initial `v001`).

## Languages

`v001 · Beta` provides full **English** and **Traditional Chinese (`zh-TW`)** app UI alongside all 18 languages for help/install/update chrome and localized public directory labels.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

From sibling `webapp-kit`:

```sh
node tools/stability-lint.mjs chord-flow
node tools/stability-smoke.mjs chord-flow
```

## Limitations

- Web Audio synthesis relies on browser audio policies (iOS Safari silent switch may mute playback; audio unlocks on first tap).
- No multi-track stems or audio WAV/MP3 rendering (kept ultra-lightweight without WASM encoders or large models).
- `v001 · Beta`: non-English/non-zh-TW app-specific music labels currently fall back to English pending full 18-language localization and Persona QA before promoting out of Beta.

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
