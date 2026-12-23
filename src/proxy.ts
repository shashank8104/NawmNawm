import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ALLOWED_EXACT_PATHS = new Set([
  "/",
  "/robots.txt",
  "/sitemap.xml",
  "/favicon.ico",
]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow Next.js internal static assets and chunks
  if (pathname.startsWith("/_next/")) {
    return NextResponse.next();
  }

  // Block inactive APIs and dormant product/feeding media assets during Coming Soon
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/images/") ||
    pathname.startsWith("/Animation/") ||
    pathname.startsWith("/animation/")
  ) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "X-Robots-Tag": "noindex, nofollow, noarchive",
      },
    });
  }

  if (ALLOWED_EXACT_PATHS.has(pathname)) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return res;
  }

  // Redirect all other routes (including old product/story/guide pages) to Coming Soon
  const redirectRes = NextResponse.redirect(new URL("/", request.url), 307);
  redirectRes.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return redirectRes;
}

export const config = {
  matcher: ["/:path*"],
};
