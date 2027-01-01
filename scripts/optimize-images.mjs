import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const roots = ["public/photos", "public/image", "public"];
const imageExt = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "icons") continue;
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

function maxWidthFor(file) {
  const name = path.basename(file).toLowerCase();
  if (name.includes("logo") || name.includes("adb") || name.includes("undp") || name.includes("fwmrc")) {
    return 480;
  }
  if (/(hari|sabin|nirjal|chitra|prabesh|bhuwan|pukar)/i.test(name)) {
    return 800;
  }
  return 1600;
}

async function optimize(file) {
  const ext = path.extname(file).toLowerCase();
  if (!imageExt.has(ext)) return null;

  const input = await fs.readFile(file);
  const before = input.length;
  const image = sharp(input, { failOn: "none" }).rotate();
  const meta = await image.metadata();
  const maxWidth = maxWidthFor(file);
  const pipeline = image.resize({
    width: meta.width && meta.width > maxWidth ? maxWidth : undefined,
    withoutEnlargement: true,
  });

  let buffer;
  if (ext === ".png") {
    buffer = await pipeline.png({ compressionLevel: 9, palette: before > 200_000 }).toBuffer();
  } else if (ext === ".webp") {
    buffer = await pipeline.webp({ quality: 76 }).toBuffer();
  } else {
    buffer = await pipeline.jpeg({ quality: 76, mozjpeg: true }).toBuffer();
  }

  if (buffer.length < before * 0.98) {
    const temp = `${file}.tmp`;
    await fs.writeFile(temp, buffer);
    await fs.copyFile(temp, file);
    await fs.rm(temp);
    return { file, before, after: buffer.length };
  }
  return { file, before, after: before, skipped: true };
}

const seen = new Set();
const files = [];
for (const root of roots) {
  try {
    const found = await walk(root);
    for (const file of found) {
      if (!seen.has(file) && !file.endsWith(".tmp")) {
        seen.add(file);
        files.push(file);
      }
    }
  } catch {
    // ignore missing folders
  }
}

let saved = 0;
let changed = 0;
for (const file of files) {
  try {
    const result = await optimize(file);
    if (!result) continue;
    saved += result.before - result.after;
    if (!result.skipped) {
      changed += 1;
      console.log(`${path.relative(".", result.file)}  ${(result.before / 1024).toFixed(0)}KB -> ${(result.after / 1024).toFixed(0)}KB`);
    }
  } catch (error) {
    console.error(`Failed ${file}:`, error.message);
  }
}

console.log(`Optimized ${changed} files, saved ${(saved / 1024 / 1024).toFixed(1)} MB`);
