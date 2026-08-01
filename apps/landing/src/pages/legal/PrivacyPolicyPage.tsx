import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";

export function PrivacyPolicyPage() {
  useSEO({
    title: `${PRODUCT_NAME} — Privacy Policy`,
    path: LANDING_ROUTES.privacy,
    robots: "noindex, follow",
  });

  return (
    <div className="space-y-10 pb-20">
      <PageHero eyebrow="Legal" title="Privacy Policy" />

      <section className="mx-auto max-w-3xl space-y-4 px-4 text-sm text-muted-foreground sm:px-6 lg:px-8">
        <p className="rounded-md border border-dashed border-border bg-secondary/40 px-4 py-3 text-foreground">
          Synk Health is currently a pre-launch demo / MVP build. This page holds placeholder legal
          text pending a real privacy policy drafted by counsel — it is not yet a legally binding
          document.
        </p>
        <p>
          When published, this policy will explain what personal and health information Synk Health
          collects, how it is used, who it may be shared with (including partner laboratories for
          the purpose of fulfilling a screening you book), and how you can access, export, or delete
          your data — consistent with Ghana's Data Protection Act, 2012 (Act 843).
        </p>
        <p>
          Synk Health is designed around the principle that you control your own health information:
          you choose what goes into your profile, what gets shared, and for how long any share
          remains active.
        </p>
      </section>
    </div>
  );
}
