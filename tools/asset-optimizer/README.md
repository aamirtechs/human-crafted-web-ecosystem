# Asset optimizer

Converts a folder of images into delivery formats. Raster images become WebP and AVIF. SVG files are optimized in place as SVG. The script mirrors the input folder structure in the output folder and prints a size comparison table when it finishes.

This tool implements the conversion half of the asset policy in [intelligence/asset-intelligence](../../intelligence/asset-intelligence/README.md). That module decides which images a project uses, how they are cropped, what they are named, and how they are credited. This script takes the chosen files and produces the formats a browser wants.

## Install

Requires Node 20 or later.

```bash
cd tools/asset-optimizer
npm install
```

Dependencies are sharp for raster conversion and svgo for SVG. sharp ships prebuilt binaries for common platforms, so the install needs no compiler. There is no browser download step for this tool.

## Usage

```bash
node optimize.mjs <input-dir> <output-dir>
```

Example:

```bash
node optimize.mjs ./assets-raw ./assets-optimized
```

The input folder is walked recursively. The output folder is created if it does not exist. One bad file does not stop the run: it is reported, the rest still process, and the script exits with code 1 at the end if anything failed.

## Conversion policy

| Input | Output | Settings |
| --- | --- | --- |
| `.jpg`, `.jpeg`, `.png` | Same base name as `.webp` and as `.avif` | WebP quality 80, AVIF quality 60 |
| `.svg` | Same file name, optimized | svgo default preset, multipass |
| Anything else | Skipped, with a note in the output | n/a |

Details that matter:

- **No resizing by default.** Output dimensions equal input dimensions. If a design needs a 1200 pixel wide version and a 600 pixel wide version, those sizes are decided in the asset register and produced deliberately, not guessed here. A 4000 pixel photograph converted at full size is still a 4000 pixel photograph, just in a better format.
- **Both formats, every time.** WebP has the widest support. AVIF usually wins on size for photographs. Shipping both lets the markup offer AVIF first with a WebP fallback through a picture element.
- **The size table is part of the QA evidence.** Original versus output sizes, with percentage change per file, go into the project record during Phase 11. An output that is larger than its original is a signal to check the source, and the table makes that visible.
- **SVG stays SVG.** The default preset strips editor metadata and redundant markup. Record any SVG that must keep specific markup (inline animation, scripted behavior) in the asset register and handle it outside this tool.

## Limits

- It does not crop, straighten, recolor, or art-direct. A badly chosen image converts into a well-encoded badly chosen image. Selection and treatment are human decisions under [intelligence/asset-intelligence](../../intelligence/asset-intelligence/README.md).
- It does not generate responsive size variants or write picture markup. The register defines the sizes a layout needs; markup patterns live in the platform modules under `platforms/`.
- It does not check licensing or attribution. A converted file carries no rights with it. The register tracks source and license per asset.
- Animated GIF and video files are skipped. Convert those deliberately, outside this script.
