import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const rootDir = process.cwd();
const reportDir = path.join(rootDir, "data", "reports");
fs.mkdirSync(reportDir, { recursive": true });

const dataFile = path.join(rootDir, "js", "phones-data.js");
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

let verified = 0;
let pending = 0;
let withImage = 0;

for (const item of list) {
  const vStatus = item?.verification?.status;
  if (vStatus === "verified") verified += 1;
  else pending += 1;

  if (item?.image || item?.img || item?.thumb) withImage += 1;
}

const report = {
  generatedAt: new Date().toISOString(),
  totalPhones: list.length,
  verifiedCount: verified,
  pendingCount: pending,
  withImageCount: withImage,
  withoutImageCount: Math.max(0, list.length - withImage)
};

const outPath = path.join(reportDir, "audit-summary.json");
fs.writeFileSync(outPath, JSON.stringify(report, null, 2), "utf8");
console.log("Report saved to:", outPath);
console.log(JSON.stringify(report, null, 2));
