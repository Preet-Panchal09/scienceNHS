import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  MANIFEST_PATH,
  estimateWebpBytes,
  inspectAsset,
  isManifestCurrent,
  isOversizedAsset,
  listImageAssets,
  loadAssetConfig,
  normalizeAssetPath,
  optimizeAssetBuffer,
  shouldKeepOptimizedOutput,
  summarizeManifest,
} from "./lib/asset-optimization.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(projectRoot, MANIFEST_PATH);
const args = new Set(process.argv.slice(2));
const writeChanges = args.has("--write");
const checkOnly = args.has("--check");
const estimateModern = args.has("--estimate-modern");
const jsonOutput = args.has("--json");

if (writeChanges && checkOnly) {
  throw new Error("Choose either --write or --check, not both.");
}

async function loadManifest(configVersion) {
  try {
    const parsed = JSON.parse(await readFile(manifestPath, "utf8"));
    return parsed.version === configVersion
      ? parsed
      : { version: configVersion, entries: {} };
  } catch (error) {
    if (error?.code === "ENOENT") {
      return { version: configVersion, entries: {} };
    }
    throw error;
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KiB`;
  return `${(bytes / 1024 ** 2).toFixed(2)} MiB`;
}

async function main() {
  const config = await loadAssetConfig(projectRoot);
  const manifest = await loadManifest(config.version);
  const files = await listImageAssets(projectRoot, config);
  const currentHashes = new Map();
  const pending = [];
  const results = [];
  let currentImageBytes = 0;
  let projectedWebpBytes = 0;

  for (const filePath of files) {
    const relativePath = normalizeAssetPath(path.relative(projectRoot, filePath));
    const inspected = await inspectAsset(filePath);
    currentHashes.set(relativePath, inspected.sha256);
    currentImageBytes += inspected.size;

    if (estimateModern) {
      projectedWebpBytes += await estimateWebpBytes(inspected.input, config);
    }

    const oversized = isOversizedAsset(
      {
        size: inspected.size,
        width: inspected.metadata.width,
        height: inspected.metadata.height,
      },
      config,
    );
    const current = isManifestCurrent(
      manifest.entries[relativePath],
      inspected.sha256,
      config,
    );

    if (!oversized || current) {
      continue;
    }

    pending.push(relativePath);
    if (!writeChanges) {
      continue;
    }

    const { output, resized } = await optimizeAssetBuffer(
      inspected.input,
      path.extname(filePath),
      config,
    );
    if (
      !shouldKeepOptimizedOutput(
        inspected.size,
        output.length,
        resized,
        config,
      )
    ) {
      results.push({ path: relativePath, status: "unchanged", bytes: inspected.size });
      manifest.entries[relativePath] = {
        configVersion: config.version,
        originalBytes: inspected.size,
        optimizedBytes: inspected.size,
        optimizedSha256: inspected.sha256,
      };
      continue;
    }

    const temporaryPath = `${filePath}.asset-optimization-${process.pid}.tmp`;
    const backupPath = `${filePath}.asset-optimization-${process.pid}.backup`;
    await writeFile(temporaryPath, output, { flag: "wx" });
    try {
      await rename(filePath, backupPath);
      await rename(temporaryPath, filePath);
      await unlink(backupPath);
    } catch (error) {
      await unlink(temporaryPath).catch(() => undefined);
      await rename(backupPath, filePath).catch(() => undefined);
      throw error;
    }

    const outputHash = (await inspectAsset(filePath)).sha256;
    currentHashes.set(relativePath, outputHash);
    manifest.entries[relativePath] = {
      configVersion: config.version,
      originalBytes: inspected.size,
      optimizedBytes: output.length,
      optimizedSha256: outputHash,
    };
    results.push({
      path: relativePath,
      status: "optimized",
      beforeBytes: inspected.size,
      afterBytes: output.length,
      resized,
    });
  }

  for (const assetPath of Object.keys(manifest.entries)) {
    if (!currentHashes.has(assetPath)) {
      delete manifest.entries[assetPath];
    }
  }

  if (writeChanges) {
    const orderedEntries = Object.fromEntries(
      Object.entries(manifest.entries).sort(([left], [right]) =>
        left.localeCompare(right),
      ),
    );
    await mkdir(path.dirname(manifestPath), { recursive: true });
    await writeFile(
      manifestPath,
      `${JSON.stringify({ version: config.version, entries: orderedEntries }, null, 2)}\n`,
    );
  }

  const cumulative = summarizeManifest(manifest, currentHashes);
  const report = {
    scannedAssets: files.length,
    currentImageBytes,
    pendingAssets: writeChanges ? 0 : pending.length,
    cumulative,
    ...(estimateModern
      ? {
          projectedWebpBytes,
          projectedWebpSavingsBytes: currentImageBytes - projectedWebpBytes,
        }
      : {}),
    results,
  };

  if (jsonOutput) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`Scanned ${files.length} JPEG/PNG assets (${formatBytes(currentImageBytes)}).`);
    console.log(
      `Tracked optimization: ${cumulative.optimizedAssets} assets, ${formatBytes(cumulative.savedBytes)} saved ` +
        `(${formatBytes(cumulative.originalBytes)} -> ${formatBytes(cumulative.optimizedBytes)}).`,
    );
    if (estimateModern) {
      console.log(
        `Projected WebP transfer: ${formatBytes(projectedWebpBytes)} ` +
          `(${formatBytes(currentImageBytes - projectedWebpBytes)} below current sources).`,
      );
    }
    if (pending.length > 0 && !writeChanges) {
      console.log(`Assets requiring optimization: ${pending.length}.`);
      for (const assetPath of pending) console.log(`- ${assetPath}`);
    }
    for (const result of results) {
      if (result.status === "optimized") {
        console.log(
          `Optimized ${result.path}: ${formatBytes(result.beforeBytes)} -> ${formatBytes(result.afterBytes)}` +
            `${result.resized ? " (resized)" : ""}.`,
        );
      }
    }
  }

  if (checkOnly && pending.length > 0) {
    process.exitCode = 1;
  }
}

await main();
