import { Link } from "react-router-dom";
import { PRODUCT_NAME, PORTAL_TAGLINES } from "@sync-platform/config";
import { LANDING_ROUTES } from "@/constants/routes";
import { CROSS_APP_LINKS } from "@/constants/navigation";

interface FooterLink {
  label: string;
  to: string;
  external?: boolean;
}

interface FooterSection {
  heading: string;
  links: FooterLink[];
}

const FOOTER_SECTIONS: FooterSection[] = [
  {
    heading: "Product",
    links: [
      { label: "My Health", to: `${LANDING_ROUTES.home}#my-health` },
      { label: "My Records", to: `${LANDING_ROUTES.home}#my-records` },
      { label: "Synk Check", to: LANDING_ROUTES.diagnostics },
      { label: "Health Passport", to: LANDING_ROUTES.healthPassport },
      { label: "Membership", to: LANDING_ROUTES.pricing },
    ],
  },
  {
    heading: "For Partners",
    links: [{ label: "Lab Partner Portal", to: CROSS_APP_LINKS.labPartnerSignIn, external: true }],
  },
  {
    heading: "Company",
    links: [
      { label: "About", to: LANDING_ROUTES.about },
      { label: "Security", to: LANDING_ROUTES.security },
      { label: "Contact", to: LANDING_ROUTES.contact },
      { label: "FAQ", to: LANDING_ROUTES.faq },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", to: LANDING_ROUTES.privacy },
      { label: "Terms & Conditions", to: LANDING_ROUTES.terms },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <p className="font-display text-lg font-semibold text-foreground">{PRODUCT_NAME}</p>
            <p className="mt-2 text-sm text-muted-foreground">{PORTAL_TAGLINES.platform}</p>
            <p className="caption mt-4">Built for Ghana 🇬🇭</p>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <div key={section.heading}>
              <h3 className="text-sm font-semibold text-foreground">{section.heading}</h3>
              <ul className="mt-3 space-y-2">
                {section.links.map((link) =>
                  link.external ? (
                    <li key={link.label}>
                      <a
                        href={link.to}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </li>
                  ) : (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="caption">
            &copy; {year} {PRODUCT_NAME}. All rights reserved.
          </p>
          <p className="caption">
            Payments via MTN MoMo, Vodafone Cash & AirtelTigo Money · Aligned to Ghana's Data
            Protection Act, 2012 (Act 843)
          </p>
        </div>
      </div>
    </footer>
  );
}
