import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { PageHeader } from "@sync-platform/ui";
import { SectionCard } from "@sync-platform/ui";
import { KeyValueList } from "@sync-platform/ui";
import { Avatar, AvatarFallback } from "@sync-platform/ui";
import { Badge } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { AppForm } from "@/components/forms/AppForm";
import { TextField } from "@/components/forms/fields";
import { PLATFORM_ROLE_LABELS } from "@sync-platform/config";
import { useAuthStore } from "@/store/auth";
import { initials } from "@/utils/format";

export const Route = createFileRoute("/_admin/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Synk Health Admin" },
      { name: "description", content: "Your admin profile and account details." },
      { property: "og:title", content: "Profile — Synk Health Admin" },
      { property: "og:description", content: "Manage your Synk Health admin profile." },
    ],
  }),
  component: ProfilePage,
});

const schema = z.object({
  displayName: z.string().min(2, "Name is required"),
});

type FormValues = z.infer<typeof schema>;

function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { displayName: user?.displayName ?? "" },
  });

  const onSubmit = (values: FormValues) => {
    updateProfile({ displayName: values.displayName });
    toast.success("Profile updated");
  };

  if (!user) return null;

  return (
    <>
      <PageHeader title="Profile" description="Your account details for the Synk Health admin portal." />

      <div className="grid gap-5 xl:grid-cols-3">
        <SectionCard className="xl:col-span-1">
          <div className="flex flex-col items-center gap-3 text-center">
            <Avatar className="size-16">
              <AvatarFallback className="bg-primary-soft text-lg font-semibold text-primary">
                {initials(user.displayName)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-base font-semibold">{user.displayName}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
            <Badge variant="brand" className="font-normal">
              {PLATFORM_ROLE_LABELS[user.role]}
            </Badge>
          </div>

          <div className="mt-6 border-t border-border/60 pt-5">
            <KeyValueList
              columns={1}
              items={[
                { label: "User ID", value: user.id },
                { label: "Role", value: PLATFORM_ROLE_LABELS[user.role] },
                { label: "Portal", value: "Synk Health Admin" },
              ]}
            />
          </div>
        </SectionCard>

        <SectionCard
          title="Display name"
          description="Shown throughout the admin portal — sidebar, greetings and activity logs."
          className="xl:col-span-2"
        >
          <AppForm form={form} onSubmit={onSubmit} className="max-w-md space-y-4">
            <TextField control={form.control} name="displayName" label="Display name" />
            <div className="pt-2">
              <Button type="submit">Save changes</Button>
            </div>
          </AppForm>

          <div className="mt-8 border-t border-border/60 pt-5">
            <p className="text-sm text-muted-foreground">
              This is a demo account for presentation purposes. Email and role are fixed for the demo and cannot
              be changed here — see{" "}
              <a href="/settings" className="font-medium text-primary underline-offset-4 hover:underline">
                Settings
              </a>{" "}
              to preview the portal as a different role.
            </p>
          </div>
        </SectionCard>
      </div>
    </>
  );
}
