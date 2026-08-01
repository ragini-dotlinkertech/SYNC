import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { AppDownloadCTA } from "@/components/sections/AppDownloadCTA";
import { PLATFORM_FEATURES } from "@/content/platform";

export function PlatformPage() {
  useSEO({ title: `${PRODUCT_NAME} — Platform`, path: LANDING_ROUTES.platform });

  return (
    <div className="space-y-16 pb-20">
      <PageHero
        eyebrow="Platform"
        title="One record, owned by you"
        description="A longitudinal personal health record that brings your entire medical history into a single, shareable, chronological record."
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What's included" title="Everything lives in the Synk Health app" />
        <FeatureGrid items={PLATFORM_FEATURES} />
      </section>

      <section className="px-4 sm:px-6 lg:px-8">
        <AppDownloadCTA />
      </section>
    </div>
  );
}
