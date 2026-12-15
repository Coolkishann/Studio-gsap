import { TextFadeIn } from "@/components/ui/text-fade-in";
import AccordionGhost from "@/components/ui/accordion-ghost";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="faq-section relative z-6 bg-transparent px-6 py-24 md:px-[8vw] md:py-32">
      <div className="mx-auto grid w-full max-w-6xl items-start gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:gap-16">
        <div>
          <p className="faq-eyebrow mb-4 text-xs font-bold tracking-[0.2em]"><TextFadeIn as="span">{"FREQUENTLY ASKED"}</TextFadeIn></p>
          <h2 id="faq-title" className="section-title text-4xl text-[var(--foreground)] md:text-6xl"><TextFadeIn as="span">{"Questions?"}</TextFadeIn><br /><em className="title-accent"><TextFadeIn as="span">{"Answered."}</TextFadeIn></em></h2>
          {/* <p className="faq-description mt-6 max-w-sm text-base leading-relaxed">
            <TextFadeIn as="span">{"Learn more about my process, tech stack, availability, and how we can collaborate on your next project."}</TextFadeIn>
            </p> */}
          {/* <a href="/#services" className="mt-8 inline-flex rounded-sm text-sm font-semibold text-[var(--neon-ice)] underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"><TextFadeIn as="span">{"Explore capabilities"}</TextFadeIn></a> */}
        </div>
        <AccordionGhost />
      </div>
    </section>
  );
}
