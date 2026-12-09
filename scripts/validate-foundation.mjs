import { readFile } from "node:fs/promises";
import { access } from "node:fs/promises";

const requiredFiles = [
  "README.md",
  "docs/ARCHITECTURE.md",
  "docs/PRODUCTION-WORKFLOW.md",
  "docs/STATUS-MODEL.md",
  "docs/AUTONOMY-AND-LIMITS.md",
  "config/game-registry.json"
];

const errors = [];

for (const file of requiredFiles) {
  try {
    await access(file);
  } catch {
    errors.push(`Missing required file: ${file}`);
  }
}

try {
  const raw = await readFile("config/game-registry.json", "utf8");
  const registry = JSON.parse(raw);

  if (registry.registry_version !== "1.0.0") {
    errors.push("Unexpected registry_version.");
  }
  if (!Array.isArray(registry.projects)) {
    errors.push("Registry projects must be an array.");
  }
  if (!Array.isArray(registry.status_vocabulary)) {
    errors.push("Registry status_vocabulary must be an array.");
  }
} catch (error) {
  errors.push(`Registry JSON validation failed: ${error.message}`);
}

if (errors.length > 0) {
  console.error("BGS FOUNDATION CHECK: FAILED");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("BGS FOUNDATION CHECK: PASSED");
  console.log(`Checked ${requiredFiles.length} required files and registry structure.`);
}
