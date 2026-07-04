import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Optimistic guard (Next.js 16 renamed `middleware` -> `proxy`, Node runtime).
// Only checks for a session cookie to cheaply keep unauthenticated users out.
// Real role verification happens server-side in the /admin and /account layouts.
const PUBLIC_PATHS = new Set(["/admin/login", "/account/login", "/account/signup"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_PATHS.has(pathname)) return NextResponse.next();

  const hasSession = request.cookies.has("ps_session");
  if (!hasSession) {
    const loginPath = pathname.startsWith("/account") ? "/account/login" : "/admin/login";
    const url = new URL(loginPath, request.url);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};
