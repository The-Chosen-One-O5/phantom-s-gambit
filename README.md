# Phantom's Gambit

A first-person 3D horror chess game. Sit across the table from Levy, survive his wicked rules, then face Mittens — the destroyer of kings.

## Play locally

Double-click `index.html`. No install, build step, or local server is required.

## Controls

- **Move:** Left-click one of your pieces, then left-click a highlighted square.
- **Look around:** Right-click drag, or hold `Q` / `E` / arrow keys.
- **View:** Click **View** or press `V`.
- **Mute:** Click **SFX** or press `M`.

## How it plays

- You play White against Levy (Round One). Checkmate him to advance.
- Round Two is against Mittens, with pre-rendered neural voice lines.
- Losing a piece triggers a wicked rule: lost clock time, suffocating darkness, trembling hands, or panic.
- If your clock runs out or you are checkmated, the round ends.

## Deploy on Vercel

This is a static site.

1. Go to [vercel.com/new](https://vercel.com/new) and import `The-Chosen-One-O5/phantom-s-gambit`.
2. Leave the framework preset as **Other**.
3. Leave the build command and output directory empty.
4. Click **Deploy**.

No environment variables are needed.

## Project layout

- `index.html` — page, HUD, and styles.
- `dist/bundle.js` — self-contained game bundle (Three.js, game code, models, textures, and audio).
- `assets/` — source fonts, audio, models, and textures.
- `src/` — TypeScript game source.
- `scripts/` — asset-generation helpers.
- `dist/bundle.esm.js` — original CDN-based module bundle kept for reference.

## Credits and licenses

See `LICENSES.txt` for third-party licenses.
