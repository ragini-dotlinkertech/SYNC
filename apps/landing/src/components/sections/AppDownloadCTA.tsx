import { Button } from "@sync-platform/ui";
import { CTABanner } from "./CTABanner";

interface AppDownloadCTAProps {
  title?: string;
  description?: string;
}

/**
 * Member-facing features (My Health, My Records, Synk Check, Passport, Secure
 * Sharing) are delivered by the native Flutter mobile app per the BRD, not
 * this web portal — every page describing them ends in this CTA instead of
 * an interactive web flow. Store links are TODO(BRD): the app isn't published yet.
 */
export function AppDownloadCTA({
  title = "Get the Synk Health app",
  description = "My Health, My Records, Synk Check booking, your Health Passport, and Secure Sharing live in the Synk Health mobile app for iOS and Android.",
}: AppDownloadCTAProps) {
  return (
    <CTABanner
      title={title}
      description={description}
      actions={
        <>
          <Button variant="outline" disabled title="TODO(BRD): App Store link not yet available">
            App Store — Coming Soon
          </Button>
          <Button variant="outline" disabled title="TODO(BRD): Google Play link not yet available">
            Google Play — Coming Soon
          </Button>
        </>
      }
    />
  );
}
