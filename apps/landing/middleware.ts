/**
 * Vercel Edge Middleware — the single-domain "gateway" for the whole Synk
 * Health platform. Landing is the only publicly-deployed URL; this reverse-
 * proxies /admin/* to the Admin deployment and /lab-partner/* to the Lab
 * Partner deployment so the visitor never sees a different domain/URL.
 *
 * Both target apps are built with a matching basepath (Admin's TanStack
 * Router `basepath: "/admin"`, Lab Partner's Vite `base: "/lab-partner/"`),
 * so the path is forwarded unchanged — same convention as Next.js "multi-zone"
 * deployments.
 *
 * Only runs on Vercel (Edge Middleware has no equivalent in local `vite dev`)
 * — cross-app proxying can only be verified after real deployment.
 *
 * Set these on the Landing Vercel project once Admin/Lab Partner are deployed:
 *   ADMIN_DEPLOYMENT_URL       e.g. https://synk-admin.vercel.app
 *   LAB_PARTNER_DEPLOYMENT_URL e.g. https://synk-lab-partner.vercel.app
 * (Plain env vars, not VITE_-prefixed — this file runs server-side only and
 * is never bundled into client JS.)
 */

export const config = {
  matcher: ["/admin/:path*", "/lab-partner/:path*"],
};

function targetOriginFor(pathname: string): string | undefined {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return process.env.ADMIN_DEPLOYMENT_URL;
  }
  if (pathname === "/lab-partner" || pathname.startsWith("/lab-partner/")) {
    return process.env.LAB_PARTNER_DEPLOYMENT_URL;
  }
  return undefined;
}

export default async function middleware(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const origin = targetOriginFor(url.pathname);

  if (!origin) {
    return new Response(
      "This portal isn't connected yet. Set ADMIN_DEPLOYMENT_URL / LAB_PARTNER_DEPLOYMENT_URL " +
        "in the Landing Vercel project's environment variables once that app is deployed.",
      { status: 503, headers: { "content-type": "text/plain" } },
    );
  }

  const target = new URL(url.pathname + url.search, origin);

  const headers = new Headers(request.headers);
  headers.delete("host");

  const isBodylessMethod = request.method === "GET" || request.method === "HEAD";

  const upstreamResponse = await fetch(target, {
    method: request.method,
    headers,
    body: isBodylessMethod ? undefined : request.body,
    redirect: "manual",
  });

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers: upstreamResponse.headers,
  });
}
