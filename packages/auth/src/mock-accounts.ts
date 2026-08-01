import type { AuthUser, AppId } from "@sync-platform/types";

interface MockAccount {
  user: AuthUser;
  portal: AppId;
}

/**
 * Seed directory the mock login checks against, covering one representative
 * account per portal so the Platform Website's login can resolve a real
 * destination instead of always landing on the same portal. A real backend
 * replaces this directory entirely — nothing here is app-specific.
 */
export const MOCK_ACCOUNTS: Record<string, MockAccount> = {
  "admin@synk.gh": {
    user: { id: "ADM-0042", email: "admin@synk.gh", displayName: "Adjoa Danso", role: "admin" },
    portal: "admin",
  },
  "e.oseibonsu@synkhealth.lab.gh": {
    user: {
      id: "STF-0091",
      email: "e.oseibonsu@synkhealth.lab.gh",
      displayName: "Emanuel Osei-Bonsu, MLS",
      role: "lab_partner",
    },
    portal: "lab-partner",
  },
};
