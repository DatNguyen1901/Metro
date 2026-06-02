import Image from "next/image";
import { Section } from "@/components/ui/section";
import { MotionSection } from "@/components/motion/MotionSection";

export function Amenities({
  content,
}: {
  content: {
    featured: { title: string; description: string };
    groups: Array<[string, string]>;
    images: string[];
  };
}) {
  return (
    <Section id="amenities" eyebrow="Tiện ích" title="Sống - làm việc - mua sắm trong cùng một tổ hợp">
      <MotionSection className="mb-6 rounded-md border bg-card p-5 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">Điểm nhấn</p>
        <h3 className="mt-2 text-2xl font-semibold">{content.featured.title}</h3>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">{content.featured.description}</p>
      </MotionSection>
      <div className="grid gap-6 lg:grid-cols-4">
        {content.groups.map(([title, description]) => (
          <MotionSection key={title} className="rounded-md bg-card p-5 shadow-sm">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
          </MotionSection>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {content.images.map((src, index) => (
          <MotionSection key={src} className="relative aspect-[4/3] overflow-hidden rounded-md">
            <Image
              src={src}
              alt={`Tiện ích Metro Tower An Khánh ${index + 1}`}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          </MotionSection>
        ))}
      </div>
    </Section>
  );
}
