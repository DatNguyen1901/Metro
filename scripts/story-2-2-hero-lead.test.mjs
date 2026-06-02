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

const hero = read("src/components/sections/HeroBanner.tsx");
const heroLeadForm = read("src/components/sections/HeroLeadForm.tsx");
const contactForm = read("src/components/sections/ContactForm.tsx");
const content = read("src/content/landing-page.ts");
const validation = read("src/lib/validation.ts");
const packageJson = read("package.json");

assert(hero.includes("HeroLeadForm"), "Expected HeroBanner to render HeroLeadForm");
assert(hero.includes("hidden") && hero.includes("lg:block"), "Expected quick lead form to be desktop-only in Hero");
assert(hero.includes("ctas.sticky"), "Expected mobile sticky CTA to remain in Hero");
assert(hero.includes("CtaLink") && hero.includes("data-cta-intent") === false, "Hero should keep CtaLink usage and not manually recreate data attributes");
assert(content.includes("sticky") && content.includes('href: "#contact"'), "Expected sticky CTA config to keep scrolling to #contact");

assert(heroLeadForm.includes('"use client"'), "HeroLeadForm must be a client component");
assert(heroLeadForm.includes('fetch("/api/leads"'), "Expected HeroLeadForm to submit to existing /api/leads route");
assert(heroLeadForm.includes("Cảm ơn") || heroLeadForm.includes("Cam on"), "Expected HeroLeadForm success confirmation copy");
assert(heroLeadForm.includes('name="fullName"'), "Expected quick form fullName field");
assert(heroLeadForm.includes('name="phone"'), "Expected quick form phone field");
assert(heroLeadForm.includes('name="unitType"'), "Expected quick form unitType field");
assert(heroLeadForm.includes('name="need"'), "Expected quick form need field");

const fieldMatches = heroLeadForm.match(/name="(?:fullName|phone|unitType|need|note|email|budget|appointment)"/g) ?? [];
const uniqueFields = new Set(fieldMatches.map((item) => item.match(/name="([^"]+)"/)[1]));
assert(uniqueFields.size <= 4, `Expected quick form to expose no more than 4 fields, found ${uniqueFields.size}`);
assert(!uniqueFields.has("note"), "Quick form must not include note field");
assert(!uniqueFields.has("email"), "Quick form must not include email field");
assert(!uniqueFields.has("budget"), "Quick form must not include budget field");
assert(!uniqueFields.has("appointment"), "Quick form must not include appointment field");

assert(heroLeadForm.includes("disabled={status === \"loading\"}"), "Expected loading state to disable quick form submit");
assert(heroLeadForm.includes("setStatus(\"success\")"), "Expected quick form success state");
assert(heroLeadForm.includes("setStatus(\"error\")"), "Expected quick form error state");
assert(heroLeadForm.includes("event.currentTarget.reset()"), "Expected successful quick form submit to reset form");

assert(contactForm.includes('fetch("/api/leads"'), "Expected final contact form to keep using /api/leads");
assert(validation.includes("fullName") && validation.includes("phone") && validation.includes("unitType") && validation.includes("need"), "Expected leadSchema required fields to remain");
assert(packageJson.includes('"test:story:2-2"'), "Expected package script for Story 2.2 test");
