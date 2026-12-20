// Fetches the pictures and clips listed in scripts/media.json from each mod's repo and makes
// them web-sized: stills become WebP (a full size and a small one), animations (GIF, animated
// WebP) become short silent MP4 loops with a WebP poster. GIFs of 10-30 MB come out around 1 MB.
//
// Writes public/media/<mod>/... and src/data/media.json (what the pages read).
// Needs ffmpeg on PATH. Downloads are cached in .media-cache/ (git-ignored).
//
// A `src` starting with "shots/" is a picture kept in this repo, under scripts/shots/.
// Finished conversions are reused while their source is unchanged.
//
//   npm run media            fetch what is missing, convert what changed
//   npm run media -- --fresh download and convert everything again

import { readFile, writeFile, mkdir, rm, access, readdir, stat } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const list = JSON.parse(await readFile(path.join(root, "scripts/media.json"), "utf8"));
const fresh = process.argv.includes("--fresh");
const CACHE = path.join(root, ".media-cache");
const OUT = path.join(root, "public/media");

const FULL = 1400; // widest still
const SMALL = 640; // card / wall size
const CLIP = 960; // widest clip

const exists = (p) => access(p).then(() => true, () => false);

function ffmpeg(args) {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("ffmpeg failed: " + args.join(" "));
}

async function fetchTo(url, file) {
  if (!fresh && (await exists(file))) return;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
}

async function still(input, dir, name, page) {
  const opts = page === undefined ? {} : { page };
  const img = sharp(input, opts);
  const meta = await img.metadata();
  const w = Math.min(meta.width, FULL);
  const h = Math.round((meta.pageHeight || meta.height) * (w / meta.width));
  await sharp(input, opts).resize({ width: FULL, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(dir, name + ".webp"));
  await sharp(input, opts).resize({ width: SMALL, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(dir, name + "-sm.webp"));
  return { w, h };
}

// Animated WebP: ffmpeg cannot read it, so sharp renders each frame and ffmpeg's concat demuxer
// keeps every frame's own delay.
async function webpFrames(input, meta, tmp) {
  await mkdir(tmp, { recursive: true });
  const lines = [];
  for (let i = 0; i < meta.pages; i++) {
    const f = path.join(tmp, `f${String(i).padStart(5, "0")}.png`);
    await sharp(input, { page: i }).png({ compressionLevel: 1 }).toFile(f);
    const d = Math.max(20, (meta.delay && meta.delay[i]) || 100) / 1000;
    lines.push(`file '${f.replace(/\\/g, "/")}'`, `duration ${d}`);
  }
  lines.push(lines[lines.length - 2]); // the concat demuxer drops the last duration otherwise
  const txt = path.join(tmp, "list.txt");
  await writeFile(txt, lines.join("\n"));
  return ["-f", "concat", "-safe", "0", "-i", txt];
}

async function clip(input, dir, name, meta) {
  const tmp = path.join(os.tmpdir(), "wooble-media-" + process.pid + "-" + name);
  const src = meta.format === "webp" ? await webpFrames(input, meta, tmp) : ["-i", input];
  const mp4 = path.join(dir, name + ".mp4");
  ffmpeg([
    ...src,
    "-vf", `scale='min(${CLIP},iw)':-2:flags=lanczos,fps=30,format=yuv420p`,
    "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-profile:v", "high",
    "-movflags", "+faststart", "-an", mp4,
  ]);
  // Poster: a frame from 40% in, which is past most clips' fade-in.
  const poster = path.join(tmp, "poster.png");
  await mkdir(tmp, { recursive: true });
  const probe = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4], { encoding: "utf8" });
  const dur = parseFloat(probe.stdout) || 1;
  ffmpeg(["-ss", String(dur * 0.4), "-i", mp4, "-frames:v", "1", poster]);
  const size = await still(poster, dir, name, undefined);
  await rm(tmp, { recursive: true, force: true });
  return { ...size, duration: Math.round(dur * 10) / 10 };
}

let previous = {};
try { previous = JSON.parse(await readFile(path.join(root, "src/data/media.json"), "utf8")); } catch {}
const mtime = (p) => stat(p).then((s) => s.mtimeMs, () => 0);

const manifest = {};
for (const [id, mod] of Object.entries(list.mods)) {
  const dir = path.join(OUT, id);
  await mkdir(dir, { recursive: true });
  manifest[id] = [];
  for (const it of mod.items) {
    const local = it.src.startsWith("shots/");
    const cached = local ? path.join(root, "scripts", it.src) : path.join(CACHE, id, it.name + path.extname(it.src.split("?")[0]).toLowerCase());
    if (!local) {
      const url = /^https?:/.test(it.src) ? it.src : `https://raw.githubusercontent.com/${mod.repo}/HEAD/${it.src.split("/").map(encodeURIComponent).join("/")}`;
      await fetchTo(url, cached);
    }
    const base = `/media/${id}/${it.name}`;
    const old = (previous[id] || []).find((m) => m.name === it.name);
    const outFile = path.join(dir, it.name + "-sm.webp");
    if (!fresh && old && (await mtime(outFile)) >= (await mtime(cached))) {
      manifest[id].push({ ...old, alt: it.alt });
      console.log(`${id}/${it.name}: unchanged`);
      continue;
    }
    const isVideo = /\.(mp4|webm|mov)$/i.test(cached);
    const meta = isVideo ? { format: "video" } : await sharp(cached).metadata();
    const animated = isVideo || (meta.pages || 1) > 1;
    if (animated) {
      const info = await clip(cached, dir, it.name, meta);
      manifest[id].push({ name: it.name, kind: "video", alt: it.alt, video: base + ".mp4", poster: base + ".webp", small: base + "-sm.webp", ...info });
    } else {
      const info = await still(cached, dir, it.name);
      manifest[id].push({ name: it.name, kind: "image", alt: it.alt, src: base + ".webp", small: base + "-sm.webp", ...info });
    }
    console.log(`${id}/${it.name}: ${animated ? "clip" : "still"}`);
  }
}

// Drop outputs no longer listed.
for (const id of await readdir(OUT)) {
  if (!manifest[id]) { await rm(path.join(OUT, id), { recursive: true, force: true }); continue; }
  const keep = new Set(manifest[id].flatMap((m) => [m.name + ".webp", m.name + "-sm.webp", m.name + ".mp4"]));
  for (const f of await readdir(path.join(OUT, id))) if (!keep.has(f)) await rm(path.join(OUT, id, f));
}

await mkdir(path.join(root, "src/data"), { recursive: true });
await writeFile(path.join(root, "src/data/media.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("wrote src/data/media.json");
