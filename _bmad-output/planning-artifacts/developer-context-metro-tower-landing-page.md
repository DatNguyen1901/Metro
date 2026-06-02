---
title: "Developer Context - Metro Tower An Khánh Landing Page"
status: ready-for-dev
created: 2026-05-28
updated: 2026-05-28
owner: "Winston - System Architect"
---

# Developer Context - Metro Tower An Khánh Landing Page

## Objective

Build the Metro Tower An Khánh real estate landing page using the prepared Next.js boilerplate. Follow the PRD, user stories, and architecture blueprint in `_bmad-output/planning-artifacts`.

## Existing Files to Start From

- `package.json`
- `next.config.ts`
- `tailwind.config.ts`
- `src/app/page.tsx`
- `src/app/layout.tsx`
- `src/app/api/leads/route.ts`
- `src/content/landing-page.ts`
- `src/components/sections/*`
- `src/components/ui/*`
- `src/components/motion/MotionSection.tsx`

## Development Priorities

1. Verify dependencies install and app boots.
2. Confirm all images referenced in `src/content/landing-page.ts` exist under `public/assets`.
3. Replace placeholder/basic styling with polished high-end real estate UI.
4. Keep all images rendered via `next/image`.
5. Keep section components modular and avoid moving content copy into JSX.
6. Wire Google Sheets only through `/api/leads`.
7. Add analytics after core UX is stable.

## Environment Variables

Copy `.env.example` to `.env.local` when implementing locally.

```text
NEXT_PUBLIC_SITE_URL=https://chungcumetrotowerankhanh.com
GOOGLE_SHEETS_WEBHOOK_URL=
LEAD_API_SECRET=
```

## Source References

- PRD: `_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md`
- Stories: `_bmad-output/planning-artifacts/user-stories-metro-tower-landing-page.md`
- Architecture: `_bmad-output/planning-artifacts/architecture-blueprint-metro-tower-landing-page.md`
- Project source content: `docs/Thông tin dự án.md`
- Public web reference: `https://chungcumetrotowerankhanh.com/`
- Inspiration reference: `https://mik.greenparadise.homes/`

## Guardrails

- Do not hard-code unverified policy, pricing, legal, or travel-time claims.
- Do not use CSS background images for floor plans or heavy project images.
- Do not add a CMS in this phase.
- Do not add a carousel unless required; it increases JS and can hurt ad landing performance.
- Keep mobile sticky CTA.
- Test mobile first because most ad traffic is expected to arrive on phones.

## Suggested Task Breakdown for bmad-agent-dev

### Task 1: Boot and dependency validation

Acceptance:

- `npm install` succeeds.
- `npm run dev` starts.
- Home page renders without missing imports.

### Task 2: Asset path audit

Acceptance:

- Every image in `landing-page.ts` exists.
- Missing assets are replaced with real available assets.
- Hero and plan images render through `next/image`.

### Task 3: Visual production pass

Acceptance:

- UI feels premium but dense enough for real estate conversion.
- No nested cards inside cards.
- Mobile text does not overflow.
- CTA hierarchy is clear.

### Task 4: MasterPlan zoom refinement

Acceptance:

- Tabs switch reliably.
- Zoom dialog opens and closes.
- Large plan image is inspectable on mobile and desktop.

### Task 5: Lead form integration

Acceptance:

- Form validates client and server fields.
- `/api/leads` accepts valid data.
- Google Sheets webhook path works when env var is configured.

### Task 6: Tracking hooks

Acceptance:

- CTA and submit events have a single helper.
- No third-party script blocks initial render.

### Task 7: QA and performance

Acceptance:

- Desktop and mobile screenshots pass visual sanity check.
- Lighthouse confirms optimized images.
- No console errors during normal flow.
