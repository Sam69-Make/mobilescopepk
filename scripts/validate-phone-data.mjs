
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const rootDir = process.cwd();
const jsDir = path.join(rootDir, "js");

if (!fs.existsSync(jsDir)) {
  console.error("ERROR: js directory not found.");
  process.exit(1);
}

const VALID_MARKET_CATEGORIES = new Set([
  "Launched",
  "Latest",
  "Coming Soon",
  "Old"
]);

const VALID_DEVICE_TYPES = new Set([
  "Smartphone",
  "Feature Phone",
  "Tablet"
]);

const VALID_PTA_STATUSES = new Set([
  "PTA Approved",
  "PTA Tax Applicable",
  "Unverified",
  ""
]);

const VALID_APPROVAL_STATUSES = new Set([
  "pending",
  "review",
  "approved",
  "rejected"
]);

const dataFiles = fs.readdirSync(jsDir)
  .filter(file =>
    file.endsWith("-data.js") &&
    file !== "watches-data.js"
  )
  .sort();

const allRecords = [];
const fileCounts = {};
const parseErrors = [];

for (const file of dataFiles) {
  const fullPath = path.join(jsDir, file);
  const code = fs.readFileSync(fullPath, "utf8");

  const sandbox = {
    console
  };

  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  try {
    vm.runInNewContext(code, sandbox, {
      filename: file,
      timeout: 10000
    });

    const records = sandbox.MOBILESCOPE_PHONES;

    if (!Array.isArray(records)) {
      parseErrors.push({
        file,
        error: "MOBILESCOPE_PHONES array not found"
      });
      continue;
    }

    fileCounts[file] = records.length;

    records.forEach((item, index) => {
      allRecords.push({
        file,
        index,
        item
      });
    });

  } catch (error) {
    parseErrors.push({
      file,
      error: error.message
    });
  }
}

const seenIds = new Map();

const duplicateIds = [];
const missingFields = [];
const schemaIssues = [];
const missingApproval = [];

function addIssue(collection, file, index, id, issue) {
  collection.push({
    file,
    index,
    id: id || "(missing)",
    issue
  });
}

for (const { file, index, item } of allRecords) {
  if (!item || typeof item !== "object" || Array.isArray(item)) {
    addIssue(
      missingFields,
      file,
      index,
      "",
      "Invalid phone record: expected an object"
    );
    continue;
  }

  const id = String(item.id || "").trim();
  const name = String(item.name || "").trim();
  const brand = String(item.brand || "").trim();
  const deviceType = String(item.deviceType || "").trim();
  const status = String(item.status || "").trim();
  const updated = String(item.updated || "").trim();

  // Required fields

  const requiredFields = {
    id,
    name,
    brand,
    deviceType,
    status,
    updated
  };

  const missing = Object.entries(requiredFields)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missing.length > 0) {
    addIssue(
      missingFields,
      file,
      index,
      id,
      "Missing required fields: " + missing.join(", ")
    );
  }

  // ID validation

  if (id && (id.length < 2 || !/^[a-z0-9-]+$/.test(id))) {
    addIssue(
      schemaIssues,
      file,
      index,
      id,
      "Invalid ID format"
    );
  }

  // Duplicate ID validation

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

  // Device type validation

  if (
    deviceType &&
    !VALID_DEVICE_TYPES.has(deviceType)
  ) {
    addIssue(
      schemaIssues,
      file,
      index,
      id,
      `Invalid deviceType: ${deviceType}`
    );
  }

  // Market category validation

  if (
    item.marketCategory !== undefined &&
    !VALID_MARKET_CATEGORIES.has(item.marketCategory)
  ) {
    addIssue(
      schemaIssues,
      file,
      index,
      id,
      `Invalid marketCategory: ${item.marketCategory}`
    );
  }

  // PTA status validation

  if (
    item.ptaStatus !== undefined &&
    !VALID_PTA_STATUSES.has(item.ptaStatus)
  ) {
    addIssue(
      schemaIssues,
      file,
      index,
      id,
      `Invalid ptaStatus: ${item.ptaStatus}`
    );
  }

  // Price validation

  if (
    item.priceNum !== undefined &&
    item.priceNum !== null &&
    (
      typeof item.priceNum !== "number" ||
      !Number.isFinite(item.priceNum) ||
      item.priceNum < 0
    )
  ) {
    addIssue(
      schemaIssues,
      file,
      index,
      id,
      "Invalid priceNum: expected a non-negative number or null"
    );
  }

  // Verification validation

  if (
    item.verification !== undefined &&
    (
      !item.verification ||
      typeof item.verification !== "object" ||
      Array.isArray(item.verification)
    )
  ) {
    addIssue(
      schemaIssues,
      file,
      index,
      id,
      "Invalid verification object"
    );
  } else if (item.verification) {
    const approval = item.verification.approvalStatus;

    if (
      approval !== undefined &&
      !VALID_APPROVAL_STATUSES.has(approval)
    ) {
      addIssue(
        schemaIssues,
        file,
        index,
        id,
        `Invalid verification.approvalStatus: ${approval}`
      );
    }

    if (approval === undefined || approval === "") {
      missingApproval.push({
        file,
        index,
        id
      });
    }
  } else {
    missingApproval.push({
      file,
      index,
      id
    });
  }

  // Image validation

  for (const field of ["image", "img", "thumb"]) {
    if (
      item[field] !== undefined &&
      item[field] !== null &&
      typeof item[field] !== "string"
    ) {
      addIssue(
        schemaIssues,
        file,
        index,
        id,
        `Invalid image field type: ${field}`
      );
    }
  }

  // Gallery validation

  if (
    item.gallery !== undefined &&
    !Array.isArray(item.gallery)
  ) {
    addIssue(
      schemaIssues,
      file,
      index,
      id,
      "Gallery must be an array"
    );
  }
}

// Final report

const report = {
  project: "MobileScopePk",
  reportVersion: 2,
  generatedAt: new Date().toISOString(),

  filesScanned: dataFiles.length,
  totalRecords: allRecords.length,
  uniqueIds: seenIds.size,

  duplicateCount: duplicateIds.length,
  missingCoreFieldsCount: missingFields.length,
  schemaIssuesCount: schemaIssues.length,
  missingApprovalStatusCount: missingApproval.length,
  parseErrorCount: parseErrors.length,

  fileCounts,

  parseErrors: parseErrors.slice(0, 20),
  sampleDuplicates: duplicateIds.slice(0, 20),
  sampleMissing: missingFields.slice(0, 20),
  sampleSchemaIssues: schemaIssues.slice(0, 20),
  sampleMissingApproval: missingApproval.slice(0, 20)
};

console.log(
  "\n========== MOBILESCOPEPK VALIDATION REPORT ==========\n"
);

console.log(JSON.stringify(report, null, 2));

console.log(
  "\n=====================================================\n"
);

const hasBlockingErrors =
  parseErrors.length > 0 ||
  duplicateIds.length > 0 ||
  missingFields.length > 0 ||
  schemaIssues.length > 0;

if (hasBlockingErrors) {
  console.error("VALIDATION FAILED: Issues require review.");
  process.exitCode = 1;
} else {
  console.log("VALIDATION PASSED: No blocking errors found.");
  console.log(
    "Missing approval metadata:",
    missingApproval.length
  );
}
