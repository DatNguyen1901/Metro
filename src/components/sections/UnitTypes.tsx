import { Home } from "lucide-react";
import { MotionSection } from "@/components/motion/MotionSection";
import { CtaLink } from "@/components/ui/cta-link";
import { Section } from "@/components/ui/section";

type UnitTypesContent = {
  summary: string;
  items: Array<{
    label: string;
    area: string;
    layout: string;
    audience: string;
    status: string;
  }>;
};

type CtaConfig = {
  label: string;
  href: string;
  intent: string;
};

export function UnitTypes({ content, cta }: { content: UnitTypesContent; cta: CtaConfig }) {
  return (
    <Section id="unit-types" eyebrow="Loại căn / Bảng giá" title="Dải sản phẩm từ 1PN đến Penthouse/Duplex" className="bg-white">
      <MotionSection>
        <p className="mb-6 max-w-3xl text-base leading-7 text-muted-foreground">{content.summary}</p>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {content.items.map((unit) => (
            <article key={unit.label} className="flex min-h-full flex-col rounded-md border bg-background p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold">{unit.label}</h3>
                <span className="rounded-full bg-secondary p-2 text-secondary-foreground">
                  <Home className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 text-3xl font-semibold text-primary">{unit.area}</p>
              <p className="mt-2 inline-flex w-fit rounded-md bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                {unit.status}
              </p>
              <dl className="mt-5 space-y-4 text-sm leading-6">
                <div>
                  <dt className="font-semibold text-muted-foreground">Công năng</dt>
                  <dd className="mt-1 font-medium">{unit.layout}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted-foreground">Phù hợp</dt>
                  <dd className="mt-1 font-medium">{unit.audience}</dd>
                </div>
              </dl>
              <CtaLink cta={cta} className="mt-auto w-full pt-6" variant="outline" showArrow>
                {unit.status}
              </CtaLink>
            </article>
          ))}
        </div>
      </MotionSection>
    </Section>
  );
}
