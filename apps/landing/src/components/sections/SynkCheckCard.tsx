import { Check } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
} from "@sync-platform/ui";
import { Link } from "react-router-dom";
import type { SynkCheckPackage } from "@/content/synkCheck";
import { LANDING_ROUTES } from "@/constants/routes";

export function SynkCheckCard({ pkg }: { pkg: SynkCheckPackage }) {
  return (
    <Card className="surface flex flex-col">
      <CardHeader>
        <CardTitle className="card-title">{pkg.name}</CardTitle>
        <CardDescription>{pkg.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <ul className="space-y-1.5">
          {pkg.includedTests.map((test) => (
            <li key={test} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              {test}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
          <p className="text-lg font-semibold text-foreground">
            GHS {pkg.priceGHS.toLocaleString()}
          </p>
          <Button asChild size="sm">
            <Link to={LANDING_ROUTES.register}>Book screening</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
