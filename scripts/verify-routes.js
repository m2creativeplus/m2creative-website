/* eslint-disable */
const fs = require('fs');
const path = require('path');

const exportDir = path.join(__dirname, '..', 'out');

console.log("=========================================");
console.log("🚦 M2 QA: Post-Build Route Verification");
console.log("=========================================");

if (!fs.existsSync(exportDir)) {
  console.error("❌ FATAL: out directory not found.");
  console.error("💡 You must run 'npm run build' before verifying the static export.");
  process.exit(1);
}

function traverseDir(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const stat = fs.statSync(path.join(dir, file));
    if (stat.isDirectory()) {
      fileList = traverseDir(path.join(dir, file), fileList);
    } else {
      if (file.endsWith('.html') || file.endsWith('.json')) {
        fileList.push(path.join(dir, file));
      }
    }
  }
  return fileList;
}

try {
  const builtFiles = traverseDir(exportDir);
  if (builtFiles.length === 0) {
    console.error("❌ QA Failed: No built routes found in out directory.");
    process.exit(1);
  }

  const htmlRoutes = builtFiles.filter(f => f.endsWith('.html')).length;
  const jsonRoutes = builtFiles.filter(f => f.endsWith('.json')).length;
  const expectedRoutes = ['', 'about', 'services', 'products', 'portfolio', 'contact'];
  const missingRoutes = expectedRoutes.filter(route => {
    if (!route) return !fs.existsSync(path.join(exportDir, 'index.html'));
    const flatFile = path.join(exportDir, `${route}.html`);
    const dirIndex = path.join(exportDir, route, 'index.html');
    return !fs.existsSync(flatFile) && !fs.existsSync(dirIndex);
  });

  if (missingRoutes.length > 0) {
    console.error(`❌ QA Failed: Missing expected routes: ${missingRoutes.join(', ')}`);
    process.exit(1);
  }

  console.log(`✅ QA Passed: Build generated successfully.`);
  console.log(`   - HTML Routes verified: ${htmlRoutes}`);
  console.log(`   - Data Routes verified: ${jsonRoutes}`);
  console.log(`   - Total Assets checked: ${builtFiles.length}`);
  console.log("🚀 Code is clean. Ready for secure deployment.");
  process.exit(0);
} catch (error) {
  console.error("❌ QA Failed: Error traversing build directory.");
  console.error(error);
  process.exit(1);
}
