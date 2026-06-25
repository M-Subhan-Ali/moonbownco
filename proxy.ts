import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_COOKIE = "mb_admin_session";

/**
 * Edge-level gate for /admin. Only checks that a session cookie is present and
 * redirects to /login otherwise. Full token verification happens server-side in
 * the admin layout (Node runtime) where the hashing secret is available.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin")) {
    const hasSession = Boolean(request.cookies.get(ADMIN_COOKIE)?.value);
    if (!hasSession) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
