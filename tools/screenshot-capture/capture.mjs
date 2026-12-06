#!/usr/bin/env node
// Screenshot capture for the Human-Crafted Web Ecosystem.
//
// Usage:
//   node capture.mjs <config.json>
//
// Config format (JSON):
//   {
//     "outputRoot": "./captures",
//     "urls": [
//       { "name": "example-home", "url": "https://example.com/" },
//       { "name": "example-pricing", "url": "https://example.com/pricing" }
//     ]
//   }
//
// For each URL the script opens the page in Chromium at two viewports
// (desktop 1440x900 and mobile 390x844), waits for network idle and for
// document fonts to finish loading, then saves a full-page screenshot.
//
// Output layout:
//   <outputRoot>/<YYYY-MM-DD>/<site-name>/desktop.png
//   <outputRoot>/<YYYY-MM-DD>/<site-name>/mobile.png
//
// A failure on one URL is reported and the run continues with the next
// URL. The process exits with code 1 if every URL failed, otherwise 0.

import { chromium } from 'playwright';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const VIEWPORTS = [
  { label: 'desktop', width: 1440, height: 900 },
  { label: 'mobile', width: 390, height: 844 },
];

function todayStamp() {
  // Local date in YYYY-MM-DD form, used as the dated folder name.
  const now = new Date();
  const yyyy = String(now.getFullYear());
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'site';
}

function siteNameFor(entry) {
  if (entry && typeof entry.name === 'string' && entry.name.trim()) {
    return slugify(entry.name);
  }
  try {
    const parsed = new URL(entry.url);
    const host = parsed.hostname.replace(/^www\./, '');
    const tail = parsed.pathname.replace(/\//g, '-').replace(/^-+|-+$/g, '');
    return slugify(tail ? `${host}-${tail}` : host);
  } catch {
    return slugify(String(entry && entry.url ? entry.url : 'site'));
  }
}

async function loadConfig(configPath) {
  let raw;
  try {
    raw = await readFile(configPath, 'utf8');
  } catch (err) {
    throw new Error(`Cannot read config file ${configPath}: ${err.message}`);
  }
  let config;
  try {
    config = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Config file is not valid JSON: ${err.message}`);
  }
  if (!config || !Array.isArray(config.urls) || config.urls.length === 0) {
    throw new Error('Config must contain a non-empty "urls" array.');
  }
  for (const entry of config.urls) {
    if (!entry || typeof entry.url !== 'string' || !entry.url) {
      throw new Error('Every entry in "urls" must have a "url" string.');
    }
  }
  return config;
}

async function captureOne(browser, entry, datedRoot) {
  const name = siteNameFor(entry);
  const siteDir = path.join(datedRoot, name);
  await mkdir(siteDir, { recursive: true });

  const written = [];

  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    try {
      await page.goto(entry.url, { waitUntil: 'load', timeout: 60000 });
      // Wait for the network to settle, then for web fonts. Both waits are
      // best effort: a page that never goes fully idle still gets captured.
      try {
        await page.waitForLoadState('networkidle', { timeout: 15000 });
      } catch {
        // Continue. Idle timeout is common on pages with analytics beacons.
      }
      try {
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
      } catch {
        // Continue. Font readiness is a nicety, not a blocker.
      }
      // Give late layout shifts a short moment to settle before capture.
      await page.waitForTimeout(500);

      const filePath = path.join(siteDir, `${viewport.label}.png`);
      await page.screenshot({ path: filePath, fullPage: true });
      written.push(filePath);
      console.log(`  [ok] ${viewport.label} -> ${filePath}`);
    } finally {
      await context.close();
    }
  }

  return written;
}

async function main() {
  const configArg = process.argv[2];
  if (!configArg) {
    console.error('Usage: node capture.mjs <config.json>');
    process.exit(2);
  }

  const configPath = path.resolve(configArg);
  let config;
  try {
    config = await loadConfig(configPath);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(2);
  }

  const outputRoot = path.resolve(
    process.cwd(),
    typeof config.outputRoot === 'string' && config.outputRoot
      ? config.outputRoot
      : './captures',
  );
  const datedRoot = path.join(outputRoot, todayStamp());
  await mkdir(datedRoot, { recursive: true });

  console.log(`Capturing ${config.urls.length} URL(s) into ${datedRoot}`);

  let browser;
  try {
    browser = await chromium.launch();
  } catch (err) {
    console.error(`Error: could not launch Chromium: ${err.message}`);
    console.error('Hint: run "npx playwright install chromium" in this folder first.');
    process.exit(2);
  }

  const allFiles = [];
  const failures = [];

  try {
    for (const entry of config.urls) {
      console.log(`\n${entry.url}`);
      try {
        const files = await captureOne(browser, entry, datedRoot);
        allFiles.push(...files);
      } catch (err) {
        failures.push({ url: entry.url, error: err.message });
        console.error(`  [failed] ${entry.url}: ${err.message}`);
      }
    }
  } finally {
    await browser.close();
  }

  console.log('\nSummary');
  console.log(`  Files written: ${allFiles.length}`);
  for (const file of allFiles) {
    console.log(`    - ${file}`);
  }
  console.log(`  URLs failed: ${failures.length} of ${config.urls.length}`);

  if (failures.length === config.urls.length) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`Fatal error: ${err.message}`);
  process.exit(2);
});
