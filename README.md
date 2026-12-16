# PRESSPROOF — The Printer's Devil

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/NaufalDzz/pressproof-spot-diff-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/NaufalDzz/pressproof-spot-diff-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

*Catch every woodblock slip before the Brass Ink Roller passes, then name which Press Imp tampered with the plate.*

## Highlights
- **144 Playable Plates · 1,584 Pixel-Verified Slips**: 12 original hand-inked 1890s storybook worlds × 12 curated editions across **8 escalating Press Rooms** (`8 → 16` slips per plate).
- **Real Escalating Mechanics**: *Daylight Proofing*, *Fine Engraving*, *Woodblock Mirror* (true horizontal mirror with mirror-aware hit-testing, loupe & lantern), *Mirror Ink Press* (live sweeping Brass Ink Roller that dries unfound slips permanently unless pushed back `+6s` by sealing a find), *Gaslamp Night Run*, *Inverted Galley* (180° rotated proof), *Four-Color Register*, and *Master's Folio*.
- **18 Named Slip Kinds & 4 Illustrated Press Imps**: Deduce whether **Inky Pip**, **Tinker Bram**, **Dapple Wren**, or **Twill Cob** sabotaged the plate as clue pips light up on every find.
- **2× HiDPI Synchronized 2.4× Brass Loupe**, **Lantern Hint**, **Register Blink**, **Ivory Printer's Codex**, **144-Plate Velvet Folio Gallery**, and **WebAudio Printshop Foley**.
- **100% Offline Static Web Game**: Zero external network requests, zero build step, runs directly via `node serve.ts`.

## Local Play & Dossier Build
```bash
node serve.ts
# Open http://localhost:8080

mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
