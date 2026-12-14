import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const rootDir = process.cwd();
const jsDir = path.join(rootDir, "js");

if (!fs.existsSync(jsDir)) {
  console.error("Missing js directory");
  process.exit(1);
}

const dataFiles = fs
  .readdirSync(jsDir)
  .filter((f) => f.endsWith("-data.js") && f !== "watches-data.js")
  .sort();

const allRecords = [];
const fileCounts = {};

for (const file of dataFiles) {
  const fullPath = path.join(jsDir, file);
  const code = fs.readFileSync(fullPath, "utf8");
  const sandbox = { window: {}, globalThis: {} };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  try {
    vm.runInNewContext(code, sandbox, { filename: file });
  } catch (err) {
    console.warn(`Warning parsing ${file}: ${err.message}`);
    continue;
  }

  let foundArray = [];
  for (const val of Object.values(sandbox.window)) {
    if (Array.isArray(val) && val.length > 0 && typeof val[0] === "object") {
      foundArray = val;
      break;
    }
  }

  fileCounts[file] = foundArray.length;
  foundArray.forEach((item, index) => {
    allRecords.push({ file, index, item });
  });
}

const seenIds = new Map();
const duplicateIds = [];
const missingFields = [];

allRecords.forEach(({ file, index, item }) => {
  if (!item || typeof item !== "object") {
    missingFields.push({ file, index, reason: "Non-object entry" });
    return;
  }
  const id = String(item.id || item.slug || "").trim();
  const name = String(item.name || item.model || "").trim();
  const brand = String(item.brand || file.replace("-data.js", "")).trim();

  if (!id || !name || !brand) {
    missingFields.push({
      file,
      index,
      id: id || "(missing)",
      name: name || "(missing)",
      brand: brand || "(missing)"
    });
  }

  if (id) {
    if (seenIds.has(id)) {
      duplicateIds.push({
        id,
        first: seenIds.get(id),
        duplicate: `${file}#${index}`
      });
    } else {
      seenIds.set(id, `${file}#${index}`);
    }
  }
});

console.log(JSON.stringify({
  filesScanned: dataFiles.length,
  totalRecords: allRecords.length,
  uniqueIds: seenIds.size,
  duplicateCount: duplicateIds.length,
  missingCoreFieldsCount: missingFields.length,
  fileCounts,
  sampleDuplicates: duplicateIds.slice(0, 10),
  sampleMissing: missingFields.slice(0, 10)
}, null, 2));
