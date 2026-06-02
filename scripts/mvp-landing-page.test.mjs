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

const page = read("src/app/page.tsx");
const content = read("src/content/landing-page.ts");
const unitTypes = read("src/components/sections/UnitTypes.tsx");
const location = read("src/components/sections/Location.tsx");
const amenities = read("src/components/sections/Amenities.tsx");
const masterPlan = read("src/components/sections/MasterPlan.tsx");
const salesPolicy = read("src/components/sections/SalesPolicy.tsx");
const contactForm = read("src/components/sections/ContactForm.tsx");
const packageJson = read("package.json");

for (const component of [
  "HeroBanner",
  "ProjectOverview",
  "UnitTypes",
  "Location",
  "Amenities",
  "MasterPlan",
  "SalesPolicy",
  "ContactFormSection",
]) {
  assert(page.includes(`<${component}`), `Expected page to render ${component}`);
}

assert(page.includes("content={landingPageContent.contact}"), "Expected ContactFormSection to receive centralized contact content");
assert(packageJson.includes('"test:mvp"'), "Expected package script for MVP guardrail");
assert(content.includes("location") && content.includes('intent: "location"'), "Expected location CTA to be centralized in content");
assert(content.includes("contact") && content.includes("benefits"), "Expected centralized contact benefits");
assert(content.includes("featured") && content.includes("Tầng 5 tiện ích tập trung"), "Expected featured amenities content");
assert(content.includes("floors") && content.includes("Tầng 6-25"), "Expected master-plan floor breakdown content");
assert(content.includes("Bảng giá cập nhật"), "Expected sales policy to request updated price info");
assert(!content.includes("Bảng giá đợt 1"), "MVP must not present an unverified launch batch price");

for (const unsafe of ["giá chốt", "giá chính thức", "cam kết giá", "cam kết lợi nhuận", "phút di chuyển", "Vành đai 3"]) {
  assert(!content.toLowerCase().includes(unsafe.toLowerCase()), `MVP content must not include unsafe claim: ${unsafe}`);
}

assert(unitTypes.includes("content.summary"), "Expected UnitTypes to show summary context");
assert(location.includes("CtaLink") && location.includes("cta={cta}"), "Expected Location to include centralized contact CTA");
assert(amenities.includes("content.featured"), "Expected Amenities to highlight floor 5 content");
assert(masterPlan.includes("content.floors.map"), "Expected MasterPlan to render floor breakdown");
assert(masterPlan.includes("content.note"), "Expected MasterPlan to show missing-PDF/update note");
assert(salesPolicy.includes("content.intro"), "Expected SalesPolicy to render safe centralized intro copy");
assert(contactForm.includes('fetch("/api/leads"'), "Expected ContactForm to keep /api/leads submission");
assert(contactForm.includes("content.benefits.map"), "Expected ContactForm to show submit benefits");
