const sharp = require("sharp");
(async () => {
  const src = "assets-src/brand/logo-source.png";
  const { data, info } = await sharp(src).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  // ink = how much darker than the paper each pixel is
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (data[y * W + x] < 200) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const pad = 6; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  const make = (rgb) => {
    const out = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const v = data[(y + y0) * W + (x + x0)];
      // paper ~252, ink ~136: map to alpha 0..255
      const a = Math.max(0, Math.min(255, Math.round(((246 - v) / (246 - 140)) * 255)));
      const i = (y * w + x) * 4; out[i] = rgb[0]; out[i + 1] = rgb[1]; out[i + 2] = rgb[2]; out[i + 3] = a;
    }
    return sharp(out, { raw: { width: w, height: h, channels: 4 } });
  };
  await make([240, 243, 250]).png().toFile("public/brand/logo-light.png");
  await make([18, 20, 28]).png().toFile("public/brand/logo-dark.png");
  // square icon: light mark on near-black, with a violet glow
  const S = 512, m = await make([240, 243, 250]).resize({ width: 400 }).png().toBuffer();
  const meta = await sharp(m).metadata();
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}"><defs><radialGradient id="g" cx="50%" cy="60%" r="70%"><stop offset="0" stop-color="#3a1f9e"/><stop offset="1" stop-color="#05040c"/></radialGradient></defs><rect width="${S}" height="${S}" rx="112" fill="url(#g)"/></svg>`);
  await sharp(bg).composite([{ input: m, left: Math.round((S - meta.width) / 2), top: Math.round((S - meta.height) / 2) }]).png().toFile("src/app/icon.png");
  await sharp("src/app/icon.png").resize(180).png().toFile("src/app/apple-icon.png");
  console.log("crop", w, h);
})();
