import fs from "node:fs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const manifest = JSON.parse(fs.readFileSync("module.json", "utf8"));
assert.equal(manifest.id, "dnd5e-russian-terms", "Module id must match the Foundry package folder");
assert.match(manifest.version, /^\d+\.\d+\.\d+$/, "Module version must use semantic versioning");
assert.equal(manifest.compatibility.minimum, "14");
assert.ok(fs.existsSync("scripts/translation-overrides.js"));
assert.ok(fs.existsSync("README.md"));
assert.ok(fs.existsSync("CHANGELOG.md"));
assert.ok(fs.existsSync("LICENSE"));

const js = fs.readFileSync("scripts/translation-overrides.js", "utf8");
for (const term of ["Телосложение", "Восприятие", "Бонус мастерства", "Уход за животными", "Выступление", "Спасбросок", "Заговоры"]) {
  assert.ok(js.includes(term), `Expected terminology not found in module script: ${term}`);
}

execFileSync(process.execPath, ["--check", "scripts/translation-overrides.js"], { stdio: "inherit" });
console.log(`Validation passed for ${manifest.id} ${manifest.version}.`);
