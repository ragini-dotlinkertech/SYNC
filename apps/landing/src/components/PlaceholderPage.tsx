import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";

interface PlaceholderPageProps {
  title: string;
  path: string;
}

/**
 * Every marketing/auth page is a TODO(BRD) placeholder until Step 5 implements
 * real BRD-grounded content — this is the one shared shell for all of them,
 * extracted immediately since ~15 pages need the identical structure now.
 */
export function PlaceholderPage({ title, path }: PlaceholderPageProps) {
  useSEO({ title: `${PRODUCT_NAME} — ${title}`, path });

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        TODO(BRD)
      </p>
      <h1 className="page-title mt-3 text-foreground">{title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Content for this page is pending BRD-driven implementation.
      </p>
    </div>
  );
}
