import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { TodoNote } from "@/components/sections/TodoNote";

export function AboutPage() {
  useSEO({ title: `${PRODUCT_NAME} — About`, path: LANDING_ROUTES.about });

  return (
    <div className="space-y-10 pb-20">
      <PageHero
        eyebrow="About"
        title={PRODUCT_NAME}
        description="Synk Health is a subscription-based personal health record and preventive diagnostics platform built for Ghana. It gives individuals ownership of their own health data, a marketplace to book and pay for laboratory screening packages, and a longitudinal health passport that brings their entire medical history into a single, shareable, chronological record."
      />

      <section className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8">
        <TodoNote>
          Company background, mission statement, and team details are not specified in the BRD.
        </TodoNote>
      </section>
    </div>
  );
}
