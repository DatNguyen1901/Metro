"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import { Maximize2, X } from "lucide-react";
import { MotionSection } from "@/components/motion/MotionSection";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { Section } from "@/components/ui/section";

type MasterPlanContent = {
  summary: string;
  floors: Array<[string, string]>;
  note: string;
  tabs: Array<{ label: string; image: string }>;
};

type CtaConfig = {
  label: string;
  href: string;
  intent: string;
};

export function MasterPlan({ content, cta }: { content: MasterPlanContent; cta: CtaConfig }) {
  if (!content.tabs.length) {
    return null;
  }

  return (
    <Section id="master-plan" eyebrow="Mặt bằng" title="Bản vẽ tổng thể và mặt bằng căn hộ" className="bg-white">
      <MotionSection className="mb-8 grid gap-4 rounded-md border bg-background p-5 shadow-sm lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Cơ cấu tòa nhà</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{content.summary}</p>
          <p className="mt-4 rounded-md bg-secondary p-3 text-sm font-semibold text-secondary-foreground">{content.note}</p>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2">
          {content.floors.map(([label, value], index) => (
            <div key={`${label}-${index}`} className="rounded-md border bg-card p-3">
              <dt className="text-sm font-semibold text-primary">{label}</dt>
              <dd className="mt-1 text-sm leading-6 text-muted-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </MotionSection>
      <Tabs.Root defaultValue={content.tabs[0]?.label} className="w-full">
        <Tabs.List className="mb-6 flex gap-2 overflow-x-auto">
          {content.tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.label}
              value={tab.label}
              className="rounded-md border bg-background px-4 py-2 text-sm font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {content.tabs.map((tab) => (
          <Tabs.Content key={tab.label} value={tab.label}>
            <MotionSection className="relative overflow-hidden rounded-md border bg-background p-3">
              <div className="relative aspect-[16/10]">
                <Image
                  src={tab.image}
                  alt={tab.label}
                  fill
                  sizes="(min-width: 1024px) 1100px, 100vw"
                  className="object-contain"
                />
              </div>
              <Dialog.Root>
                <Dialog.Trigger asChild>
                  <Button className="absolute right-5 top-5 gap-2" variant="secondary">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" /> Phóng to
                  </Button>
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70" />
                  <Dialog.Content className="fixed inset-4 z-50 overflow-auto rounded-md bg-background p-4">
                    <Dialog.Close asChild>
                      <Button className="fixed right-6 top-6 z-10" variant="secondary">
                        <X className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </Dialog.Close>
                    <div className="relative min-h-[80vh]">
                      <Image src={tab.image} alt={tab.label} fill sizes="100vw" className="object-contain" />
                    </div>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
              <div className="mt-4 flex justify-end">
                <CtaLink cta={cta} variant="accent" showArrow />
              </div>
            </MotionSection>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </Section>
  );
}
