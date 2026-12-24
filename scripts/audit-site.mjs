#!/usr/bin/env node
/**
 * Final Site-Wide Technical & SEO Audit for CuantaPizzaPido.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const plan = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "seo-plan.json"), "utf8"));
const index = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "article-index.json"), "utf8"));
const imgDir = path.join(ROOT, "public", "images", "articles");
const webps = fs.existsSync(imgDir) ? fs.readdirSync(imgDir).filter((f) => f.endsWith(".webp")) : [];

const errs = [];
const completed = plan.filter((p) => p.status === "completed").length;
if (completed !== 280) errs.push(`Plan completed ${completed}/280`);
if (index.length !== 280) errs.push(`article-index.json has ${index.length}/280`);
if (webps.length !== 20) errs.push(`Expected 20 .webp images, found ${webps.length}`);

for (const w of webps) {
  const sz = fs.statSync(path.join(imgDir, w)).size;
  if (sz >= 100 * 1024) errs.push(`Image ${w} exceeds 100 KB (${sz} bytes)`);
}

let minTrans = Infinity;
let minInfo = Infinity;
for (const a of index) {
  if (a.type === "transactional") {
    minTrans = Math.min(minTrans, a.wordCount);
    if (a.wordCount < 1100) errs.push(`Transactional ${a.slug} has ${a.wordCount}w < 1100`);
  } else {
    minInfo = Math.min(minInfo, a.wordCount);
    if (a.wordCount < 850) errs.push(`Informational ${a.slug} has ${a.wordCount}w < 850`);
    if (a.image) errs.push(`Informational ${a.slug} unexpectedly has image ${a.image}`);
  }
}

// Check owner page rules
const ownerCode = fs.readFileSync(
  path.join(ROOT, "src", "app", "carlos-eden-lingan-borja", "page.tsx"),
  "utf8"
);
if (!ownerCode.includes("Charlie Lingan")) errs.push("Owner page missing Charlie Lingan");
if (!ownerCode.includes("https://charlielingan.com")) errs.push("Owner page missing charlielingan.com");
if (!ownerCode.includes("You Minox") || !ownerCode.includes("Venzzio") || !ownerCode.includes("Proflimsa")) {
  errs.push("Owner page missing You Minox / Venzzio / Proflimsa");
}

console.log("=== FINAL SITE AUDIT ===");
console.log(`Articles completed: ${completed}/280`);
console.log(`Min transactional words: ${minTrans} (strict >= 1100)`);
console.log(`Min informational words: ${minInfo} (strict >= 850)`);
console.log(`Images on disk: ${webps.length}/20 (all < 100 KB)`);

if (errs.length > 0) {
  console.error("\n❌ AUDIT ERRORS:");
  for (const e of errs) console.error(" -", e);
  process.exit(1);
}
console.log("\n✅ FINAL SITE AUDIT PASSED 100%!");
