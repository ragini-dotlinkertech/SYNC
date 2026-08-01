import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { PageHeader } from "@sync-platform/ui";
import { SectionCard } from "@sync-platform/ui";
import { AppForm } from "@/components/forms/AppForm";
import { TextField, SelectField, SwitchField, FieldRow } from "@/components/forms/fields";
import { Button } from "@sync-platform/ui";
import { Badge } from "@sync-platform/ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@sync-platform/ui";
import { Avatar, AvatarFallback } from "@sync-platform/ui";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@sync-platform/ui";
import { initials } from "@/utils/format";
import { PLATFORM_ROLES, PLATFORM_ROLE_LABELS, APP_ACCESS } from "@sync-platform/config";
import type { PlatformRole } from "@sync-platform/types";
import { useAuthStore } from "@/store/auth";

const ADMIN_PORTAL_ROLES = PLATFORM_ROLES.filter((role) => APP_ACCESS[role].includes("admin"));

export const Route = createFileRoute("/_admin/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Synk Health Admin" },
      { name: "description", content: "Organisation profile, team roles, security and notification settings." },
      { property: "og:title", content: "Settings — Synk Health Admin" },
      { property: "og:description", content: "Configure the Synk Health admin workspace." },
    ],
  }),
  component: SettingsPage,
});

const orgSchema = z.object({
  name: z.string().min(2, "Organisation name is required"),
  supportEmail: z.string().email("Enter a valid email"),
  country: z.string().min(1),
  currency: z.string().min(1),
});

const securitySchema = z.object({
  twoFactor: z.boolean(),
  sessionTimeout: z.string().min(1),
  ipAllowlist: z.boolean(),
});

const notificationSchema = z.object({
  orderAlerts: z.boolean(),
  paymentFailures: z.boolean(),
  weeklyDigest: z.boolean(),
});

const TEAM = [
  { name: "Kwame Boateng", email: "kwame@synk.gh", role: "Owner" },
  { name: "Efua Sarpong", email: "efua@synk.gh", role: "Operations" },
  { name: "Nii Armah", email: "nii@synk.gh", role: "Finance" },
  { name: "Adjoa Owusu", email: "adjoa@synk.gh", role: "Support" },
];

function SettingsPage() {
  const role = useAuthStore((s) => s.user?.role);
  const updateProfile = useAuthStore((s) => s.updateProfile);

  const orgForm = useForm<z.infer<typeof orgSchema>>({
    resolver: zodResolver(orgSchema),
    defaultValues: {
      name: "Synk Health",
      supportEmail: "support@synk.gh",
      country: "Ghana",
      currency: "GHS",
    },
  });

  const securityForm = useForm<z.infer<typeof securitySchema>>({
    resolver: zodResolver(securitySchema),
    defaultValues: { twoFactor: true, sessionTimeout: "30", ipAllowlist: false },
  });

  const notificationForm = useForm<z.infer<typeof notificationSchema>>({
    resolver: zodResolver(notificationSchema),
    defaultValues: { orderAlerts: true, paymentFailures: true, weeklyDigest: false },
  });

  const saved = () => toast.success("Settings saved");

  return (
    <>
      <PageHeader title="Settings" description="Workspace configuration for the Synk Health admin portal." />

      <Tabs defaultValue="organisation">
        <TabsList>
          <TabsTrigger value="organisation">Organisation</TabsTrigger>
          <TabsTrigger value="team">Team & roles</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="organisation" className="mt-4">
          <SectionCard title="Organisation profile" description="Shown on receipts and member communication">
            <AppForm form={orgForm} onSubmit={saved} className="max-w-2xl space-y-4">
              <FieldRow>
                <TextField control={orgForm.control} name="name" label="Organisation name" />
                <TextField control={orgForm.control} name="supportEmail" label="Support email" type="email" />
              </FieldRow>
              <FieldRow>
                <SelectField
                  control={orgForm.control}
                  name="country"
                  label="Country"
                  options={[
                    { label: "Ghana", value: "Ghana" },
                    { label: "Nigeria", value: "Nigeria" },
                    { label: "Kenya", value: "Kenya" },
                  ]}
                />
                <SelectField
                  control={orgForm.control}
                  name="currency"
                  label="Currency"
                  options={[
                    { label: "Ghana Cedi (GHS)", value: "GHS" },
                    { label: "US Dollar (USD)", value: "USD" },
                  ]}
                />
              </FieldRow>
              <div className="pt-2">
                <Button type="submit">Save changes</Button>
              </div>
            </AppForm>
          </SectionCard>
        </TabsContent>

        <TabsContent value="team" className="mt-4 space-y-4">
          <SectionCard
            title="Preview access as"
            description="See the sidebar and pages another role would see. QA only — does not change any real permissions."
          >
            <Select
              value={role}
              onValueChange={(value) => updateProfile({ role: value as PlatformRole })}
            >
              <SelectTrigger className="w-56">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {ADMIN_PORTAL_ROLES.map((r) => (
                  <SelectItem key={r} value={r}>
                    {PLATFORM_ROLE_LABELS[r]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </SectionCard>

          <SectionCard
            title="Team members"
            description="Role-based access to the admin portal"
            padded={false}
            actions={<Button size="sm">Invite member</Button>}
          >
            <ul className="divide-y divide-border">
              {TEAM.map((person) => (
                <li key={person.email} className="flex items-center gap-3 px-5 py-3.5">
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-primary-soft text-[11px] font-medium text-primary">
                      {initials(person.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{person.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{person.email}</p>
                  </div>
                  <Badge variant="secondary" className="font-normal">
                    {person.role}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    Manage
                  </Button>
                </li>
              ))}
            </ul>
          </SectionCard>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <SectionCard title="Security" description="Protect access to member health data">
            <AppForm form={securityForm} onSubmit={saved} className="max-w-2xl space-y-5">
              <SwitchField
                control={securityForm.control}
                name="twoFactor"
                label="Require two-step verification"
                description="All administrators must confirm a one-time code at sign in."
              />
              <SwitchField
                control={securityForm.control}
                name="ipAllowlist"
                label="Restrict to allowlisted IPs"
                description="Only permit portal access from approved office networks."
              />
              <SelectField
                control={securityForm.control}
                name="sessionTimeout"
                label="Session timeout"
                options={[
                  { label: "15 minutes", value: "15" },
                  { label: "30 minutes", value: "30" },
                  { label: "1 hour", value: "60" },
                ]}
              />
              <div className="pt-2">
                <Button type="submit">Save security settings</Button>
              </div>
            </AppForm>
          </SectionCard>
        </TabsContent>

        <TabsContent value="notifications" className="mt-4">
          <SectionCard title="Notifications" description="Choose what the team is alerted about">
            <AppForm form={notificationForm} onSubmit={saved} className="max-w-2xl space-y-5">
              <SwitchField
                control={notificationForm.control}
                name="orderAlerts"
                label="New diagnostic orders"
                description="Notify operations when an order is placed."
              />
              <SwitchField
                control={notificationForm.control}
                name="paymentFailures"
                label="Payment failures"
                description="Alert finance when a settlement fails."
              />
              <SwitchField
                control={notificationForm.control}
                name="weeklyDigest"
                label="Weekly performance digest"
                description="A Monday morning summary of platform activity."
              />
              <div className="pt-2">
                <Button type="submit">Save preferences</Button>
              </div>
            </AppForm>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </>
  );
}
