# Wooble Mods

The showcase site for Wooble's Gen1Recomp mods: <https://poooooby.github.io/>

Built with [Astro](https://astro.build) and published to GitHub Pages by
`.github/workflows/deploy.yml` on every push and every night.

## Where things come from

- **Versions, downloads, release dates, download links:** the
  [Wooble Mod Index](https://github.com/poooooby/wooble-mod-index) feed, read at build time
  (`src/data/mods.ts`). If the feed can't be reached, `src/data/feed-snapshot.json` is used.
  A mod added to the index shows up here on the next build.
- **Words:** `EXTRAS` in `src/data/mods.ts` (pitch, highlights, accent colour, credit note),
  and which mods are in the Suite (`SUITE`) or the grid below it (`MORE`).
- **Pictures and clips:** listed in `scripts/media.json`, fetched from each mod's repo and made
  web-sized by `npm run media` (needs ffmpeg): stills become WebP, GIFs and animated WebPs become
  short silent MP4 loops. The results in `public/media/` and `src/data/media.json` are committed.
  Pictures that live only here go in `scripts/shots/`.

## Working on it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # into dist/
npm run media     # after changing scripts/media.json
```

Needs Node 22.12 or newer.
