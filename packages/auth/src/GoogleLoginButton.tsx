import { Button, type ButtonProps } from "@sync-platform/ui";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-4 shrink-0" aria-hidden>
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20.4H24v7.2h11.3c-1.6 4.5-5.9 7.7-11.3 7.7-6.9 0-12.5-5.6-12.5-12.5S17.1 10.3 24 10.3c3.2 0 6.1 1.2 8.3 3.2l5.1-5.1C34.2 5.3 29.4 3.3 24 3.3 12.6 3.3 3.3 12.6 3.3 24S12.6 44.7 24 44.7 44.7 35.4 44.7 24c0-1.2-.1-2.4-.3-3.5z"
      />
      <path
        fill="#FF3D00"
        d="m6.3 14.7 5.9 4.3C13.8 15.4 18.5 12.3 24 12.3c3.2 0 6.1 1.2 8.3 3.2l5.1-5.1C34.2 7.3 29.4 5.3 24 5.3c-7.5 0-14 4.2-17.3 10.4z"
      />
      <path
        fill="#4CAF50"
        d="M24 44.7c5.3 0 10-1.8 13.7-5l-6.3-5.3c-2 1.4-4.6 2.3-7.4 2.3-5.4 0-9.9-3.6-11.5-8.6l-6.1 4.7c3.2 6.4 9.9 10.9 17.6 10.9z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20.4H24v7.2h11.3c-.8 2.3-2.2 4.2-4 5.6l6.3 5.3C40.9 35.5 44.7 30.3 44.7 24c0-1.2-.1-2.4-.3-3.5z"
      />
    </svg>
  );
}

export function GoogleLoginButton(props: Omit<ButtonProps, "children" | "leftIcon">) {
  return (
    <Button type="button" variant="outline" leftIcon={<GoogleIcon />} {...props}>
      Continue with Google
    </Button>
  );
}
