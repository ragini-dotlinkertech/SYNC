import { Link } from "react-router-dom";
import { Button, Badge } from "@sync-platform/ui";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { CROSS_APP_LINKS } from "@/constants/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { TrustPillars } from "@/components/sections/TrustPillars";
import { StepFlow } from "@/components/sections/StepFlow";
import { SynkCheckCard } from "@/components/sections/SynkCheckCard";
import { MY_HEALTH_FIELDS } from "@/content/myHealth";
import { MY_RECORDS_DOCUMENT_TYPES, MY_RECORDS_FORMATS } from "@/content/myRecords";
import { HOW_IT_WORKS_STEPS } from "@/content/howItWorks";
import { SYNK_CHECK_PACKAGES } from "@/content/synkCheck";

export function HomePage() {
  useSEO({ path: LANDING_ROUTES.home });

  return (
    <div className="space-y-20 pb-20 sm:space-y-28">
      <PageHero
        eyebrow="Personal Health Record & Preventive Diagnostics for Ghana"
        title="Your health records. Your diagnostics. Your health history. All in one place."
        description="Synk Health gives you a single, secure place to build your health profile, store your records, book preventive lab screening, and share your health history on your own terms."
        actions={
          <>
            <Button asChild size="lg">
              <Link to={LANDING_ROUTES.register}>Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to={LANDING_ROUTES.diagnostics}>Explore Synk Check</Link>
            </Button>
          </>
        }
      />

      {/* Trust / value proposition */}
      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Synk Health"
          title="Four pillars, one health record"
          description="Everything is built around a simple idea: your health information belongs to you."
        />
        <TrustPillars />
      </section>

      {/* How it works teaser */}
      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The journey" title="How Synk Health works" />
        <StepFlow steps={HOW_IT_WORKS_STEPS} />
        <div className="flex justify-center">
          <Button asChild variant="outline">
            <Link to={LANDING_ROUTES.howItWorks}>See the full journey</Link>
          </Button>
        </div>
      </section>

      {/* My Health */}
      <section id="my-health" className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="surface grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent-brand-foreground">
              My Health
            </p>
            <h2 className="section-title mt-2 text-foreground">
              A health profile that belongs to you
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Build a personal health profile covering the essentials clinicians and emergency
              responders need — you decide what it holds, and you control who ever sees it.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {MY_HEALTH_FIELDS.map((field) => (
              <Badge key={field} variant="secondary">
                {field}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* My Records */}
      <section id="my-records" className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="surface grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="order-2 lg:order-1">
            <div className="flex flex-wrap gap-2">
              {MY_RECORDS_DOCUMENT_TYPES.map((type) => (
                <Badge key={type} variant="outline">
                  {type}
                </Badge>
              ))}
            </div>
            <p className="caption mt-4">
              Supported formats: {MY_RECORDS_FORMATS.join(", ")} — each with a date, category, and
              note.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent-brand-foreground">
              My Records
            </p>
            <h2 className="section-title mt-2 text-foreground">
              Your medical history, organized in one place
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Upload prior lab reports, prescriptions, imaging reports, and discharge summaries.
              Synk Health is built to keep documents encrypted and organized so your history is
              there when you need it.
            </p>
          </div>
        </div>
      </section>

      {/* Synk Check teaser */}
      <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Synk Check"
            title="Preventive screening, priced upfront"
            description="A demo catalog of screening packages — book, pay by Mobile Money or card, and track your order to a validated result."
          />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SYNK_CHECK_PACKAGES.slice(0, 3).map((pkg) => (
            <SynkCheckCard key={pkg.name} pkg={pkg} />
          ))}
        </div>
        <div className="flex justify-center">
          <Button asChild variant="outline">
            <Link to={LANDING_ROUTES.diagnostics}>See all Synk Check packages</Link>
          </Button>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 sm:px-6 lg:px-8">
        <CTABanner
          title="Take control of your health journey."
          description="Create your Synk Health profile, book your first preventive screening, and start building your Health Passport."
          actions={
            <>
              <Button asChild size="lg">
                <Link to={LANDING_ROUTES.register}>Get Started</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={CROSS_APP_LINKS.adminSignIn}>Sign In</a>
              </Button>
            </>
          }
        />
      </section>
    </div>
  );
}
