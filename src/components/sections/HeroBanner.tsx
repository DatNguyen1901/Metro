import Image from "next/image";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { MotionSection } from "@/components/motion/MotionSection";
import { HeroLeadForm } from "@/components/sections/HeroLeadForm";

type HeroContent = {
  title: string;
  subtitle: string;
  image: string;
  backgroundImage: string;
  hotline: string;
  highlights: string[];
};

type CtaConfig = {
  label: string;
  href: string;
  intent: string;
};

type HeroCtas = {
  primary: CtaConfig;
  consultation: CtaConfig;
  sticky: CtaConfig;
};

export function HeroBanner({ content, ctas }: { content: HeroContent; ctas: HeroCtas }) {
  return (
    <section id="hero" className="relative min-h-[92vh] overflow-hidden bg-[#17251f]">
      <Image
        src={content.backgroundImage}
        alt="Phối cảnh dự án Metro Tower An Khánh"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-65 blur-[2px]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(7,14,11,0.76)_0%,rgba(14,29,24,0.54)_46%,rgba(7,14,11,0.34)_100%)]" />
      <div className="relative mx-auto grid min-h-[92vh] w-full max-w-[1480px] gap-8 px-4 pb-24 pt-24 sm:px-6 md:pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(380px,520px)] lg:items-center lg:gap-10 lg:px-8 lg:pt-28 xl:grid-cols-[minmax(640px,1fr)_minmax(500px,620px)]">
        <div className="relative order-2 mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-md border border-white/18 bg-black/24 shadow-2xl shadow-black/35 lg:order-2 lg:max-w-none">
          <Image
            src={content.image}
            alt="Bản đồ vị trí Metro Tower An Khánh trên tuyến Metro số 5"
            fill
            priority
            sizes="(min-width: 1024px) 44vw, 92vw"
            className="object-contain"
          />
        </div>
        <MotionSection className="order-1 max-w-3xl text-white lg:max-w-none">
          <p className="mb-4 inline-flex rounded-md bg-white/12 px-3 py-1 text-sm font-semibold backdrop-blur">
            Dự án nhà ở cho lực lượng vũ trang Công an nhân dân
          </p>
          <h1 className="text-4xl font-semibold leading-tight md:text-6xl xl:text-7xl">{content.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-white/88 md:text-2xl">{content.subtitle}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {content.highlights.map((item) => (
              <div key={item} className="rounded-md border border-white/18 bg-white/12 p-4 backdrop-blur">
                <p className="text-sm font-semibold">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:flex-nowrap">
            <CtaLink cta={ctas.primary} size="lg" variant="accent" className="shrink-0" anchorClassName="whitespace-nowrap" />
            <CtaLink cta={ctas.consultation} size="lg" variant="secondary" className="shrink-0" anchorClassName="whitespace-nowrap" />
            <Button asChild size="lg" variant="secondary" className="shrink-0 whitespace-nowrap">
              <a href={`tel:${content.hotline.replace(/\s/g, "")}`} className="gap-2 whitespace-nowrap">
                <Phone className="h-4 w-4" aria-hidden="true" /> {content.hotline}
              </a>
            </Button>
          </div>
          <nav aria-label="Liên kết nhanh" className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
            {[
              { href: "#overview", label: "Tổng quan" },
              { href: "#unit-types", label: "Loại căn" },
              { href: "#location", label: "Vị trí" },
              { href: "#amenities", label: "Tiện ích" },
              { href: "#master-plan", label: "Mặt bằng" },
              { href: "#sales-policy", label: "Chính sách" },
              { href: "#contact", label: "Đăng ký" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md border border-white/20 bg-white/10 px-3 py-2 text-white/90 backdrop-blur transition-colors hover:bg-white/18"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 hidden lg:block">
            <HeroLeadForm />
          </div>
        </MotionSection>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-3 shadow-lg backdrop-blur md:hidden">
        <CtaLink cta={ctas.sticky} className="w-full" variant="accent" />
      </div>
    </section>
  );
}
