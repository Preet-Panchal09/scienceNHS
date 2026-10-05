/**
 * Generate Supabase gallery_items rows for photos in a public/photos/events folder.
 *
 * Usage:
 *   node scripts/generate-event-gallery-items.mjs
 *   node scripts/generate-event-gallery-items.mjs --folder=Egg_Drop-25-26
 *   node scripts/generate-event-gallery-items.mjs --folder=Egg_Drop-25-26 --dry-run
 *   node scripts/generate-event-gallery-items.mjs --folder=Egg_Drop-25-26 --replace
 *
 * Requires in .env.local (or the environment):
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *
 * Rows match the gallery_items shape:
 *   collection_key  event:<folder-name>
 *   sort_order      0..n-1 (skips main.* primary image)
 *   data            { image, label, width, height, aspect, sublabel }
 */

import { createClient } from "@supabase/supabase-js";
import { existsSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { fileURLToPath } from "node:url";
import { loadEnvFile } from "node:process";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const eventsRoot = path.join(projectRoot, "public", "photos", "events");
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const PRIMARY_BASENAMES = new Set(["main"]);

if (existsSync(path.join(projectRoot, ".env.local"))) {
  loadEnvFile(path.join(projectRoot, ".env.local"));
}

function parseArgs(argv) {
  const options = {
    folder: null,
    dryRun: false,
    replace: false,
    startOrder: 0,
    includeMain: false,
  };

  for (const arg of argv) {
    if (arg === "--dry-run") {
      options.dryRun = true;
    } else if (arg === "--replace") {
      options.replace = true;
    } else if (arg === "--include-main") {
      options.includeMain = true;
    } else if (arg.startsWith("--folder=")) {
      options.folder = arg.slice("--folder=".length).trim();
    } else if (arg.startsWith("--start-order=")) {
      const value = Number(arg.slice("--start-order=".length));
      if (!Number.isInteger(value) || value < 0) {
        throw new Error("--start-order must be a non-negative integer");
      }
      options.startOrder = value;
    } else if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}\nRun with --help for usage.`);
    }
  }

  return options;
}

function printHelp() {
  console.log(`Generate gallery_items rows for an event photo folder.

Usage:
  node scripts/generate-event-gallery-items.mjs [options]

Options:
  --folder=<name>     Event folder under public/photos/events (skip interactive pick)
  --dry-run           Print rows without writing to Supabase
  --replace           Delete existing rows for the collection before inserting
  --include-main      Include main.* images (excluded by default as primary cover)
  --start-order=<n>   First sort_order value (default: 0)
  --help              Show this help

Environment:
  NEXT_PUBLIC_SUPABASE_URL
  SUPABASE_SERVICE_ROLE_KEY
`);
}

function humanizeFolderName(folderName) {
  return folderName
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isImageFile(fileName) {
  return IMAGE_EXTENSIONS.has(path.extname(fileName).toLowerCase());
}

function isPrimaryImage(fileName) {
  return PRIMARY_BASENAMES.has(path.parse(fileName).name.toLowerCase());
}

async function listEventFolders() {
  const entries = await readdir(eventsRoot, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));
}

async function promptForFolder(folders) {
  console.log("\nEvent photo folders under public/photos/events:\n");
  folders.forEach((name, index) => {
    console.log(`  ${String(index + 1).padStart(2, " ")}. ${name}`);
  });
  console.log("");

  const rl = createInterface({ input, output });
  try {
    while (true) {
      const answer = (await rl.question("Select a folder by number or name: ")).trim();
      if (!answer) continue;

      const asNumber = Number(answer);
      if (Number.isInteger(asNumber) && asNumber >= 1 && asNumber <= folders.length) {
        return folders[asNumber - 1];
      }

      const exact = folders.find((name) => name === answer);
      if (exact) return exact;

      const caseInsensitive = folders.find(
        (name) => name.toLowerCase() === answer.toLowerCase(),
      );
      if (caseInsensitive) return caseInsensitive;

      console.log("Invalid selection. Enter a listed number or exact folder name.");
    }
  } finally {
    rl.close();
  }
}

async function listGalleryImages(folderName, includeMain) {
  const folderPath = path.join(eventsRoot, folderName);
  const entries = await readdir(folderPath);
  const files = [];

  for (const fileName of entries) {
    if (!isImageFile(fileName)) continue;
    if (!includeMain && isPrimaryImage(fileName)) continue;

    const absolutePath = path.join(folderPath, fileName);
    const info = await stat(absolutePath);
    if (!info.isFile()) continue;

    files.push(fileName);
  }

  // Natural-ish order: numeric names first, then the rest alphabetically.
  files.sort((a, b) => {
    const aNum = Number.parseInt(path.parse(a).name, 10);
    const bNum = Number.parseInt(path.parse(b).name, 10);
    const aIsNum = Number.isFinite(aNum) && String(aNum) === path.parse(a).name;
    const bIsNum = Number.isFinite(bNum) && String(bNum) === path.parse(b).name;
    if (aIsNum && bIsNum) return aNum - bNum;
    if (aIsNum) return -1;
    if (bIsNum) return 1;
    return a.localeCompare(b, undefined, { sensitivity: "base" });
  });

  return files;
}

async function buildGalleryRows(folderName, fileNames, startOrder) {
  const labelBase = humanizeFolderName(folderName);
  const collectionKey = `event:${folderName}`;
  const rows = [];

  for (let index = 0; index < fileNames.length; index += 1) {
    const fileName = fileNames[index];
    const absolutePath = path.join(eventsRoot, folderName, fileName);
    const metadata = await sharp(absolutePath).metadata();

    if (!metadata.width || !metadata.height) {
      throw new Error(`Could not read dimensions for ${fileName}`);
    }

    const width = metadata.width;
    const height = metadata.height;
    const sortOrder = startOrder + index;
    const imagePath = `/photos/events/${folderName}/${fileName}`;

    if (/[\s?#]/.test(imagePath)) {
      throw new Error(
        `Image path contains unsafe characters (spaces/query/hash): ${imagePath}. Rename the file or folder first.`,
      );
    }

    rows.push({
      collection_key: collectionKey,
      sort_order: sortOrder,
      data: {
        image: imagePath,
        label: `${labelBase} ${index + 1}`,
        width,
        height,
        aspect: `aspect-[${width}/${height}]`,
        sublabel: "Event Gallery",
      },
    });
  }

  return { collectionKey, rows };
}

function createServiceClient() {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL is required in .env.local.");
  }
  if (!serviceRoleKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY is required in .env.local (writes need the service role).",
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function fetchExistingOrders(supabase, collectionKey) {
  const { data, error } = await supabase
    .from("gallery_items")
    .select("sort_order")
    .eq("collection_key", collectionKey)
    .order("sort_order", { ascending: true });

  if (error) {
    throw new Error(`Failed to read existing gallery_items: ${error.message}`);
  }

  return (data ?? []).map((row) => row.sort_order);
}

async function deleteCollection(supabase, collectionKey) {
  const { error } = await supabase
    .from("gallery_items")
    .delete()
    .eq("collection_key", collectionKey);

  if (error) {
    throw new Error(`Failed to delete existing rows: ${error.message}`);
  }
}

async function insertRows(supabase, rows) {
  const { error } = await supabase.from("gallery_items").insert(rows);
  if (error) {
    throw new Error(`Failed to insert gallery_items: ${error.message}`);
  }
}

function printPreview(collectionKey, rows) {
  console.log(`\ncollection_key: ${collectionKey}`);
  console.log(`rows: ${rows.length}\n`);
  for (const row of rows) {
    console.log(
      `  sort_order=${row.sort_order}  ${row.data.image}  (${row.data.width}x${row.data.height})`,
    );
    console.log(`    label: ${row.data.label}`);
  }
  console.log("");
}

async function confirmWrite(message) {
  const rl = createInterface({ input, output });
  try {
    const answer = (await rl.question(`${message} [y/N] `)).trim().toLowerCase();
    return answer === "y" || answer === "yes";
  } finally {
    rl.close();
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const folders = await listEventFolders();

  if (folders.length === 0) {
    throw new Error(`No event folders found under ${eventsRoot}`);
  }

  let folderName = options.folder;
  if (folderName) {
    if (!folders.includes(folderName)) {
      throw new Error(
        `Folder "${folderName}" was not found under public/photos/events. Available:\n  ${folders.join("\n  ")}`,
      );
    }
  } else {
    folderName = await promptForFolder(folders);
  }

  const fileNames = await listGalleryImages(folderName, options.includeMain);
  if (fileNames.length === 0) {
    throw new Error(
      `No gallery images found in public/photos/events/${folderName}` +
        (options.includeMain ? "." : " (main.* is excluded by default; use --include-main to keep it)."),
    );
  }

  const { collectionKey, rows } = await buildGalleryRows(
    folderName,
    fileNames,
    options.startOrder,
  );

  printPreview(collectionKey, rows);

  if (options.dryRun) {
    console.log("Dry run only — no Supabase changes were made.");
    return;
  }

  const supabase = createServiceClient();
  const existingOrders = await fetchExistingOrders(supabase, collectionKey);

  if (existingOrders.length > 0) {
    console.log(
      `Found ${existingOrders.length} existing row(s) for ${collectionKey} ` +
        `(sort_order: ${existingOrders.join(", ")}).`,
    );

    if (!options.replace) {
      const overlapping = rows
        .map((row) => row.sort_order)
        .filter((order) => existingOrders.includes(order));

      if (overlapping.length > 0) {
        throw new Error(
          `sort_order conflict(s) with existing rows: ${overlapping.join(", ")}. ` +
            `Re-run with --replace to delete the collection first, or choose --start-order above the max.`,
        );
      }
    }
  }

  const action = options.replace
    ? `Replace ${existingOrders.length} existing row(s) and insert ${rows.length} new row(s)`
    : `Insert ${rows.length} new row(s)`;

  const ok = await confirmWrite(`${action} into gallery_items?`);
  if (!ok) {
    console.log("Cancelled — no changes made.");
    return;
  }

  if (options.replace && existingOrders.length > 0) {
    await deleteCollection(supabase, collectionKey);
    console.log(`Deleted existing rows for ${collectionKey}.`);
  }

  await insertRows(supabase, rows);
  console.log(
    `Inserted ${rows.length} gallery_items row(s) for ${collectionKey}. ` +
      `Set events.gallery_collection to "${collectionKey}" on the matching event if it is not already linked.`,
  );
}

try {
  await main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
