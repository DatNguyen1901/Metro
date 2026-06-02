import { CheckCircle2 } from "lucide-react";
import { MotionSection } from "@/components/motion/MotionSection";
import { CtaLink } from "@/components/ui/cta-link";
import { Section } from "@/components/ui/section";

type CtaConfig = {
  label: string;
  href: string;
  intent: string;
};

export function SalesPolicy({ content, cta }: { content: { intro: string; items: string[] }; cta: CtaConfig }) {
  return (
    <Section id="sales-policy" eyebrow="Chính sách bán hàng" title="Nhận thông tin chính sách mới nhất">
      <MotionSection className="grid gap-8 rounded-md bg-primary p-6 text-primary-foreground md:grid-cols-[1fr_auto] md:p-8">
        <div>
          <p className="max-w-2xl text-lg text-primary-foreground/86">
            {content.intro}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {content.items.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <CtaLink cta={cta} variant="secondary" size="lg" />
      </MotionSection>
    </Section>
  );
}
