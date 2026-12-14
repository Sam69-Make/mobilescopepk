import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const rootDir = process.cwd();
const dataFile = path.join(rootDir, "js", "phones-data.js");

if (!fs.existsSync(dataFile)) {
  console.error("Missing js/phones-data.js");
  process.exit(1);
}

const code = fs.readFileSync(dataFile, "utf8");
const sandbox = { window: {}, globalThis: {} };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(code, sandbox, { filename: "phones-data.js" });

const list =
  (Array.isArray(sandbox.window.MOBILESCOPE_PHONES) && sandbox.window.MOBILESCOPE_PHONES) ||
  (Array.isArray(sandbox.window.PHONES_DATA) && sandbox.window.PHONES_DATA) ||
  (Array.isArray(sandbox.window.PHONES) && sandbox.window.PHONES) ||
  [];

const seenIds = new Map();
const duplicateIds = [];
const missingFields = [];

list.forEach((item, index) => {
  if (!item || typeof item !== "object") {
    missingFields.push({ index, reason: "Non-object entry" });
    return;
  }
  const id = String(item.id || item.slug || "").trim();
  const name = String(item.name || item.model || "").trim();
  const brand = String(item.brand || "").trim();

  if (!id || !name || !brand) {
    missingFields.push({ index, id: id || "(missing)", name: name || "(missing)", brand: brand || "(missing)" });
  }

  if (id) {
    if (seenIds.has(id)) {
      duplicateIds.push({ id, firstIndex: seenIds.get(id), duplicateIndex: index });
    } else {
      seenIds.set(id, index);
    }
  }
});

console.log(JSON.stringify({
  totalRecords: list.length,
  uniqueIds: seenIds.size,
  duplicateCount: duplicateIds.length,
  missingCoreFieldsCount: missingFields.length,
  sampleDuplicates: duplicateIds.slice(0, 10),
  sampleMissing: missingFields.slice(0, 10)
}, null, 2));

