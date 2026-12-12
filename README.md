# Nano Banana 3 Demo

[![Illustrated montage of the Hollowback in bronze armor and Delft porcelain, the Seven Sights workshop, the Living Painting harbor and a Spectral Bestiary spectrogram](docs/demos.png)](https://nb3.andrefrelicot.dev/)

[Try the demos](https://nb3.andrefrelicot.dev/) · [Read the devlog](https://andrefrelicot.dev/en/2026/12/nano-banana-3-game-design/)

Four browser experiments explore how to use images generated with Nano Banana 3 in game development. All assets are prepared offline. The demos run without an API key.

| Live demo | Source | What to try |
| --- | --- | --- |
| [Hollowback](https://nb3.andrefrelicot.dev/hollowback/?lang=en) | [`apps/hollowback`](apps/hollowback/) | Compare four textures on one 3D mesh and inspect the [twelve-camera projection process](https://nb3.andrefrelicot.dev/hollowback/?lang=en#process). |
| [Seven Sights](https://nb3.andrefrelicot.dev/seven-sights/?lang=en) | [`apps/seven-sights`](apps/seven-sights/) | Switch between seven views of the workshop to see how normals, depth and segmentation affect gameplay. |
| [Living Painting](https://nb3.andrefrelicot.dev/living-painting/?lang=en#h=6) | [`apps/living-painting`](apps/living-painting/) | Move the sun over a painted harbor and watch the light, fog and reflections change. |
| [Spectral Bestiary](https://nb3.andrefrelicot.dev/spectral-bestiary/?lang=en#frog) | [`apps/spectral-bestiary`](apps/spectral-bestiary/) | Listen to eight creature sounds reconstructed from painted spectrograms. |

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
