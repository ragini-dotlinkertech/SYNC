import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Badge,
  Button,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@sync-platform/ui";
import { Check } from "lucide-react";
import { PRODUCT_NAME } from "@sync-platform/config";
import { useSEO } from "@/lib/seo";
import { LANDING_ROUTES } from "@/constants/routes";
import { PageHero } from "@/components/sections/PageHero";
import { MEMBERSHIP_TIERS } from "@/content/membership";

export function PricingPage() {
  useSEO({ title: `${PRODUCT_NAME} — Membership`, path: LANDING_ROUTES.pricing });
  const [cycle, setCycle] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="space-y-10 pb-20">
      <PageHero
        eyebrow="Membership"
        title="Free and Synk Plus membership"
        description="Two membership tiers, billed monthly or annually on the paid tier."
      />

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <Tabs value={cycle} onValueChange={(v) => setCycle(v as "monthly" | "annual")}>
            <TabsList>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="annual">Annual</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </section>

      <section className="mx-auto grid max-w-4xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
        {MEMBERSHIP_TIERS.map((tier) => {
          const price = cycle === "monthly" ? tier.priceMonthlyGHS : tier.priceAnnualGHS;
          const isPaid = tier.name !== "Free";

          return (
            <Card key={tier.name} className="surface flex flex-col">
              <CardHeader>
                <CardTitle className="card-title flex items-center gap-2">
                  {tier.name} {isPaid ? <Badge variant="brand">Paid</Badge> : null}
                </CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <p className="text-2xl font-semibold text-foreground">
                  {price === 0 ? "Free" : `GHS ${price?.toLocaleString()}`}
                  {price !== 0 ? (
                    <span className="text-sm font-normal text-muted-foreground">
                      {" "}
                      / {cycle === "monthly" ? "month" : "year"}
                    </span>
                  ) : null}
                </p>
                <ul className="space-y-1.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4">
                  {isPaid ? (
                    <Button
                      className="w-full"
                      disabled
                      title="Subscription checkout is not live in this demo"
                    >
                      Coming soon
                    </Button>
                  ) : (
                    <Button asChild className="w-full">
                      <Link to={LANDING_ROUTES.register}>Get Started</Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="caption">
          Prices shown are illustrative demo figures for presentation purposes. Synk Plus billing is
          not yet live — subscribing is marked "Coming soon" until real checkout is built.
        </p>
      </section>
    </div>
  );
}
