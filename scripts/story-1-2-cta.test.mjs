import { readFileSync } from "node:fs";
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

const content = read("src/content/landing-page.ts");
const page = read("src/app/page.tsx");
const ctaLink = read("src/components/ui/cta-link.tsx");
const hero = read("src/components/sections/HeroBanner.tsx");
const unitTypes = read("src/components/sections/UnitTypes.tsx");
const masterPlan = read("src/components/sections/MasterPlan.tsx");
const salesPolicy = read("src/components/sections/SalesPolicy.tsx");
const packageJson = read("package.json");

for (const label of ["Nhận bảng giá & mặt bằng", "Tư vấn căn phù hợp", "Nhận mặt bằng", "Nhận chính sách"]) {
  assert(content.includes(label), `Expected reusable CTA label: ${label}`);
}

for (const intent of ["primary", "consultation", "floorPlan", "policy", "sticky"]) {
  assert(content.includes(`intent: "${intent}"`), `Expected CTA intent: ${intent}`);
}

const contactHrefCount = (content.match(/href: "#contact"/g) ?? []).length;
assert(contactHrefCount >= 5, "Expected reusable CTAs to target #contact");
assert(ctaLink.includes("data-cta-intent"), "Expected CTA component to expose semantic CTA intent");
assert(ctaLink.includes("Button asChild"), "Expected CTA component to reuse Button primitive");

assert(page.includes("ctas={landingPageContent.ctas}"), "Expected HeroBanner to receive reusable CTAs");
assert(page.includes("cta={landingPageContent.ctas.primary}"), "Expected UnitTypes to use primary CTA config");
assert(page.includes("cta={landingPageContent.ctas.floorPlan}"), "Expected MasterPlan to use floor plan CTA config");
assert(page.includes("cta={landingPageContent.ctas.policy}"), "Expected SalesPolicy to use policy CTA config");

assert(hero.includes("ctas.primary"), "Expected Hero primary CTA");
assert(hero.includes("ctas.consultation"), "Expected Hero consultation CTA");
assert(hero.includes("ctas.sticky"), "Expected mobile sticky CTA from reusable config");
assert(unitTypes.includes("<CtaLink"), "Expected UnitTypes card CTA to use reusable CTA component");
assert(masterPlan.includes("<CtaLink"), "Expected MasterPlan floor plan CTA to use reusable CTA component");
assert(salesPolicy.includes("<CtaLink"), "Expected SalesPolicy CTA to use reusable CTA component");
assert(packageJson.includes("test:story:1-2"), "Expected package script for Story 1.2 CTA test");
