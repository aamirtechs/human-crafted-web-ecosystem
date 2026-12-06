#!/usr/bin/env node
// Asset optimizer for the Human-Crafted Web Ecosystem.
//
// Usage:
//   node optimize.mjs <input-dir> <output-dir>
//
// Policy (see intelligence/asset-intelligence/README.md):
//   - Raster images (.jpg, .jpeg, .png) are converted to WebP at quality 80
//     and to AVIF at quality 60. The output keeps the original base name and
//     gains the new extension. Nothing is resized by default: dimensions are
//     a design decision, not an optimizer decision.
//   - SVG files are optimized with the svgo default preset and written with
//     the same file name.
//   - Any other file is skipped with a note. Nothing is cropped, and no
//     image is recolored or art-directed. Selection and cropping stay human
//     decisions recorded in the project asset register.
//
// The script walks the input folder recursively, mirrors the folder layout
// in the output folder, and prints a size comparison table at the end.

import sharp from 'sharp';
import { optimize as svgoOptimize } from 'svgo';
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const RASTER_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png']);
const WEBP_QUALITY = 80;
const AVIF_QUALITY = 60;

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function collectFiles(dir, baseDir, out) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await collectFiles(full, baseDir, out);
    } else if (entry.isFile()) {
      out.push({ full, relative: path.relative(baseDir, full) });
    }
  }
  return out;
}

async function processRaster(file, outputDir, rows) {
  const parsed = path.parse(file.relative);
  const targetDir = path.join(outputDir, parsed.dir);
  await mkdir(targetDir, { recursive: true });

  const originalSize = (await stat(file.full)).size;
  const outputs = [];

  const webpPath = path.join(targetDir, `${parsed.name}.webp`);
  await sharp(file.full).webp({ quality: WEBP_QUALITY }).toFile(webpPath);
  outputs.push({ path: webpPath, size: (await stat(webpPath)).size, kind: 'webp' });

  const avifPath = path.join(targetDir, `${parsed.name}.avif`);
  await sharp(file.full).avif({ quality: AVIF_QUALITY }).toFile(avifPath);
  outputs.push({ path: avifPath, size: (await stat(avifPath)).size, kind: 'avif' });

  rows.push({ source: file.relative, originalSize, outputs });
}

async function processSvg(file, outputDir, rows) {
  const targetDir = path.join(outputDir, path.parse(file.relative).dir);
  await mkdir(targetDir, { recursive: true });

  const svgText = await readFile(file.full, 'utf8');
  const originalSize = Buffer.byteLength(svgText, 'utf8');

  const result = svgoOptimize(svgText, {
    path: file.full,
    multipass: true,
    // No plugins override: svgo runs its default preset, which removes
    // editor metadata and redundant markup while keeping viewBox intact
    // under the preset-default removeViewBox setting in current svgo.
  });

  const outPath = path.join(outputDir, file.relative);
  await writeFile(outPath, result.data, 'utf8');
  const outSize = Buffer.byteLength(result.data, 'utf8');

  rows.push({
    source: file.relative,
    originalSize,
    outputs: [{ path: outPath, size: outSize, kind: 'svg' }],
  });
}

function printTable(rows, skipped) {
  console.log('\nSize comparison');
  console.log('  Source | Original | Outputs');
  let totalOriginal = 0;
  let totalOutput = 0;
  for (const row of rows) {
    totalOriginal += row.originalSize;
    const parts = row.outputs.map((o) => {
      totalOutput += o.size;
      const pct = row.originalSize > 0
        ? Math.round((1 - o.size / row.originalSize) * 100)
        : 0;
      return `${o.kind} ${formatKb(o.size)} (${pct >= 0 ? '-' : '+'}${Math.abs(pct)}%)`;
    });
    console.log(`  ${row.source} | ${formatKb(row.originalSize)} | ${parts.join(', ')}`);
  }
  console.log(`  Totals: originals ${formatKb(totalOriginal)}, outputs ${formatKb(totalOutput)}`);
  if (skipped.length > 0) {
    console.log('\nSkipped files');
    for (const item of skipped) {
      console.log(`  - ${item}`);
    }
  }
}

async function main() {
  const [, , inputArg, outputArg] = process.argv;
  if (!inputArg || !outputArg) {
    console.error('Usage: node optimize.mjs <input-dir> <output-dir>');
    process.exit(2);
  }

  const inputDir = path.resolve(inputArg);
  const outputDir = path.resolve(outputArg);

  let inputStat;
  try {
    inputStat = await stat(inputDir);
  } catch {
    console.error(`Error: input directory does not exist: ${inputDir}`);
    process.exit(2);
  }
  if (!inputStat.isDirectory()) {
    console.error(`Error: input path is not a directory: ${inputDir}`);
    process.exit(2);
  }
  await mkdir(outputDir, { recursive: true });

  const files = await collectFiles(inputDir, inputDir, []);
  console.log(`Found ${files.length} file(s) under ${inputDir}`);

  const rows = [];
  const skipped = [];
  const failures = [];

  for (const file of files) {
    const ext = path.extname(file.relative).toLowerCase();
    try {
      if (RASTER_EXTENSIONS.has(ext)) {
        await processRaster(file, outputDir, rows);
        console.log(`  [ok] ${file.relative}`);
      } else if (ext === '.svg') {
        await processSvg(file, outputDir, rows);
        console.log(`  [ok] ${file.relative}`);
      } else {
        skipped.push(`${file.relative} (unsupported type ${ext || 'none'})`);
        console.log(`  [skip] ${file.relative}`);
      }
    } catch (err) {
      failures.push({ file: file.relative, error: err.message });
      console.error(`  [failed] ${file.relative}: ${err.message}`);
    }
  }

  printTable(rows, skipped);

  if (failures.length > 0) {
    console.error(`\n${failures.length} file(s) failed to process.`);
    process.exit(1);
  }
  console.log(`\nDone. Optimized assets are in ${outputDir}`);
}

main().catch((err) => {
  console.error(`Fatal error: ${err.message}`);
  process.exit(2);
});
