import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));

const breeds = readJson("data/breeds.json");
const foods = readJson("data/foods.json");
const consumables = readJson("data/consumables.json");
const site = readJson("content/site.json");

const errors = [];
const assert = (cond, msg) => { if (!cond) errors.push(msg); };

assert(typeof site.origin === "string" && site.origin.startsWith("https://"), "site.origin invalid");
assert(site.affiliate?.amazonAssociateTag === "nexeedpet-22", "amazonAssociateTag must be nexeedpet-22");

const breedSlugs = new Set();
for (const b of breeds) {
  assert(!breedSlugs.has(b.slug), "duplicate breed slug: " + b.slug);
  breedSlugs.add(b.slug);
  assert(b.species === "dog" || b.species === "cat", "invalid species: " + b.slug);
  assert(b.weightMinKg > 0 && b.weightMaxKg >= b.weightMinKg, "invalid weight range: " + b.slug);
  assert(b.typicalWeightKg >= b.weightMinKg && b.typicalWeightKg <= b.weightMaxKg, "typicalWeightKg out of range: " + b.slug);
}

const foodSlugs = new Set();
for (const f of foods) {
  assert(!foodSlugs.has(f.slug), "duplicate food slug: " + f.slug);
  foodSlugs.add(f.slug);
  assert(f.species === "dog" || f.species === "cat", "invalid food species: " + f.slug);
  assert(f.packageGrams > 0 && f.priceYen > 0, "invalid package/price: " + f.slug);
  assert(typeof f.sourceUrl === "string" && f.sourceUrl.startsWith("https://"), "missing sourceUrl: " + f.slug);
  assert(f.verifiedAt === "2026-12-23", "verifiedAt mismatch: " + f.slug);
  assert(Array.isArray(f.feedingTable) && f.feedingTable.length >= 2, "feedingTable too short: " + f.slug);
  for (let i = 1; i < f.feedingTable.length; i++) {
    assert(f.feedingTable[i].weightKg > f.feedingTable[i - 1].weightKg, "feedingTable weightKg not ascending: " + f.slug);
    assert(f.feedingTable[i].gramsPerDay > 0, "gramsPerDay <= 0: " + f.slug);
  }
}

const consSlugs = new Set();
for (const c of consumables) {
  assert(!consSlugs.has(c.slug), "duplicate consumable slug: " + c.slug);
  consSlugs.add(c.slug);
  assert(c.unitAmount > 0 && c.monthlyUsagePerPet > 0, "invalid consumable amounts: " + c.slug);
  assert(c.priceYen === null || c.priceYen > 0, "invalid consumable price: " + c.slug);
  assert(typeof c.sourceUrl === "string" && c.sourceUrl.startsWith("https://"), "missing sourceUrl: " + c.slug);
  assert(c.verifiedAt === "2026-12-23", "verifiedAt mismatch: " + c.slug);
}

if (errors.length > 0) {
  console.error("Validation failed:\n" + errors.map((e) => "- " + e).join("\n"));
  process.exit(1);
}
console.log(`Validation passed: ${breeds.length} breeds, ${foods.length} foods, ${consumables.length} consumables.`);
