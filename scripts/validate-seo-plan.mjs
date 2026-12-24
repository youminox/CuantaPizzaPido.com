#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization & Vault Schedule Audit for data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const slugs = new Set();
const titles = new Set();
const keywords = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));

const validSubtypes = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);

const typeCounts = { transactional: 0, informational: 0 };
const subtypeCounts = {};
const statusCounts = { indexed: 0, vault: 0 };
const clusterIndexed = {};
const clusterTotal = {};
const dailyCounts = {};
let imageCount = 0;

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const normTitle = item.title.toLowerCase().trim();
  if (titles.has(normTitle)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(normTitle);

  const normKw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(normKw)) errors.push(`Duplicate primaryKeyword: ${item.primaryKeyword}`);
  keywords.add(normKw);

  typeCounts[item.type] = (typeCounts[item.type] || 0) + 1;
  statusCounts[item.seoStatus] = (statusCounts[item.seoStatus] || 0) + 1;
  clusterTotal[item.cluster] = (clusterTotal[item.cluster] || 0) + 1;

  if (item.seoStatus === "indexed") {
    clusterIndexed[item.cluster] = (clusterIndexed[item.cluster] || 0) + 1;
  } else {
    dailyCounts[item.releaseAt] = (dailyCounts[item.releaseAt] || 0) + 1;
  }

  if (item.type === "transactional") {
    if (!validSubtypes.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${item.slug}: ${item.transactionalSubtype}`);
    }
    subtypeCounts[item.transactionalSubtype] = (subtypeCounts[item.transactionalSubtype] || 0) + 1;
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
      errors.push(`Missing amazonBrandsModels on transactional ${item.slug}`);
    }
    if (item.minWords < 1100) errors.push(`minWords < 1100 on ${item.slug}`);
  } else {
    if (item.transactionalSubtype !== null) {
      errors.push(`Informational ${item.slug} must have transactionalSubtype: null`);
    }
    if (item.requiresImage) {
      errors.push(`Informational ${item.slug} must NOT require image`);
    }
    if (item.minWords < 850) errors.push(`minWords < 850 on ${item.slug}`);
  }

  if (item.requiresImage) {
    imageCount++;
    if (item.seoStatus !== "indexed") {
      errors.push(`Image item ${item.slug} MUST be in Day-1 indexed wave`);
    }
    if (!item.uniqueVisualBrief) {
      errors.push(`Image item ${item.slug} missing uniqueVisualBrief`);
    }
  }

  // Progressive interlinking check
  for (const rel of item.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`Broken relatedClusterSlug ${rel} on ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(
        `Future vault link violation: ${item.slug} (${item.releaseAt}) -> ${rel} (${target.releaseAt})`
      );
    }
  }
}

if (plan.length !== 280) errors.push(`Expected 280 total items, found ${plan.length}`);
if (typeCounts.transactional !== 150) errors.push(`Expected 150 transactional, found ${typeCounts.transactional}`);
if (typeCounts.informational !== 130) errors.push(`Expected 130 informational, found ${typeCounts.informational}`);
if (imageCount !== 20) errors.push(`Expected EXACTLY 20 requiresImage items, found ${imageCount}`);
if (statusCounts.indexed !== 56) errors.push(`Expected 56 indexed Day-1 (20%), found ${statusCounts.indexed}`);
if (statusCounts.vault !== 224) errors.push(`Expected 224 vault (80%), found ${statusCounts.vault}`);

for (const [c, cnt] of Object.entries(clusterIndexed)) {
  if (cnt < 3) errors.push(`Cluster ${c} has fewer than 3 Day-1 indexed articles (${cnt})`);
}

const maxDaily = Math.max(...Object.values(dailyCounts));
if (maxDaily > 3) errors.push(`Vault spike detected: ${maxDaily} articles on a single day`);

console.log("=== SEO PLAN AUDIT SUMMARY ===");
console.log("Total:", plan.length, "| Types:", typeCounts);
console.log("Transactional Subtypes:", subtypeCounts);
console.log("Images (requiresImage=true):", imageCount);
console.log("SEO Status:", statusCounts);
console.log("Day-1 Indexed per Cluster:", clusterIndexed);
console.log("Total per Cluster:", clusterTotal);
console.log("Vault Drip Days:", Object.keys(dailyCounts).length, "| Max/day:", maxDaily);

if (errors.length > 0) {
  console.error("\nFAILURES:", errors.length);
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}
console.log("\n✅ AUDIT PASSED: 0 cannibalization, 0 future links, exact 280/20/56/224 distribution.");
