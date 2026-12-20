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
  "industries",
  "products",
  "portfolio",
  "portfolio/moad-audit",
  "insights/articles",
  "insights/case-studies",
  "search",
  "studio",
  "contact",
  "sitemap.xml",
  "robots.txt",
];

function existsRoute(route) {
  if (isSsrBuild) {
    if (!route) {
      return (
        fs.existsSync(path.join(targetDir, "page.js")) ||
        fs.existsSync(path.join(targetDir, "index.html"))
      );
    }
    if (route === "sitemap.xml" || route === "robots.txt") {
      return (
        fs.existsSync(path.join(targetDir, route, "route.js")) ||
        fs.existsSync(path.join(targetDir, `${route}.body`)) ||
        fs.existsSync(path.join(targetDir, route))
      );
    }
    return (
      fs.existsSync(path.join(targetDir, route, "page.js")) ||
      fs.existsSync(path.join(targetDir, `${route}.html`))
    );
  }
  if (!route) return fs.existsSync(path.join(targetDir, "index.html"));
  return (
    fs.existsSync(path.join(targetDir, `${route}.html`)) ||
    fs.existsSync(path.join(targetDir, route, "index.html"))
  );
}

const missingRoutes = expectedRoutes.filter((route) => !existsRoute(route));

// Verify catch-all route handler exists for dynamic pre-rendered paths (Footer/Navbar subroutes)
const catchAllExists = isSsrBuild
  ? fs.existsSync(path.join(targetDir, "[...slug]", "page.js"))
  : fs.existsSync(path.join(targetDir, "insights.html")) && fs.existsSync(path.join(targetDir, "careers.html"));

if (missingRoutes.length > 0 || !catchAllExists) {
  console.error(
    `QA Failed: Missing expected routes in ${path.basename(targetDir)}: ${missingRoutes.join(", ")}${
      catchAllExists ? "" : " [...slug]"
    }`
  );
  process.exit(1);
}

const publicFavicon = path.join(__dirname, "..", "public", "favicon.ico");
if (!fs.existsSync(publicFavicon)) {
  console.error("QA Failed: public/favicon.ico missing.");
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

console.log(
  `QA Passed (${isSsrBuild ? "SSR .next/server/app" : "Static out"}): ${expectedRoutes.length} core routes + catch-all + favicon verified, ${artifactCount} build artifacts checked.`
);
process.exit(0);
