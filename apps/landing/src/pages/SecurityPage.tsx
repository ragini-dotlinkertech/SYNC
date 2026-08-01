import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { SECURITY_FEATURES } from "@/content/security";

export function SecurityPage() {
  useSEO({ title: `${PRODUCT_NAME} — Security`, path: LANDING_ROUTES.security });

  return (
    <div className="space-y-16 pb-20">
      <PageHero
        eyebrow="Security & compliance"
        title="Your health data, protected by design"
        description="Risk-appropriate identity verification, encryption, audit logging, and clinical governance built into every layer of the platform."
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading title="How your data is protected" />
        <FeatureGrid items={SECURITY_FEATURES} />
      </section>
    </div>
  );
}
