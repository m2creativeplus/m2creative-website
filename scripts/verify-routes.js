/* eslint-disable */
const fs = require("fs");
const path = require("path");

const nextAppDir = path.join(__dirname, "..", ".next", "server", "app");
const outDir = path.join(__dirname, "..", "out");

console.log("=========================================");
console.log("M2 QA: Post-Build Route Verification");
console.log("=========================================");

const targetDir = fs.existsSync(nextAppDir) ? nextAppDir : outDir;
const isSsrBuild = targetDir === nextAppDir;

if (!fs.existsSync(targetDir)) {
  console.error("FATAL: Neither .next/server/app nor out directory found. Run 'npm run build' first.");
  process.exit(1);
}

const expectedRoutes = [
  "",
  "about",
  "what-we-do",
  "services",
  "products",
  "portfolio",
  "contact",
  "industries",
  "insights",
  "opportunities",
  "privacy",
  "terms",
  "disclaimer",
  "accessibility",
  "careers",
  "studio",
  "login",
  "admin",
  "search",
];
const catchAllFallback = isSsrBuild && fs.existsSync(path.join(targetDir, "[...slug]", "page.js"));
const missingRoutes = expectedRoutes.filter((route) => {
  if (isSsrBuild) {
    if (!route) return !fs.existsSync(path.join(targetDir, "page.js")) && !fs.existsSync(path.join(targetDir, "index.html"));
    if (fs.existsSync(path.join(targetDir, route, "page.js")) || fs.existsSync(path.join(targetDir, `${route}.html`))) return false;
    return !catchAllFallback;
  }
  if (!route) return !fs.existsSync(path.join(targetDir, "index.html"));
  return !fs.existsSync(path.join(targetDir, `${route}.html`)) && !fs.existsSync(path.join(targetDir, route, "index.html"));
});

if (isSsrBuild) {
  for (const apiRoute of ["api/contact", "api/health"]) {
    if (!fs.existsSync(path.join(targetDir, apiRoute, "route.js"))) {
      missingRoutes.push(apiRoute);
    }
  }
}

if (missingRoutes.length > 0) {
  console.error(`QA Failed: Missing expected routes in ${path.basename(targetDir)}: ${missingRoutes.join(", ")}`);
  process.exit(1);
}

let artifactCount = 0;
function countFiles(dir) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) countFiles(full);
    else if (entry.endsWith(".html") || entry.endsWith(".js") || entry.endsWith(".json")) artifactCount++;
  }
}
countFiles(targetDir);

console.log(`QA Passed (${isSsrBuild ? "SSR .next/server/app" : "Static out"}): ${expectedRoutes.length} required routes verified, ${artifactCount} build artifacts checked.`);
process.exit(0);
