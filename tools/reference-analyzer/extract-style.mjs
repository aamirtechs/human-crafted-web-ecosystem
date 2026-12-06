#!/usr/bin/env node
// Reference style extractor for the Human-Crafted Web Ecosystem.
//
// Usage:
//   node extract-style.mjs <url> <output.json>
//
// Loads a page in Chromium and extracts the observable design facts that
// feed a design intelligence report:
//   - font families in use, split by role (headings, body, buttons)
//   - the most frequent text colors and background colors, as hex
//   - the heading outline (h1 to h3, with text and computed font size)
//   - navigation link labels
//   - an image inventory (src, alt, natural size)
//
// The output JSON follows the section structure of the report template in
// intelligence/reference-intelligence/report-template.md, so an analyst can
// paste measured facts straight into a report and then add judgment.

import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

function usageAndExit() {
  console.error('Usage: node extract-style.mjs <url> <output.json>');
  process.exit(2);
}

// This function runs inside the page. It must be fully self-contained:
// no closures over Node variables, no imports.
function extractInPage() {
  function toHex(colorValue) {
    if (!colorValue) return null;
    const match = String(colorValue).match(
      /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/,
    );
    if (!match) return null;
    const alpha = match[4] === undefined ? 1 : Number(match[4]);
    if (alpha === 0) return null;
    const part = (n) => Number(n).toString(16).padStart(2, '0');
    return `#${part(match[1])}${part(match[2])}${part(match[3])}`;
  }

  function firstFamily(fontFamilyValue) {
    if (!fontFamilyValue) return null;
    const first = fontFamilyValue.split(',')[0].trim().replace(/^["']|["']$/g, '');
    return first || null;
  }

  function isVisible(el) {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  }

  function topCounts(map, limit) {
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([value, count]) => ({ value, count }));
  }

  // Font families by role.
  const headingEls = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  const buttonEls = Array.from(
    document.querySelectorAll('button, [role="button"], input[type="submit"], a'),
  ).filter((el) => {
    const cls = `${el.className && el.className.baseVal !== undefined ? '' : el.className || ''}`;
    return el.tagName === 'BUTTON' || el.getAttribute('role') === 'button'
      || (el.tagName === 'INPUT') || /btn|button|cta/i.test(cls);
  });

  function familiesFor(elements) {
    const counts = new Map();
    for (const el of elements) {
      if (!isVisible(el)) continue;
      const family = firstFamily(window.getComputedStyle(el).fontFamily);
      if (family) counts.set(family, (counts.get(family) || 0) + 1);
    }
    return topCounts(counts, 8).map((entry) => entry.value);
  }

  const bodyFamily = firstFamily(window.getComputedStyle(document.body).fontFamily);

  // Color frequency across visible elements.
  const textColors = new Map();
  const bgColors = new Map();
  const allEls = Array.from(document.querySelectorAll('body *'));
  for (const el of allEls) {
    if (!isVisible(el)) continue;
    const style = window.getComputedStyle(el);
    const hasDirectText = Array.from(el.childNodes).some(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0,
    );
    if (hasDirectText) {
      const hex = toHex(style.color);
      if (hex) textColors.set(hex, (textColors.get(hex) || 0) + 1);
    }
    const bgHex = toHex(style.backgroundColor);
    if (bgHex) bgColors.set(bgHex, (bgColors.get(bgHex) || 0) + 1);
  }

  // Heading outline.
  const headings = Array.from(document.querySelectorAll('h1, h2, h3')).map((el) => {
    const style = window.getComputedStyle(el);
    return {
      level: el.tagName.toLowerCase(),
      text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 160),
      fontSize: style.fontSize,
      fontFamily: firstFamily(style.fontFamily),
      fontWeight: style.fontWeight,
    };
  });

  // Navigation labels: prefer the first nav element, fall back to header links.
  let navScope = document.querySelector('nav');
  if (!navScope) navScope = document.querySelector('header');
  const navLinks = navScope
    ? Array.from(navScope.querySelectorAll('a')).map((a) => ({
      label: (a.textContent || '').trim().replace(/\s+/g, ' '),
      href: a.getAttribute('href') || '',
    })).filter((item) => item.label.length > 0)
    : [];

  // Image inventory.
  const images = Array.from(document.querySelectorAll('img')).map((img) => ({
    src: img.currentSrc || img.src || '',
    alt: img.getAttribute('alt'),
    naturalWidth: img.naturalWidth || 0,
    naturalHeight: img.naturalHeight || 0,
  }));

  return {
    title: document.title || '',
    fonts: {
      headings: familiesFor(headingEls),
      body: bodyFamily ? [bodyFamily] : [],
      buttons: familiesFor(buttonEls),
    },
    colors: {
      text: topCounts(textColors, 12),
      backgrounds: topCounts(bgColors, 12),
    },
    headings,
    navigation: navLinks,
    images,
  };
}

async function main() {
  const [, , urlArg, outputArg] = process.argv;
  if (!urlArg || !outputArg) usageAndExit();

  let parsedUrl;
  try {
    parsedUrl = new URL(urlArg);
  } catch {
    console.error(`Error: not a valid URL: ${urlArg}`);
    process.exit(2);
  }

  let browser;
  try {
    browser = await chromium.launch();
  } catch (err) {
    console.error(`Error: could not launch Chromium: ${err.message}`);
    console.error('Hint: run "npx playwright install chromium" in this folder first.');
    process.exit(2);
  }

  let data;
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    await page.goto(parsedUrl.toString(), { waitUntil: 'load', timeout: 60000 });
    try {
      await page.waitForLoadState('networkidle', { timeout: 15000 });
    } catch {
      // Continue with whatever rendered. Idle is best effort.
    }
    try {
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
    } catch {
      // Continue. Font readiness is best effort.
    }
    data = await page.evaluate(extractInPage);
    await context.close();
  } catch (err) {
    console.error(`Error: extraction failed for ${urlArg}: ${err.message}`);
    process.exit(1);
  } finally {
    await browser.close();
  }

  // Shape the result as a report skeleton. Measured fields are filled in.
  // Judgment fields are left as empty strings and arrays for the analyst,
  // matching the sections of the design intelligence report template.
  const report = {
    source: {
      url: parsedUrl.toString(),
      title: data.title,
      extractedAt: new Date().toISOString(),
      extractor: 'tools/reference-analyzer/extract-style.mjs',
    },
    screenshots: {
      desktop: '',
      mobile: '',
      notes: '',
    },
    typography: {
      headingFamilies: data.fonts.headings,
      bodyFamilies: data.fonts.body,
      buttonFamilies: data.fonts.buttons,
      headingOutline: data.headings,
      observations: '',
    },
    color: {
      frequentTextColors: data.colors.text,
      frequentBackgroundColors: data.colors.backgrounds,
      paletteNotes: '',
    },
    layoutAndGrid: {
      observations: '',
      sectionBreakdown: [],
    },
    navigation: {
      links: data.navigation,
      observations: '',
    },
    imagery: {
      images: data.images,
      styleNotes: '',
    },
    motionAndInteraction: {
      observations: '',
    },
    assessment: {
      strengths: [],
      weaknesses: [],
      reusableCharacteristics: [],
    },
  };

  const outputPath = path.resolve(outputArg);
  await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');

  console.log(`Extracted ${parsedUrl.toString()}`);
  console.log(`  Heading fonts: ${report.typography.headingFamilies.join(', ') || 'none found'}`);
  console.log(`  Body font: ${report.typography.bodyFamilies.join(', ') || 'none found'}`);
  console.log(`  Top text colors: ${report.color.frequentTextColors.slice(0, 5).map((c) => c.value).join(', ') || 'none'}`);
  console.log(`  Headings found: ${report.typography.headingOutline.length}`);
  console.log(`  Navigation links: ${report.navigation.links.length}`);
  console.log(`  Images found: ${report.imagery.images.length}`);
  console.log(`  Wrote ${outputPath}`);
}

main().catch((err) => {
  console.error(`Fatal error: ${err.message}`);
  process.exit(2);
});
