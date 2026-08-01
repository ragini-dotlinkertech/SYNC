import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { TodoNote } from "@/components/sections/TodoNote";

export function ResourcesPage() {
  useSEO({ title: `${PRODUCT_NAME} — Resources`, path: LANDING_ROUTES.resources });

  return (
    <div className="space-y-10 pb-20">
      <PageHero eyebrow="Resources" title="Resources" />

      <section className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8">
        <TodoNote>
          The BRD does not define a resources/help center section, FAQ content, or guides — this
          page will be built once that content is specified.
        </TodoNote>
      </section>
    </div>
  );
}
