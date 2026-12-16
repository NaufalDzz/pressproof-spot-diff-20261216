# SPINWRIGHT — Twin 3D Rotating Miniature Worlds

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/NaufalDzz/pressproof-spot-diff-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/NaufalDzz/pressproof-spot-diff-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

*Spin two synchronized 3D miniature worlds on walnut-and-brass turntables to uncover slips hidden round the back under real moving sunlight, then name the guilty Guild Apprentice.*

## Highlights
- **True 3D Lockstep Turntables & Real Moving Shadows**: Built on vendored Three.js with procedurally painted CanvasTextures, sculpted walnut-and-brass compass plinths, `PCFSoftShadowMap` sunlight synced to a live Brass Sundial, and genuine 3D raycast occlusion so back-side slips stay hidden behind tall landmarks until both models turn.
- **144 Playable 3D Models · 1,728 Verified Slips · 12 Miniature Worlds**: *Bellflower Clock Square*, *Harbor Lighthouse Quay*, *Alpine Cable-Car Chalet*, *Canal Lock & Windmill*, *Botanical Glasshouse Dome*, *Grand Circus Pavilion*, *Hilltop Observatory & Orrery*, *Viaduct Steam Station*, *Mediterranean Vineyard Villa*, *Lantern Night Bazaar*, *Riverbank Watermill & Bakery*, and *Grand Puppet Theatre Courtyard*.
- **6 Escalating Bench Tiers & 20 Named 3D Slip Kinds**: *Morning Bench* (`9`), *Turnaround Craft* (`10`), *Moving Sun* (`11`), *Mirror Bench* (`12`), *Lantern Dusk* (`14`), and *Master's Guild Trial* (`16` slips).
- **4 Illustrated Guild Apprentices & Tactile Craft Tools**: Deduce whether **Pippa Pinch**, **Barnaby Spin**, **Tamsin Tint**, or **Oswin Double** forged the copy using the **Firefly Hint**, **2.5× Synchronized Optical Loupe**, **Ivory Verdict & 20-Kind Codex**, **144-Model 3D Guild Gallery**, and **WebAudio Workshop Foley**.
- **100% Offline Static Web Game**: Zero external network requests, zero build step, runs directly via `node serve.ts`.

## Local Play & Dossier Build
```bash
node serve.ts
# Open http://localhost:8080

mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
