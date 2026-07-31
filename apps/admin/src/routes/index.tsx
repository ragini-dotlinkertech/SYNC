import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartPulse } from "lucide-react";
import { Button } from "@sync-platform/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Synk Health — Preventive Health Platform for Ghana" },
      {
        name: "description",
        content:
          "Synk Health is a personal health record, preventive diagnostics marketplace and longitudinal health passport for Ghana.",
      },
      { property: "og:title", content: "Synk Health — Preventive Health Platform for Ghana" },
      {
        property: "og:description",
        content: "Synk Health is a personal health record, preventive diagnostics marketplace and longitudinal health passport for Ghana.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Synk Health",
          description:
            "Synk Health is a personal health record, preventive diagnostics marketplace and longitudinal health passport for Ghana.",
        }),
      },
    ],
  }),
  component: LandingPlaceholder,
});

function LandingPlaceholder() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <HeartPulse className="size-5" aria-hidden />
      </span>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        Synk Health — Preventive Health Platform for Ghana
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        Personal health records, preventive diagnostics and a longitudinal health passport for
        Ghana. The public website will live here.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link to="/home">
            Open admin portal
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/login">Sign in</Link>
        </Button>
      </div>
    </main>
  );
}
