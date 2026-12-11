import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion-ghost-utils/accordion";
import { TextFadeIn } from "@/components/ui/text-fade-in";

const sections = [
  { value: "services", title: "What kind of projects does Kishan work on?", body: "I design and build animated websites, interactive portfolios, and full-stack web applications using React, Next.js, TypeScript, GSAP, Three.js, and Node.js." },
  { value: "existing", title: "Can you redesign or upgrade an existing website?", body: "Yes. I can audit your current site to improve its visual polish, motion, mobile responsiveness, accessibility, and Core Web Vitals performance." },
  { value: "timeline", title: "How long does a typical project take?", body: "A focused portfolio or landing site usually takes 2 to 3 weeks, while multi-page sites and full-stack web applications take 4 to 8 weeks depending on scope." },
  { value: "pricing", title: "Are you available for freelance or contract roles?", body: "I take on select freelance projects, product sprints, and contract collaborations. Reach out with your timeline and goals to check current availability." },
  { value: "seo", title: "Do you handle both design and development?", body: "Yes. I work across UI/UX design, motion choreography, frontend engineering, and backend integration so the final product stays cohesive from end to end." },
  { value: "support", title: "What happens after a project launches?", body: "I provide clean source code, deployment support, and optional ongoing maintenance or feature iterations as your product evolves." },
];

export default function AccordionGhost() {
  return (
    <Accordion type="single" collapsible variant="ghost" indicator="plus" className="faq-accordion w-full">
      {sections.map((section, index) => (
        <AccordionItem key={section.value} value={section.value}>
          <AccordionTrigger>
            <span className="flex items-start gap-3">
              <span className="mt-1 w-4 shrink-0 font-mono text-xs text-[var(--muted-text,var(--muted-foreground))]"><TextFadeIn as="span">{String(index + 1).padStart(2, "0")}</TextFadeIn></span>
              <span><TextFadeIn as="span">{section.title}</TextFadeIn></span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pl-7"><TextFadeIn>{section.body}</TextFadeIn></AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
