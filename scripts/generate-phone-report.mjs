
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const rootDir = process.cwd();
const jsDir = path.join(rootDir, "js");
const reportDir = path.join(rootDir, "data", "reports");

if (!fs.existsSync(jsDir)) {
  console.error("ERROR: js directory not found.");
  process.exit(1);
}

fs.mkdirSync(reportDir, { recursive: true });

const dataFiles = fs
  .readdirSync(jsDir)
  .filter((file) => file.endsWith("-data.js" && file !== "watches-data.js"))
  .sort();

const totals = {
  totalPhones: 0,
  approvedCount: 0,
  pendingCount: 0,
  reviewCount: 0,
  rejectedCount: 0,
  unclassifiedCount: 0,
  withImageCount: 0,
  withoutImageCount: 0
};

const byFile = {};
const parseErrors = [];

for (const file of dataFiles) {
  const fullPath = path.join(jsDir, file);
  const code = fs.readFileSync(fullPath, "utf8");

  const sandbox = {
    window: {},
    console
  };

  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  try {
    vm.runInNewContext(code, sandbox, {
      filename: file,
      timeout: 5000
    });
  } catch (error) {
    parseErrors.push({
      file,
      error: error.message
    });
    continue;
  }

  const records = Array.isArray(sandbox.MOBILESCOPE_PHONES)
    ? sandbox.MOBILESCOPE_PHONES
    : [];

  const fileStats = {
    total: records.length,
    approved: 0,
    pending: 0,
    review: 0,
    rejected: 0,
    unclassified: 0,
    withImage: 0,
    withoutImage: 0
  };

  for (const phone of records) {
    totals.totalPhones++;

    const approvalStatus = String(
      phone?.verification?.approvalStatus || ""
    ).toLowerCase();

    if (approvalStatus === "approved") {
      totals.approvedCount++;
      fileStats.approved++;
    } else if (approvalStatus === "pending") {
      totals.pendingCount++;
      fileStats.pending++;
    } else if (approvalStatus === "review") {
      totals.reviewCount++;
      fileStats.review++;
    } else if (approvalStatus === "rejected") {
      totals.rejectedCount++;
      fileStats.rejected++;
    } else {
      totals.unclassifiedCount++;
      fileStats.unclassified++;
    }

    const hasImage = [
      phone?.image,
      phone?.img,
      phone?.thumb
    ].some((value) =>
      typeof value === "string" && value.trim().length > 0
    );

    if (hasImage) {
      totals.withImageCount++;
      fileStats.withImage++;
    } else {
      totals.withoutImageCount++;
      fileStats.withoutImage++;
    }
  }

  byFile[file] = fileStats;
}

const report = {
  generatedAt: new Date().toISOString(),
  project: "MobileScopePk",
  reportVersion: 2,
  filesScanned: dataFiles.length,
  ...totals,
  parseErrorCount: parseErrors.length,
  parseErrors,
  byFile
};

const outputPath = path.join(
  reportDir,
  "audit-summary.json"
);

fs.writeFileSync(
  outputPath,
  JSON.stringify(report, null, 2),
  "utf8"
);

console.log("MobileScopePk data report generated.");
console.log("Report saved:", outputPath);
console.log(JSON.stringify(report, null, 2));

if (parseErrors.length > 0) {
  console.error("WARNING: Some data files could not be parsed.");
  process.exitCode = 1;
}
