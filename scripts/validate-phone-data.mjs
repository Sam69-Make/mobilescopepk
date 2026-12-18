import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const rootDir = process.cwd();
const jsDir = path.join(rootDir, "js");

if (!fs.existsSync(jsDir)) {
  console.error("Missing js directory");
  process.exit(1);
}

const VALID_MARKET_CATEGORIES = new Set(["Launched", "Latest", "Coming Soon", "Old"]);
const VALID_DEVICE_TYPES = new Set(["Smartphone", "Feature Phone", "Tablet"]);
const VALID_PTA_STATUSES = new Set(["PTA Approved", "PTA Tax Applicable", "Unverified", ""]);
const VALID_APPROVAL_STATUSES = new Set(["pending", "review", "approved", "rejected"]);

const dataFiles = fs
  .readdirSync(jsDir)
  .filter((f) => f.endsWith("-data.js") && f !== "watches-data.js")
  .sort();

const allRecords = [];
const fileCounts = {};
const parseErrors = [];

for (const file of dataFiles) {
  const fullPath = path.join(jsDir, file);
  const code = fs.readFileSync(fullPath, "utf8");
  const sandbox = { window: {}, globalThis: {} };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  try {
    vm.runInNewContext(code, sandbox, { filename: file });
  } catch (err) {
    parseErrors.push({ file, error: err.message });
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
const schemaIssues = [];
const bannedTextHits = [];

function scanForBannedText(value, file, index, fieldPath) {
  if (typeof value === "string") {
    if (/not confirmed/i.test(value)) {
      bannedTextHits.push({ file, index, field: fieldPath, value });
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((v, i) => scanForBannedText(v, file, index, `${fieldPath}[${i}]`));
    return;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      scanForBannedText(v, file, index, fieldPath ? `${fieldPath}.${k}` : k);
    }
  }
}

allRecords.forEach(({ file, index, item }) => {
  if (!item || typeof item !== "object") {
    missingFields.push({ file, index, reason: "Non-object entry" });
    return;
  }

  const id = String(item.id || "").trim();
  const name = String(item.name || item.model || "").trim();
  const brand = String(item.brand || "").trim();
  const deviceType = String(item.deviceType || "").trim();
  const status = String(item.status || "").trim();
  const updated = String(item.updated || "").trim();

  if (!id || !name || !brand || !deviceType || !status || !updated) {
    missingFields.push({
      file,
      index,
      id: id || "(missing)",
      name: name || "(missing)",
      brand: brand || "(missing)",
      deviceType: deviceType || "(missing)",
      status: status || "(missing)",
      updated: updated || "(missing)"
    });
  }

  if (id && !/^[a-z0-9-]+$/.test(id)) {
    schemaIssues.push({ file, index, id, issue: "Invalid id format (expected kebab-case)" });
  }

  if (item.marketCategory !== undefined && !VALID_MARKET_CATEGORIES.has(item.marketCategory)) {
    schemaIssues.push({ file, index, id, issue: `Invalid marketCategory: ${item.marketCategory}` });
  }

  if (deviceType && !VALID_DEVICE_TYPES.has(deviceType)) {
    schemaIssues.push({ file, index, id, issue: `Invalid deviceType: ${deviceType}` });
  }

  if (item.ptaStatus !== undefined && !VALID_PTA_STATUSES.has(item.ptaStatus)) {
    schemaIssues.push({ file, index, id, issue: `Invalid ptaStatus: ${item.ptaStatus}` });
  }

  if (item.priceNum !== undefined && item.priceNum !== null && (typeof item.priceNum !== "number" || item.priceNum < 0)) {
    schemaIssues.push({ file, index, id, issue: "Invalid priceNum (must be number >= 0 or null)" });
  }

  const approval = item.verification?.approvalStatus;
  if (approval !== undefined && !VALID_APPROVAL_STATUSES.has(approval)) {
    schemaIssues.push({ file, index, id, issue: `Invalid verification.approvalStatus: ${approval}` });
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

  scanForBannedText(item, file, index, "");
});

const report = {
  filesScanned: dataFiles.length,
  parseErrorCount: parseErrors.length,
  totalRecords: allRecords.length,
  uniqueIds: seenIds.size,
  duplicateCount: duplicateIds.length,
  missingCoreFieldsCount: missingFields.length,
  schemaIssuesCount: schemaIssues.length,
  bannedTextCount: bannedTextHits.length,
  fileCounts,
  parseErrors: parseErrors.slice(0, 10),
  sampleDuplicates: duplicateIds.slice(0, 10),
  sampleMissing: missingFields.slice(0, 10),
  sampleSchemaIssues: schemaIssues.slice(0, 10),
  sampleBannedText: bannedTextHits.slice(0, 15)
};

console.log(JSON.stringify(report, null, 2));

const hasBlockingErrors =
  parseErrors.length > 0 ||
  duplicateIds.length > 0 ||
  missingFields.length > 0 ||
  schemaIssues.length > 0;

if (hasBlockingErrors) {
  process.exitCode = 1;
}
