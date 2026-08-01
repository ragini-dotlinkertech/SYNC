import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";

export function TermsPage() {
  useSEO({
    title: `${PRODUCT_NAME} — Terms & Conditions`,
    path: LANDING_ROUTES.terms,
    robots: "noindex, follow",
  });

  return (
    <div className="space-y-10 pb-20">
      <PageHero eyebrow="Legal" title="Terms & Conditions" />

      <section className="mx-auto max-w-3xl space-y-4 px-4 text-sm text-muted-foreground sm:px-6 lg:px-8">
        <p className="rounded-md border border-dashed border-border bg-secondary/40 px-4 py-3 text-foreground">
          Synk Health is currently a pre-launch demo / MVP build. This page holds placeholder legal
          text pending real terms drafted by counsel — it is not yet a legally binding document.
        </p>
        <p>
          When published, these terms will cover account eligibility, acceptable use, the scope of
          Synk Check screening bookings and payments (via Mobile Money and card), the role of
          partner laboratories, membership billing for Synk Plus, and the limits of the platform —
          including that results shown require professional interpretation and Synk Health does not
          provide medical diagnoses.
        </p>
      </section>
    </div>
  );
}
