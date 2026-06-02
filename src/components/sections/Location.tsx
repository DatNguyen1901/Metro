import Image from "next/image";
import { MapPin } from "lucide-react";
import { MotionSection } from "@/components/motion/MotionSection";
import { CtaLink } from "@/components/ui/cta-link";
import { Section } from "@/components/ui/section";

type CtaConfig = {
  label: string;
  href: string;
  intent: string;
};

export function Location({
  content,
  cta,
}: {
  content: {
    address: string;
    summary: string;
    image: string;
    points: string[];
  };
  cta: CtaConfig;
}) {
  return (
    <Section id="location" eyebrow="Vị trí" title="Cửa ngõ phát triển phía Tây Hà Nội" className="bg-white">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <MotionSection>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md">
            <Image
              src={content.image}
              alt="Vị trí Metro Tower An Khánh"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </MotionSection>
        <MotionSection>
          <div className="space-y-4">
            <div className="rounded-md border bg-background p-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-accent">Địa chỉ dự án</p>
              <p className="mt-2 text-lg font-semibold">{content.address}</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{content.summary}</p>
            </div>
            {content.points.map((point) => (
              <div key={point} className="flex gap-3 rounded-md border bg-background p-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <p className="font-medium">{point}</p>
              </div>
            ))}
            <CtaLink cta={cta} variant="outline" showArrow />
          </div>
        </MotionSection>
      </div>
    </Section>
  );
}
