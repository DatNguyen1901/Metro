import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaConfig = {
  label: string;
  href: string;
  intent: string;
};

type CtaLinkProps = {
  cta: CtaConfig;
  children?: ReactNode;
  icon?: ReactNode;
  showArrow?: boolean;
  anchorClassName?: string;
} & Pick<ButtonProps, "variant" | "size" | "className">;

export function CtaLink({
  cta,
  children,
  icon,
  showArrow = false,
  variant = "accent",
  size,
  className,
  anchorClassName,
}: CtaLinkProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={cta.href} data-cta-intent={cta.intent} className={cn("gap-2", anchorClassName)}>
        {icon}
        <span>{children ?? cta.label}</span>
        {showArrow ? <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
      </a>
    </Button>
  );
}
