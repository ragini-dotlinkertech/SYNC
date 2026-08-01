import { Link } from "react-router-dom";
import { Button } from "@sync-platform/ui";
import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { CROSS_APP_LINKS } from "@/constants/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PARTNER_LAB_FEATURES } from "@/content/partnerLabs";

export function PartnerLabsPage() {
  useSEO({ title: `${PRODUCT_NAME} — Partner Labs`, path: LANDING_ROUTES.partnerLabs });

  return (
    <div className="space-y-16 pb-20">
      <PageHero
        eyebrow="For laboratories"
        title="Manage orders and results through the Lab Partner Portal"
        description="Lab staff log in to a dedicated portal to manage assigned orders, update specimen status, and upload validated results."
        actions={
          <>
            <Button asChild size="lg">
              <a href={CROSS_APP_LINKS.labPartnerSignIn}>Lab Partner Login</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to={LANDING_ROUTES.register}>Apply as a Partner Lab</Link>
            </Button>
          </>
        }
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Portal capabilities" title="What the Lab Partner Portal does" />
        <FeatureGrid items={PARTNER_LAB_FEATURES} columns={2} />
      </section>
    </div>
  );
}
