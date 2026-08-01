import { Link } from "react-router-dom";
import { Button, Badge } from "@sync-platform/ui";
import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { HealthPassportPreview } from "@/components/sections/HealthPassportPreview";
import { SECURE_SHARING_FEATURES } from "@/content/secureSharing";

export function HealthPassportPage() {
  useSEO({ title: `${PRODUCT_NAME} — Health Passport`, path: LANDING_ROUTES.healthPassport });

  return (
    <div className="space-y-16 pb-20">
      <PageHero
        eyebrow="Health Passport"
        title="Your entire medical history, on one timeline"
        description="Every uploaded document and every validated Synk Check result adds to a single, chronological record — filterable, and yours to share."
        actions={
          <Button asChild size="lg">
            <Link to={LANDING_ROUTES.register}>Get Started</Link>
          </Button>
        }
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeading
            title="A preview of your passport"
            description="Illustrative example — not real member data."
          />
          <Badge variant="outline">Preview</Badge>
        </div>
        <HealthPassportPreview />
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Secure sharing"
          title="Share your health summary, on your terms"
          description="Designed as a user-controlled sharing capability — you decide what's included, and access is time-limited."
        />
        <FeatureGrid items={SECURE_SHARING_FEATURES} />
      </section>
    </div>
  );
}
