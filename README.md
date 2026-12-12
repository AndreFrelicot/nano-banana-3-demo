# Nano Banana 3 Demo

Four static browser projects share one pnpm workspace. The WebGL apps use maps and models prepared offline. The bestiary plays sounds reconstructed from painted spectrograms. Visitors need no model credentials.

| Source | Published path | Experience |
| --- | --- | --- |
| `apps/seven-sights` | `/seven-sights/` | Find seven secrets in the alchemist’s workshop. |
| `apps/living-painting` | `/living-painting/` | Scrub through a day in a painted harbor. Use `#h=6` for sunrise. |
| `apps/hollowback` | `/hollowback/` | Standalone 3D article with four finishes and a twelve-camera rig. Use `#process` for the breakdown. |
| `apps/spectral-bestiary` | `/spectral-bestiary/` | Hear eight creatures. Use `#frog` for the wizard toad. |

## Development

Use Node.js 24.22+ (24.x) and pnpm 10. Run these commands from the workspace root.

```sh
pnpm install --frozen-lockfile
pnpm --filter seven-sights dev
```

Replace `seven-sights` with another folder name to work on that app. Each project owns its source and precomputed assets. The language switch and localized link to André’s devlog live in `shared/`.

## Local review

Run `pnpm preview` from the workspace root after installation. It builds all four apps, then serves the export on port 4173. Open the [local demo menu](http://localhost:4173/) or [Hollowback in French](http://localhost:4173/hollowback/?lang=fr). For another device on the same network, run `pnpm preview --host` and use the Network URL printed by Vite. The same menu is available in production in all four languages. Run the command again after changes, or use `pnpm --filter hollowback dev` for live editing.

For the devlog integration, leave the preview running and start the devlog from its own repository in another terminal.

```sh
NEXT_PUBLIC_NB3_URL=http://localhost:4173 pnpm dev
```

Open [the French post](http://localhost:3000/fr/2026/12/nano-banana-3-game-design/). Its 3D option loads `/hollowback/embed.html?lang=fr` only on request. The embedded view shares the geometry, textures and lighting of the full article. Allow the devlog origin to embed both this page and Seven Sights.

## Static export

```sh
pnpm lint
pnpm build
```

## Cloudflare deployment

The [demo menu](https://nb3.andrefrelicot.dev/) and all four apps are static assets of the `nano-banana-3-demo` Worker. The custom domain is declared in `cloudflare.config.ts`. After authenticating the Cloudflare CLI for the account that owns the zone, run `pnpm deploy:cf`. To validate the existing build without uploading it, run `pnpm exec cf deploy dist --dry-run`.

The menu and demo headers link to the [Nano Banana 3 article](https://andrefrelicot.dev/en/2026/12/nano-banana-3-game-design/) in the selected language. To override the destination, set `VITE_DEVLOG_POST` to a path relative to the language directory, including the trailing slash. The article itself deploys separately.

Append `?lang=fr`, `?lang=en`, `?lang=es` or `?lang=pt-BR` before any fragment. In an iframe, `/seven-sights/?lang=fr&embed=1` opens directly on the lantern, keeps the full scene in view and omits the duplicate devlog navigation. The parent article mounts the frame only on demand.

The devlog content lives in the separate andrefrelicot.dev repository. Asset generation scripts, source prompts, experiments and film masters stay in nanobanana3-research.
