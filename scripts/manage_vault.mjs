#!/usr/bin/env node
/**
 * Vault CLI Manager for CuantaPizzaPido.com (fuxion.site ISR model)
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 5
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");

const [cmd, ...rest] = process.argv.slice(2);
const todayIso = new Date().toISOString().slice(0, 10);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

if (!cmd || cmd === "status") {
  let activeNow = 0;
  let inVaultFuture = 0;
  let completed = 0;
  const byMonth = {};

  for (const p of plan) {
    if (p.status === "completed") completed++;
    const published = p.seoStatus === "indexed" || (p.seoStatus === "vault" && todayIso >= p.releaseAt);
    if (published) {
      activeNow++;
    } else {
      inVaultFuture++;
      const ym = p.releaseAt.slice(0, 7);
      byMonth[ym] = (byMonth[ym] || 0) + 1;
    }
  }

  console.log(`CuantaPizzaPido.com Vault Status (${todayIso})`);
  console.log(`  Total planned:      ${plan.length}`);
  console.log(`  Completed on disk:  ${completed}`);
  console.log(`  Active & indexable: ${activeNow}`);
  console.log(`  Scheduled in vault: ${inVaultFuture}`);
  console.log("  Upcoming monthly drip:", byMonth);
  process.exit(0);
}

if (cmd === "release") {
  const countIdx = rest.indexOf("--count");
  const count = countIdx !== -1 ? Math.max(1, Number(rest[countIdx + 1]) || 1) : 1;

  const vaultItems = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt));

  const toRelease = vaultItems.slice(0, count);
  for (const item of toRelease) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artPath)) {
      const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  const lines = ["["];
  for (let i = 0; i < plan.length; i++) {
    lines.push("  " + JSON.stringify(plan[i]) + (i < plan.length - 1 ? "," : ""));
  }
  lines.push("]");
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");

  if (fs.existsSync(INDEX_PATH)) {
    const idx = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
    const releasedSlugs = new Set(toRelease.map((x) => x.slug));
    for (const entry of idx) {
      if (releasedSlugs.has(entry.slug)) {
        entry.seoStatus = "indexed";
        entry.releaseAt = todayIso;
        entry.publishedAt = todayIso;
        entry.updatedAt = todayIso;
      }
    }
    fs.writeFileSync(INDEX_PATH, JSON.stringify(idx, null, 2) + "\n", "utf8");
  }

  console.log(`✅ Released ${toRelease.length} vault articles to indexed (${todayIso}):`);
  for (const r of toRelease) console.log(" -", r.slug);
  process.exit(0);
}

console.error("Unknown command. Use: status | release --count N");
process.exit(1);
