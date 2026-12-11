"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

export interface TextFadeInProps extends Omit<HTMLMotionProps<"p">, "children"> {
  children: string;
  duration?: number;
  delay?: number;
  by?: "character" | "word";
  staggerDelay?: number;
  /** Use an inline element inside existing headings, links, and paragraphs. */
  as?: "p" | "span";
  /** Synchronize text with a parent scroll scene or carousel. */
  active?: boolean;
}

const TextFadeInContext = React.createContext<boolean | undefined>(undefined);

export function TextFadeInScope({ active, children }: { active: boolean; children: React.ReactNode }) {
  return <TextFadeInContext.Provider value={active}>{children}</TextFadeInContext.Provider>;
}

export function TextFadeIn({
  children,
  className,
  duration = 0.5,
  delay = 0,
  by = "word",
  staggerDelay = 0.03,
  as = "p",
  active,
  ...props
}: TextFadeInProps) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reducedMotion = useReducedMotion();
  const scopedActive = React.useContext(TextFadeInContext);
  const visible = reducedMotion || (inView && (active ?? scopedActive ?? true));
  const units = by === "word" ? children.split(/(\s+)/u) : Array.from(children);
  const Tag = as === "span" ? motion.span : motion.p;
  let unitIndex = 0;

  return (
    <Tag ref={ref} data-text-fade="" className={cn(className)} {...props}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {units.map((unit, index) => {
          // Keep real whitespace so prose wraps and copied text retains its spacing.
          if (!unit || /^\s+$/u.test(unit)) return unit;
          const sequence = unitIndex++;
          return (
            <motion.span
              key={`${children}-${index}`}
              initial={{ opacity: reducedMotion ? 1 : 0 }}
              animate={{ opacity: visible ? 1 : 0 }}
              transition={{
                duration: reducedMotion ? 0 : duration,
                delay: reducedMotion || !visible ? 0 : delay + sequence * staggerDelay,
              }}
              style={{ display: "inline-block", whiteSpace: "pre-wrap", overflowWrap: "anywhere", maxWidth: "100%" }}
            >
              {unit}
            </motion.span>
          );
        })}
      </span>
    </Tag>
  );
}

export default TextFadeIn;
