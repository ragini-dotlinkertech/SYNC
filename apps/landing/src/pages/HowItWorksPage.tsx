import { Link } from "react-router-dom";
import { Button } from "@sync-platform/ui";
import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { StepFlow } from "@/components/sections/StepFlow";
import { HOW_IT_WORKS_STEPS } from "@/content/howItWorks";
import { BOOKING_FLOW_STEPS } from "@/content/bookingFlow";

export function HowItWorksPage() {
  useSEO({ title: `${PRODUCT_NAME} — How It Works`, path: LANDING_ROUTES.howItWorks });

  return (
    <div className="space-y-16 pb-20">
      <PageHero
        eyebrow="How it works"
        title="From sign-up to a shareable health history"
        description="Seven steps take you from creating an account to a longitudinal Health Passport you control."
        actions={
          <Button asChild size="lg">
            <Link to={LANDING_ROUTES.register}>Get Started</Link>
          </Button>
        }
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The member journey" title="How Synk Health works" />
        <StepFlow steps={HOW_IT_WORKS_STEPS} />
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Synk Check booking"
          title="What happens after you book a screening"
          description="A visual preview of the order status your booking moves through, from package selection to a ready result."
        />
        <StepFlow steps={BOOKING_FLOW_STEPS} />
      </section>
    </div>
  );
}
