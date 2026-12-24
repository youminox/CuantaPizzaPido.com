#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for CuantaPizzaPido.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 exist.
 * 3. Calls Supabase Edge Function `cuantapizzapido-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 * Usage:
 *   node scripts/generate-image.mjs [slug1 slug2 ...]   (or omit slugs to generate all pending requiresImage items up to 20)
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/cuantapizzapido-images";
const TOKEN = process.env.CPP_IMG_TOKEN || "cpp-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm editorial eye-level patio culinary composition",
  "50mm crisp shallow depth-of-field close-up emphasizing charred crust and authentic materials",
  "three-quarter outdoor terrace perspective showcasing full oven silhouette and worktop",
  "45-degree clean editorial kitchen countertop review angle",
  "overhead flat-lay precision pizzeria workbench layout",
  "low-angle architectural culinary framing with warm oven mouth glow",
  "85mm tight product portrait highlighting anodized metal texture and natural stone",
  "side-profile horizontal culinary scene on a sunlit rustic oak table",
  "candid three-quarter sunlit Mediterranean courtyard composition with soft herb bokeh",
  "wide horizontal food-magazine editorial angle with balanced negative space",
];

const LIGHTINGS = [
  "warm late-afternoon golden-hour Mediterranean sunlight",
  "soft diffused north-facing kitchen window morning daylight",
  "crisp neutral 5000K editorial studio key light with realistic specular metal reflections",
  "cozy twilight patio ambiance paired with bright golden oven flame glow",
  "bright overcast outdoor terrace daylight with soft natural shadows",
  "directional side-lighting highlighting flour dust, wood grain, and blistered dough texture",
  "balanced modern indoor kitchen daylight with subtle warm ceramic reflections",
];

const SETTINGS = [
  "sunlit limestone garden terrace with olive foliage softly blurred in background",
  "bright modern apartment kitchen with honed white marble countertop and oak shelves",
  "rustic timber outdoor prep station beside bowls of fresh basil and San Marzano tomatoes",
  "clean dark slate culinary testing bench inside a minimalist food studio",
  "Mediterranean terracotta courtyard patio with warm stucco wall backdrop",
  "contemporary backyard outdoor kitchen island with stainless steel worktop",
  "warm travertine dining table set for an artisanal family pizza night",
  "covered wooden pergola outdoor lounge with neat stacked firewood",
  "minimalist Scandinavian light-oak kitchen island dusted with fine semolina",
  "modern brick-accent terrace overlooking a tidy residential herb garden",
];

const PALETTES = [
  "matte charcoal black, warm terracotta peach, golden mozzarella, fresh basil green",
  "brushed stainless steel, creamy beige cordierite, crimson San Marzano tomato, warm oak",
  "deep wood-fired espresso, crisp flour white, blistered golden crust, muted olive",
  "satin crimson red enamel, honed ivory marble, toasted semolina gold, forest basil",
  "anodized slate gray, natural bamboo tan, bright amber flame, soft linen cream",
  "matte obsidian steel, warm travertine stone, copper orange embers, fresh rosemary",
  "dark seasoned carbon steel, warm walnut wood, rich tomato red, melted cream cheese",
  "olive-gray matte shell, warm sandstone, crisp white porcelain, sunlit honey gold",
  "brushed aluminum silver, terracotta clay, deep espresso iron, vivid cherry tomato",
  "clean off-white ceramic, graphite steel, golden cheddar frico crust, sage leaf",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 200; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 199) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action =
    "authentically staged for high-trust Spanish culinary and pizza equipment editorial photography";
  const prompt = `${subject}, ${chosen.angle}, set in a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 24) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 22, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return { buffer: out, width: meta.width || width, height: meta.height || 560 };
}

async function generateOne(item, index, usedPrompts) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`⏭️  Already exists (<100KB): ${item.slug}.webp (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImagesOnDisk();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CEILING REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images exist. Refusing additional API call for ${item.slug}.`
    );
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);
  console.log(`🎨 Generating [${existingCount + 1}/${MAX_TOTAL_IMAGES}] ${item.slug}...`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-cpp-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: parts.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API error for ${item.slug}: HTTP ${res.status} — ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const { buffer: finalBuf, width, height } = await optimizeWebpUnder100KB(rawBuf);

  if (finalBuf.length >= MAX_BYTES) {
    throw new Error(`Failed to compress ${item.slug}.webp under 100 KB (${finalBuf.length} bytes)`);
  }

  fs.writeFileSync(outPath, finalBuf);

  // Sync article JSON if already written
  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (fs.existsSync(artPath)) {
    const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
    art.image = `/images/articles/${item.slug}.webp`;
    art.imageWidth = width;
    art.imageHeight = height;
    art.imageAlt = art.imageAlt || `${item.title} — fotografía editorial`;
    fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
  }

  usedPrompts.push({
    ...parts,
    model: "gpt-image-2.5-flare",
    quality: "low",
    bytes: finalBuf.length,
    width,
    height,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(usedPrompts);

  console.log(
    `✅ Saved ${item.slug}.webp (${(finalBuf.length / 1024).toFixed(1)} KB, ${width}×${height})`
  );
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requestedSlugs = process.argv.slice(2).filter((a) => !a.startsWith("--"));

  const targets = plan.filter((item) => {
    if (item.type !== "transactional" || !item.requiresImage) return false;
    if (requestedSlugs.length > 0) return requestedSlugs.includes(item.slug);
    return true;
  });

  if (requestedSlugs.length > 0 && targets.length === 0) {
    console.error("None of the requested slugs are eligible (type=transactional & requiresImage=true).");
    process.exit(1);
  }

  const usedPrompts = loadUsedPrompts();
  for (let i = 0; i < targets.length; i++) {
    await generateOne(targets[i], i, usedPrompts);
  }

  const totalOnDisk = countExistingImagesOnDisk();
  console.log(`\nDone. Total .webp images on disk: ${totalOnDisk}/${MAX_TOTAL_IMAGES}`);
}

main().catch((err) => {
  console.error("❌", err.message || err);
  process.exit(1);
});
