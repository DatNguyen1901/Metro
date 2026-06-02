import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

function read(path) {
  return readFileSync(join(root, path), "utf8");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function assetExists(assetPath) {
  return existsSync(join(root, "public", assetPath.replace(/^\//, "")));
}

const content = read("src/content/landing-page.ts");
const hero = read("src/components/sections/HeroBanner.tsx");
const page = read("src/app/page.tsx");
const layout = read("src/app/layout.tsx");
const packageJson = read("package.json");

for (const required of [
  "Metro Tower An",
  "Căn hộ thương mại",
  "số lượng giới hạn",
  "cửa ngõ phía Tây Hà Nội",
  "207",
  "75 triệu/m2",
  "27 tầng nổi + 2 tầng hầm",
  "Quý IV/2028",
  'image: "/assets/HeroBanner.png"',
  'backgroundImage: "/assets/imgi_5_Chung-cu-Metro-Tower-An-khanh.jpg"',
]) {
  assert(content.includes(required), `Expected hero content signal: ${required}`);
}

assert(assetExists("/assets/HeroBanner.png"), "Expected hero map asset to exist");
assert(assetExists("/assets/imgi_5_Chung-cu-Metro-Tower-An-khanh.jpg"), "Expected hero background asset to exist");

assert(page.includes("content={landingPageContent.hero}"), "Expected page to pass centralized hero content");
assert(page.includes("ctas={landingPageContent.ctas}"), "Expected page to pass reusable CTA config");

assert(hero.includes("src={content.backgroundImage}"), "Expected HeroBanner background to use content.backgroundImage");
assert(hero.includes("src={content.image}"), "Expected HeroBanner media panel to use content.image");
assert(hero.includes("<h1") && hero.includes("{content.title}"), "Expected HeroBanner to render H1 from content.title");
assert(hero.includes("{content.subtitle}"), "Expected HeroBanner to render subtitle from content");
assert(hero.includes("content.highlights.map"), "Expected HeroBanner to render highlights from content");
assert(hero.includes("ctas.primary"), "Expected HeroBanner to preserve primary CTA");
assert(hero.includes("ctas.consultation"), "Expected HeroBanner to preserve consultation CTA");
assert(hero.includes("ctas.sticky"), "Expected HeroBanner to preserve sticky CTA");
assert(hero.includes("tel:${content.hotline.replace"), "Expected HeroBanner to preserve phone CTA");
assert(hero.includes("whitespace-nowrap"), "Expected phone/CTA text to avoid unwanted line breaks");
assert(!hero.includes("scale-105"), "Hero fill images must not use scale transform that causes smoke-test overflow");

assert(layout.includes('images: ["/assets/HeroBanner.png"]'), "Expected OpenGraph image to reference an existing hero asset");
assert(packageJson.includes('"test:story:2-1"'), "Expected package script for Story 2.1 hero test");
