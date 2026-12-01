// One-off image optimizer: turns the original downloads (PNG/GIF from the old Google Sites site)
// into small WebP files (and MP4 for animated GIFs) in static/assets/, and writes
// content/images.json with the sizes the templates need.
// Usage: node build-site/images.cjs <folder with originals> [path to ffmpeg]
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const srcDir = process.argv[2];
const ffmpeg = process.argv[3] || "ffmpeg";
if (!srcDir) { console.error("usage: node build-site/images.cjs <originals dir> [ffmpeg]"); process.exit(1); }

const sources = JSON.parse(fs.readFileSync(path.join(__dirname, "image-sources.json"), "utf8"));
const outImg = path.join(root, "static/assets/img");
const outVid = path.join(root, "static/assets/video");
fs.mkdirSync(outImg, { recursive: true });
fs.mkdirSync(outVid, { recursive: true });

const WIDTHS = { hero: [960, 1600, 2048], wide: [640, 1280], card: [480, 960], tall: [540, 1080], logo: [64, 192, 512] };
const manifest = {};

(async () => {
  for (const [name, def] of Object.entries(sources)) {
    if (name.startsWith("_")) continue;
    const file = fs.readdirSync(srcDir).find(f => f.startsWith(def.src + "."));
    if (!file) throw new Error("missing original " + def.src);
    const input = path.join(srcDir, file);
    const meta = await sharp(input, { animated: true }).metadata();
    const W = meta.width, H = meta.pageHeight || meta.height;
    const animated = (meta.pages || 1) > 1;
    let widths = WIDTHS[def.kind].filter(w => w < W);
    if (widths.length < WIDTHS[def.kind].length) widths.push(W);
    widths = [...new Set(widths)];
    const entry = { w: W, h: H, widths };
    for (const w of widths) {
      const out = path.join(outImg, `${name}-${w}.webp`);
      if (!fs.existsSync(out)) {
        await sharp(input, { pages: 1 }).resize({ width: w }).webp({ quality: def.kind === "logo" ? 90 : 76, effort: 6 }).toFile(out);
      }
    }
    if (def.kind === "hero") {
      const og = path.join(outImg, `${name}-og.jpg`);
      if (!fs.existsSync(og)) await sharp(input, { pages: 1 }).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80, mozjpeg: true }).toFile(og);
      entry.og = `/assets/img/${name}-og.jpg`;
    }
    if (def.og && def.kind !== "hero") {
      // Social preview for a page whose hero is not a good 1.91:1 crop: the whole image on the night colour.
      const og = path.join(outImg, `${name}-og.jpg`);
      if (!fs.existsSync(og)) await sharp(input, { pages: 1 }).resize(1200, 630, { fit: "contain", background: "#1a0b0d" }).flatten({ background: "#1a0b0d" }).jpeg({ quality: 82, mozjpeg: true }).toFile(og);
      entry.og = `/assets/img/${name}-og.jpg`;
    }
    if (def.kind === "logo") {
      await sharp(input).resize(180, 180, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } }).flatten({ background: "#ffffff" }).png().toFile(path.join(root, "static/apple-touch-icon.png"));
      await sharp(input).resize(48).png().toFile(path.join(root, "static/favicon.png"));
    }
    if (animated) {
      const vw = Math.min(W, def.kind === "hero" ? 1280 : 960) & ~1;
      const out = path.join(outVid, `${name}.mp4`);
      if (!fs.existsSync(out)) {
        execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-i", input,
          "-vf", `scale=${vw}:-2:flags=lanczos,format=yuv420p`, "-an", "-c:v", "libx264", "-preset", "slow",
          "-crf", "28", "-movflags", "+faststart", out]);
      }
      entry.video = `/assets/video/${name}.mp4`;
    }
    manifest[name] = entry;
    console.log(name, W + "x" + H, widths.join(","), animated ? "video" : "");
  }
  fs.writeFileSync(path.join(root, "content/images.json"), JSON.stringify(manifest, null, 1) + "\n");
})().catch(e => { console.error(e); process.exit(1); });
