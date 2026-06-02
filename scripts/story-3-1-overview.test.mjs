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
const overview = read("src/components/sections/ProjectOverview.tsx");
const content = read("src/content/landing-page.ts");
const packageJson = read("package.json");

const overviewBlock = content.match(/overview:\s*{[\s\S]*?unitTypes:/)?.[0] ?? "";

assert(packageJson.includes('"test:story:3-1"'), "Expected package script for Story 3.1 overview test");
assert(page.includes("<ProjectOverview content={landingPageContent.overview} />"), "Expected page to render ProjectOverview from centralized overview content");
assert(overview.includes('Section id="overview"'), "Expected ProjectOverview to preserve overview section id");
assert(overview.includes("content.stats.map"), "Expected ProjectOverview to render from content.stats");
assert(overview.includes("Array<[string, string]>"), "Expected ProjectOverview stats type to use tuple array shape");

for (const required of [
  "Tên dự án",
  "Metro Tower An Khánh",
  "Chủ đầu tư",
  "Công ty cổ phần Confitex Tây Hà Nội",
  "Vị trí",
  "Khu đất C3, phân khu đô thị S3, Sơn Đồng - An Khánh, Hà Nội",
  "Loại hình",
  "Căn hộ thương mại, nhà ở, shophouse",
  "Quy mô",
  "27 tầng nổi, 2 tầng hầm, 5 tầng khối đế",
  "Số lượng",
  "207 căn hộ",
  "Dự kiến bàn giao",
  "Quý IV/2028",
]) {
  assert(overviewBlock.includes(required), `Expected overview content signal: ${required}`);
}

assert(
  overviewBlock.includes("Giá bán kế hoạch từ 75 triệu/m2") || overviewBlock.includes("Giá dự kiến từ 75 triệu/m2"),
  "Expected overview price wording to be explicitly framed as planned/expected pricing",
);
assert(!overviewBlock.includes("giá chốt"), "Overview must not imply final locked pricing");
assert(!overviewBlock.includes("giá chính thức"), "Overview must not imply official final pricing");
assert(!overviewBlock.includes("cam kết giá"), "Overview must not imply guaranteed pricing");
assert(!overviewBlock.includes("Thời gian thực hiện"), "Story 3.1 should not add implementation timeline to overview stats");

assert(/className="[^"]*grid[^"]*"/.test(overview), "Expected ProjectOverview to use a grid layout");
assert(overview.includes("md:grid-cols-"), "Expected ProjectOverview to define a desktop/tablet grid breakpoint");
assert(!overview.includes("grid-cols-2 md:grid-cols-2"), "Expected ProjectOverview base/mobile layout to remain one column");
