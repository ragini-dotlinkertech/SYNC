import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@sync-platform/ui";

export interface FeatureItem {
  title: string;
  description: string;
}

interface FeatureGridProps {
  items: FeatureItem[];
  columns?: 2 | 3;
}

export function FeatureGrid({ items, columns = 3 }: FeatureGridProps) {
  return (
    <div
      className={`grid gap-4 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
    >
      {items.map((item) => (
        <Card key={item.title} className="surface">
          <CardHeader>
            <CardTitle className="card-title">{item.title}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </CardHeader>
          <CardContent />
        </Card>
      ))}
    </div>
  );
}
