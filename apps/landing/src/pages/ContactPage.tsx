import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { TodoNote } from "@/components/sections/TodoNote";

export function ContactPage() {
  useSEO({ title: `${PRODUCT_NAME} — Contact`, path: LANDING_ROUTES.contact });

  return (
    <div className="space-y-10 pb-20">
      <PageHero eyebrow="Contact" title="Get in touch" />

      <section className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8">
        <TodoNote>
          The BRD does not specify a public contact email, phone number, or support address for Synk
          Health in Ghana — only DotLinker Technologies' corporate head office (Kolkata, India)
          appears in the document, which is the engagement's software vendor, not a Synk Health
          support channel. Real contact details will be published here once provided.
        </TodoNote>
      </section>
    </div>
  );
}
