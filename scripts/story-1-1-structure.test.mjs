import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

function read(path) {
  return readFileSync(join(root, path), "utf8");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const page = read("src/app/page.tsx");
const content = read("src/content/landing-page.ts");
const hero = read("src/components/sections/HeroBanner.tsx");
const section = read("src/components/ui/section.tsx");

const expectedOrder = [
  "HeroBanner",
  "ProjectOverview",
  "UnitTypes",
  "Location",
  "Amenities",
  "MasterPlan",
  "SalesPolicy",
  "ContactFormSection",
];

let cursor = -1;
for (const name of expectedOrder) {
  const index = page.indexOf(`<${name}`);
  assert(index > cursor, `Expected ${name} to render after previous section in src/app/page.tsx`);
  cursor = index;
}

assert(content.includes("unitTypes"), "Expected centralized unitTypes content in src/content/landing-page.ts");
for (const label of ["1PN", "2PN", "3PN", "4PN", "Penthouse/Duplex"]) {
  assert(content.includes(label), `Expected unit type content for ${label}`);
}
assert(!content.includes("Thông tầng, tầm nhìn panorama"), "Penthouse/Duplex details must remain in updating state until verified");

for (const href of ["#overview", "#unit-types", "#location", "#amenities", "#master-plan", "#sales-policy", "#contact"]) {
  assert(hero.includes(`href: "${href}"`) || hero.includes(`href="${href}"`), `Expected quick navigation link to ${href}`);
}

assert(section.includes("className={cn(\"py-16 md:py-24\""), "Expected shared Section wrapper to preserve responsive padding");
assert(page.includes("main"), "Expected semantic main wrapper in src/app/page.tsx");
