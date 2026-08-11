import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

import sharp from "sharp";

export const MANIFEST_PATH = "config/asset-optimization-manifest.json";
export const CONFIG_PATH = "config/asset-optimization.json";

export function normalizeAssetPath(filePath) {
  return filePath.split(path.sep).join("/");
}

export function validateAssetConfig(value) {
  if (!value || typeof value !== "object") {
    throw new Error("Asset configuration must be an object.");
  }

  const requiredPositiveIntegers = [
    "version",
    "minimumBytes",
    "maximumLongEdge",
  ];
  for (const key of requiredPositiveIntegers) {
    if (!Number.isInteger(value[key]) || value[key] <= 0) {
      throw new Error(`${key} must be a positive integer.`);
    }
  }

  if (
    typeof value.minimumSavingsPercent !== "number" ||
    value.minimumSavingsPercent < 0 ||
    value.minimumSavingsPercent >= 100
  ) {
    throw new Error("minimumSavingsPercent must be between 0 and 100.");
  }

  if (!Array.isArray(value.roots) || value.roots.length === 0) {
    throw new Error("roots must contain at least one directory.");
  }
  if (!Array.isArray(value.extensions) || value.extensions.length === 0) {
    throw new Error("extensions must contain at least one file extension.");
  }

  return value;
}

export async function loadAssetConfig(projectRoot) {
  const configPath = path.join(projectRoot, CONFIG_PATH);
  return validateAssetConfig(JSON.parse(await readFile(configPath, "utf8")));
}

export async function listImageAssets(projectRoot, config) {
  const allowedExtensions = new Set(
    config.extensions.map((extension) => extension.toLowerCase()),
  );
  const files = [];

  async function walk(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    entries.sort((left, right) => left.name.localeCompare(right.name));

    for (const entry of entries) {
      const absolutePath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await walk(absolutePath);
      } else if (allowedExtensions.has(path.extname(entry.name).toLowerCase())) {
        files.push(absolutePath);
      }
    }
  }

  for (const root of config.roots) {
    await walk(path.join(projectRoot, root));
  }

  return files;
}

export function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

export function isOversizedAsset({ size, width, height }, config) {
  return (
    size >= config.minimumBytes ||
    Math.max(width ?? 0, height ?? 0) > config.maximumLongEdge
  );
}

export function isManifestCurrent(entry, fileHash, config) {
  return (
    entry?.configVersion === config.version &&
    entry?.optimizedSha256 === fileHash
  );
}

function createImagePipeline(input, metadata, config) {
  const pipeline = sharp(input, { failOn: "warning" }).rotate();
  const orientedWidth =
    metadata.orientation && metadata.orientation >= 5
      ? metadata.height
      : metadata.width;
  const orientedHeight =
    metadata.orientation && metadata.orientation >= 5
      ? metadata.width
      : metadata.height;
  const resized =
    Math.max(orientedWidth ?? 0, orientedHeight ?? 0) > config.maximumLongEdge;

  if (resized) {
    pipeline.resize({
      width: config.maximumLongEdge,
      height: config.maximumLongEdge,
      fit: "inside",
      withoutEnlargement: true,
    });
  }

  return { pipeline, resized };
}

export async function optimizeAssetBuffer(input, extension, config) {
  const metadata = await sharp(input, { failOn: "warning" }).metadata();
  const { pipeline, resized } = createImagePipeline(input, metadata, config);
  const normalizedExtension = extension.toLowerCase();

  let output;
  if (normalizedExtension === ".jpg" || normalizedExtension === ".jpeg") {
    output = await pipeline.jpeg(config.jpeg).toBuffer();
  } else if (normalizedExtension === ".png") {
    output = await pipeline
      .png({ ...config.png, palette: false })
      .toBuffer();
  } else {
    throw new Error(`Unsupported image extension: ${extension}`);
  }

  return { metadata, output, resized };
}

export async function estimateWebpBytes(input, config) {
  const metadata = await sharp(input, { failOn: "warning" }).metadata();
  const { pipeline } = createImagePipeline(input, metadata, config);
  return (await pipeline.webp(config.webpReport).toBuffer()).length;
}

export async function inspectAsset(filePath) {
  const [input, fileStats] = await Promise.all([readFile(filePath), stat(filePath)]);
  const metadata = await sharp(input, { failOn: "warning" }).metadata();
  return {
    input,
    metadata,
    sha256: sha256(input),
    size: fileStats.size,
  };
}

export function shouldKeepOptimizedOutput(originalBytes, outputBytes, resized, config) {
  if (outputBytes >= originalBytes) {
    return false;
  }
  if (resized) {
    return true;
  }

  const savingsPercent = ((originalBytes - outputBytes) / originalBytes) * 100;
  return savingsPercent >= config.minimumSavingsPercent;
}

export function summarizeManifest(manifest, currentHashes = new Map()) {
  const currentEntries = Object.entries(manifest.entries ?? {}).filter(
    ([assetPath, entry]) =>
      currentHashes.size === 0 || currentHashes.get(assetPath) === entry.optimizedSha256,
  );
  const originalBytes = currentEntries.reduce(
    (total, [, entry]) => total + entry.originalBytes,
    0,
  );
  const optimizedBytes = currentEntries.reduce(
    (total, [, entry]) => total + entry.optimizedBytes,
    0,
  );

  return {
    optimizedAssets: currentEntries.length,
    originalBytes,
    optimizedBytes,
    savedBytes: originalBytes - optimizedBytes,
  };
}
