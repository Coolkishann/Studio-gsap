"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const AccordionStyle = React.createContext<{ variant: "default" | "ghost"; indicator: "chevron" | "plus" }>({ variant: "default", indicator: "chevron" });
type AccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root> & {
  variant?: "default" | "ghost";
  indicator?: "chevron" | "plus";
};

function Accordion({ variant = "default", indicator = "chevron", ...props }: AccordionProps) {
  return <AccordionStyle.Provider value={{ variant, indicator }}><AccordionPrimitive.Root {...props} /></AccordionStyle.Provider>;
}

const AccordionItem = React.forwardRef<React.ElementRef<typeof AccordionPrimitive.Item>, React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>>(
  ({ className, ...props }, ref) => {
    const { variant } = React.useContext(AccordionStyle);
    return <AccordionPrimitive.Item ref={ref} className={cn(variant === "ghost" ? "border-b border-[var(--border)]" : "border-b", className)} {...props} />;
  }
);
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<React.ElementRef<typeof AccordionPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>>(
  ({ className, children, ...props }, ref) => {
    const { indicator } = React.useContext(AccordionStyle);
    const Icon = indicator === "plus" ? Plus : ChevronDown;
    return (
      <AccordionPrimitive.Header className="m-0 flex font-normal normal-case tracking-normal">
        <AccordionPrimitive.Trigger ref={ref} className={cn(
          "group flex flex-1 cursor-pointer items-center justify-between gap-6 rounded-sm py-7 text-left text-lg font-medium normal-case tracking-[-0.02em] text-[var(--foreground)] transition-colors hover:text-[var(--neon-ice)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] disabled:pointer-events-none disabled:opacity-50 md:text-[21px]",
          indicator === "plus" ? "[&[data-state=open]>svg]:rotate-45" : "[&[data-state=open]>svg]:rotate-180", className
        )} {...props}>
          {children}
          <Icon aria-hidden="true" strokeWidth={1.35} className="h-6 w-6 shrink-0 text-[var(--neon-ice)] transition-transform duration-200 motion-reduce:transition-none" />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
    );
  }
);
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<React.ElementRef<typeof AccordionPrimitive.Content>, React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>>(
  ({ className, children, ...props }, ref) => (
    <AccordionPrimitive.Content ref={ref} className="accordion-content overflow-hidden text-sm leading-relaxed text-[var(--muted-foreground)] md:text-base" {...props}>
      <div className={cn("pb-6 pt-0", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
);
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
