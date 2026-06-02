import { Section } from "@/components/ui/section";
import { MotionSection } from "@/components/motion/MotionSection";

export function ProjectOverview({ content }: { content: { stats: Array<[string, string]> } }) {
  return (
    <Section id="overview" eyebrow="Tổng quan" title="Thông số cốt lõi của dự án">
      <MotionSection>
        <div className="grid gap-4 md:grid-cols-2">
          {content.stats.map(([label, value]) => (
            <div key={label} className="grid gap-2 rounded-md bg-card p-5 shadow-sm md:grid-cols-[160px_1fr] md:items-start">
              <p className="text-sm font-semibold text-muted-foreground">{label}</p>
              <p className="font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </MotionSection>
    </Section>
  );
}
