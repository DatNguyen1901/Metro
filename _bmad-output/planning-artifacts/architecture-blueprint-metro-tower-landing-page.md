---
title: "Architecture Blueprint - Metro Tower An Khánh Landing Page"
status: draft
created: 2026-05-28
updated: 2026-05-28
owner: "Winston - System Architect"
related_prd: "_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md"
related_stories: "_bmad-output/planning-artifacts/user-stories-metro-tower-landing-page.md"
---

# Architecture Blueprint - Metro Tower An Khánh Landing Page

## 1. Executive Summary

The product is a high-conversion real estate landing page for Metro Tower An Khánh. The implementation uses Next.js App Router with TypeScript for SEO, fast SSR, image optimization, and route-level API handling. UI is modular by landing page section so the Developer agent can implement section-by-section without mixing content, layout, animation, and lead handling concerns.

The architecture intentionally separates:

- Page composition: `src/app/page.tsx`
- Section components: `src/components/sections/*`
- Shared UI primitives: `src/components/ui/*`
- Motion wrappers: `src/components/motion/*`
- Content and asset mapping: `src/content/landing-page.ts`
- Server-side lead capture: `src/app/api/leads/route.ts`

## 2. Architectural Drivers

- SEO and Google Ads readiness: SSR page, metadata, Open Graph image, clean semantic sections.
- Fast perceived load: hero image uses `priority`; below-fold images use `next/image` lazy loading by default.
- Heavy real estate imagery: all public images should render through `<Image />` to enable responsive sizing and AVIF/WebP negotiation.
- Smooth section reveal: Framer Motion wrapper provides reusable animate-on-scroll behavior.
- Developer productivity: modular sections, typed content object, minimal custom abstractions.
- Lead capture: API route validates input and forwards to Google Sheets Apps Script webhook when configured.
- Compliance: content copied from source pages must be treated as project-owned or explicitly licensed by the project owner; uncertain claims must remain editable and not be hard-coded as legal commitments.

## 3. Technology Decisions

| Concern | Decision | Rationale |
| --- | --- | --- |
| Framework | Next.js App Router | SSR/SEO, image optimization, API routes in one project |
| Language | TypeScript strict mode | Safer handoff between agents and future changes |
| Styling | Tailwind CSS | Fast section layout, predictable responsive design |
| UI primitives | Shadcn-style components over Radix UI | Accessible interaction primitives without a heavy design system |
| Animation | Framer Motion | Reusable animate-on-scroll and future transition variants |
| Image pipeline | Next `<Image />` | Lazy loading, responsive `srcset`, AVIF/WebP output |
| Lead API | Next Route Handler | Same-origin form submission, server-side validation |
| Google Sheets | Webhook URL via env var | Simple deploy path using Google Apps Script |

## 4. Folder Structure

```text
src/
  app/
    api/leads/route.ts
    globals.css
    layout.tsx
    page.tsx
  components/
    motion/
      MotionSection.tsx
    sections/
      HeroBanner.tsx
      ProjectOverview.tsx
      Location.tsx
      Amenities.tsx
      MasterPlan.tsx
      SalesPolicy.tsx
      ContactForm.tsx
    ui/
      button.tsx
      input.tsx
      section.tsx
  content/
    landing-page.ts
  lib/
    utils.ts
    validation.ts
public/
  assets/
    [project images imported from source website]
```

## 5. Runtime Architecture

```text
Browser
  -> GET /
    -> Next.js Server Component page
      -> Section components
      -> Client components only where needed:
        - MotionSection
        - MasterPlan zoom tabs/dialog
        - ContactForm

Browser
  -> POST /api/leads
    -> zod validation
    -> optional Google Sheets webhook
    -> JSON success/error response
```

The default page remains mostly server-rendered. Client-side JavaScript is limited to animation, tabs/dialog zoom, and form submission.

## 6. Image Optimization Strategy

Rules for Developer:

- Every real project image must use `next/image`.
- Hero image must use `priority` and explicit `sizes="100vw"`.
- Below-fold images rely on lazy loading by default.
- Large plan images must use `object-contain`, not CSS background images, so users can inspect them.
- Keep raw assets under `public/assets`. Do not reference images from remote domains at runtime unless `next.config.ts` is updated.
- `next.config.ts` enables `formats: ["image/avif", "image/webp"]`.
- Target FCP under 2 seconds on production hosting requires:
  - one optimized priority hero image,
  - no blocking third-party scripts in initial render,
  - lazy below-fold imagery,
  - limited client components,
  - production CDN cache.

Note: Next.js can serve optimized AVIF/WebP at request time in production. During local development, image timings are not representative.

## 7. Section Contracts

### HeroBanner

Responsibility:

- First viewport brand signal.
- Project name, positioning, proof points, hotline, primary CTA.
- Uses priority hero image.

Inputs:

- `title`
- `subtitle`
- `image`
- `hotline`
- `highlights[]`

### ProjectOverview

Responsibility:

- Render structured project facts in scan-friendly cards.

Inputs:

- `stats: Array<[label, value]>`

### Location

Responsibility:

- Explain strategic location and show connection/map visual.

Inputs:

- `image`
- `points[]`

### Amenities

Responsibility:

- Group amenities by experience cluster.
- Show supporting project imagery.

Inputs:

- `groups: Array<[title, description]>`
- `images[]`

### MasterPlan

Responsibility:

- Tabbed plan gallery.
- Zoom modal for floor plans and master plan images.

Implementation:

- Client component.
- Radix Tabs and Dialog.
- Next Image with `object-contain`.

### SalesPolicy

Responsibility:

- Convert users seeking price/policy into leads.
- Avoid unverified commitments.

Inputs:

- `items[]`

### ContactForm

Responsibility:

- Collect lead data.
- POST to `/api/leads`.
- Show loading, success, and error states.

Fields:

- `fullName`
- `phone`
- `unitType`
- `need`
- `note`

## 8. API Route Contract

Endpoint:

```http
POST /api/leads
Content-Type: application/json
```

Request body:

```json
{
  "fullName": "Nguyen Van A",
  "phone": "0982013663",
  "unitType": "2PN",
  "need": "Nhận bảng giá",
  "note": "Tư vấn cuối tuần"
}
```

Success:

```json
{
  "ok": true,
  "lead": {
    "fullName": "...",
    "phone": "...",
    "unitType": "...",
    "need": "...",
    "note": "...",
    "source": "landing-page",
    "createdAt": "2026-05-28T..."
  }
}
```

Google Sheets integration:

- Set `GOOGLE_SHEETS_WEBHOOK_URL` to a deployed Google Apps Script Web App URL.
- Optional `LEAD_API_SECRET` is forwarded as a Bearer token.
- If the webhook is empty, local/dev submissions still return success after validation.

## 9. SEO and Ads Requirements

- Use Vietnamese `lang="vi"`.
- Set metadata in `src/app/layout.tsx`.
- Add campaign tracking later without blocking render.
- Do not inject Google Tag Manager or Ads scripts until the marketing IDs are provided.
- CTA events should be wired through a small analytics helper in a later story, not directly scattered across components.

Recommended future helper:

```ts
trackEvent("cta_click", { section: "hero", action: "price_request" });
```

## 10. Performance Budget

Target:

- FCP: under 2 seconds on production hosting and CDN.
- LCP: hero image optimized and preloaded via `priority`.
- Avoid hydration-heavy page architecture.

Budget rules:

- Only `HeroBanner`, `MasterPlan`, `ContactForm`, and motion wrappers should add client-side interactivity.
- Avoid image carousels in MVP unless they are strongly needed.
- Avoid remote fonts until performance is measured; system font is acceptable for MVP.
- Compress or resize unusually large imported source images before launch if Lighthouse flags them.

## 11. Implementation Risks

- Source site content and images may be copyrighted unless owned/authorized by the project owner. Confirm usage rights before production deployment.
- Existing local Markdown appears correct in files but PowerShell output may show mojibake due console encoding; preserve UTF-8.
- Some claims from public pages, such as travel times or future infrastructure, should be verified before becoming ad copy.
- Google Sheets webhook introduces operational dependency on Apps Script quotas and availability.

## 12. Developer Handoff Sequence

1. Install dependencies with `npm install`.
2. Run `npm run dev`.
3. Fix any asset path mismatch in `src/content/landing-page.ts`.
4. Implement final visual styling per reference page rhythm.
5. Wire Google Sheets webhook env vars.
6. Add analytics helper and event calls.
7. Run responsive QA and Lighthouse.
8. Prepare production deployment.

## 13. Definition of Architecture Done

- Next.js App Router skeleton exists.
- Modular section structure exists.
- Shared UI and animation primitives exist.
- Lead API route exists with validation.
- Image optimization configuration exists.
- Content is centralized.
- Architecture document and developer context are written.
