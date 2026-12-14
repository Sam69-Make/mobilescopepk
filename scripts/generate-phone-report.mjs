import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const rootDir = process.cwd();
const jsDir = path.join(rootDir, "js");
const reportDir = path.join(rootDir, "data", "reports");
fs.mkdirSync(reportDir, { recursive: true });

const dataFiles = fs
  .readdirSync(jsDir)
  .filter((f) => f.endsWith("-data.js") && f !== "watches-data.js")
  .sort();

let totalPhones = 0;
let verifiedCount = 0;
let pendingCount = 0;
let withImageCount = 0;
const byFile = {};

for (const file of dataFiles) {
  const fullPath = path.join(jsDir, file);
  const code = fs.readFileSync(fullPath, "utf8");
  const sandbox = { window: {}, globalThis: {} };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  try {
    vm.runInNewContext(code, sandbox, { filename: file });
  } catch {
    continue;
  }

  let foundArray = [];
  for (const val of Object.values(sandbox.window)) {
    if (Array.isArray(val) && val.length > 0 && typeof val[0] === "object") {
      foundArray = val;
      break;
    }
  }

  let fileWithImg = 0;
  for (const item of foundArray) {
    totalPhones += 1;
    if (item?.verification?.status === "verified") verifiedCount += 1;
    else pendingCount += 1;

    if (item?.image || item?.img || item?.thumb) {
      withImageCount += 1;
      fileWithImg += 1;
    }
  }

  byFile[file] = {
    count: foundArray.length,
    withImage: fileWithImg
  };
}

const report = {
  generatedAt: new Date().toISOString(),
  filesScanned: dataFiles.length,
  totalPhones,
  verifiedCount,
  pendingCount,
  withImageCount,
  withoutImageCount: Math.max(0, totalPhones - withImageCount),
  byFile
};

const outPath = path.join(reportDir, "audit-summary.json");
fs.writeFileSync(outPath, JSON.stringify(report, null, 2), "utf8");
console.log("Report saved to:", outPath);
console.log(JSON.stringify(report, null, 2));
