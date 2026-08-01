import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@sync-platform/ui";
import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { FAQ_ITEMS } from "@/content/faq";

export function FaqPage() {
  useSEO({ title: `${PRODUCT_NAME} — FAQ`, path: LANDING_ROUTES.faq });

  return (
    <div className="space-y-10 pb-20">
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Answers to common questions about Synk Health, Synk Check, and your Health Passport."
      />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-sm font-semibold text-foreground">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
