import assert from "node:assert/strict";
import test from "node:test";

import sharp from "sharp";

import {
  isManifestCurrent,
  isOversizedAsset,
  optimizeAssetBuffer,
  shouldKeepOptimizedOutput,
  summarizeManifest,
  validateAssetConfig,
} from "./lib/asset-optimization.mjs";

const config = validateAssetConfig({
  version: 1,
  roots: ["public"],
  extensions: [".jpg", ".png"],
  minimumBytes: 100,
  maximumLongEdge: 100,
  minimumSavingsPercent: 3,
  jpeg: { quality: 84, progressive: true, mozjpeg: true },
  png: { compressionLevel: 9, adaptiveFiltering: true, effort: 10 },
  webpReport: { quality: 82, effort: 6 },
});

test("asset policy identifies byte and dimension violations", () => {
  assert.equal(isOversizedAsset({ size: 100, width: 10, height: 10 }, config), true);
  assert.equal(isOversizedAsset({ size: 99, width: 101, height: 10 }, config), true);
  assert.equal(isOversizedAsset({ size: 99, width: 100, height: 10 }, config), false);
});

test("manifest entries are valid only for the current config and file hash", () => {
  const entry = { configVersion: 1, optimizedSha256: "abc" };
  assert.equal(isManifestCurrent(entry, "abc", config), true);
  assert.equal(isManifestCurrent(entry, "different", config), false);
  assert.equal(isManifestCurrent({ ...entry, configVersion: 2 }, "abc", config), false);
});

test("optimization preserves PNG alpha, strips metadata, and caps dimensions", async () => {
  const input = await sharp({
    create: {
      width: 180,
      height: 120,
      channels: 4,
      background: { r: 30, g: 90, b: 170, alpha: 0.6 },
    },
  })
    .withMetadata({ exif: { IFD0: { Artist: "removed" } } })
    .png()
    .toBuffer();

  const result = await optimizeAssetBuffer(input, ".png", config);
  const outputMetadata = await sharp(result.output).metadata();

  assert.equal(result.resized, true);
  assert.equal(outputMetadata.width, 100);
  assert.equal(outputMetadata.height, 67);
  assert.equal(outputMetadata.hasAlpha, true);
  assert.equal(outputMetadata.exif, undefined);
});

test("small savings are rejected unless resizing was required", () => {
  assert.equal(shouldKeepOptimizedOutput(1000, 980, false, config), false);
  assert.equal(shouldKeepOptimizedOutput(1000, 960, false, config), true);
  assert.equal(shouldKeepOptimizedOutput(1000, 990, true, config), true);
  assert.equal(shouldKeepOptimizedOutput(1000, 1000, true, config), false);
});

test("manifest summary ignores stale files when hashes are supplied", () => {
  const manifest = {
    entries: {
      "public/current.jpg": {
        originalBytes: 200,
        optimizedBytes: 100,
        optimizedSha256: "current",
      },
      "public/stale.jpg": {
        originalBytes: 300,
        optimizedBytes: 200,
        optimizedSha256: "old",
      },
    },
  };
  const summary = summarizeManifest(
    manifest,
    new Map([
      ["public/current.jpg", "current"],
      ["public/stale.jpg", "new"],
    ]),
  );

  assert.deepEqual(summary, {
    optimizedAssets: 1,
    originalBytes: 200,
    optimizedBytes: 100,
    savedBytes: 100,
  });
});
