import { Badge, Button } from "@sync-platform/ui";
import { Link } from "react-router-dom";
import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { StepFlow } from "@/components/sections/StepFlow";
import { SynkCheckCard } from "@/components/sections/SynkCheckCard";
import { DIAGNOSTICS_FEATURES } from "@/content/diagnostics";
import { SYNK_CHECK_PACKAGES } from "@/content/synkCheck";
import { BOOKING_FLOW_STEPS } from "@/content/bookingFlow";

export function DiagnosticsPage() {
  useSEO({ title: `${PRODUCT_NAME} — Synk Check`, path: LANDING_ROUTES.diagnostics });

  return (
    <div className="space-y-16 pb-20">
      <PageHero
        eyebrow="Synk Check"
        title="Book preventive lab screening, end to end"
        description="Browse, book, and pay for laboratory screening packages, then track every step through to a validated result."
        actions={
          <Button asChild size="lg">
            <Link to={LANDING_ROUTES.register}>Get Started</Link>
          </Button>
        }
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How it works" title="From booking to a validated result" />
        <FeatureGrid items={DIAGNOSTICS_FEATURES} />
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeading title="Launch catalog" description="Screening packages, priced in GHS." />
          <Badge variant="outline">Demo catalog</Badge>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SYNK_CHECK_PACKAGES.map((pkg) => (
            <SynkCheckCard key={pkg.name} pkg={pkg} />
          ))}
        </div>
        <p className="caption text-center">
          These packages and prices are illustrative demo content for presentation purposes, not a
          live connected catalog.
        </p>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Order tracking" title="What happens after you book" />
        <StepFlow steps={BOOKING_FLOW_STEPS} />
      </section>
    </div>
  );
}
