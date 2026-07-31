import { Link, useRouterState } from "@tanstack/react-router";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@sync-platform/ui";
import { titleCase } from "@sync-platform/ui";
import { Fragment } from "react";

export function Breadcrumbs() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const segments = pathname.split("/").filter(Boolean);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to="/home">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {segments
          .filter((s) => s !== "home")
          .map((segment, i, arr) => (
            <Fragment key={`${segment}-${i}`}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {i === arr.length - 1 ? (
                  <BreadcrumbPage>{titleCase(segment)}</BreadcrumbPage>
                ) : (
                  <span className="text-muted-foreground">{titleCase(segment)}</span>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
