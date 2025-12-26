import { NextResponse } from "next/server";

export default function middleware(req) {
  const url = req.nextUrl;
  const sid = req.cookies.get("sid")?.value;

  const isLoggedIn = sid && sid !== "Guest";

  // protect these
  const protectedPaths = ["/docs", "/qna", "/dashboard"];
  const isProtected = protectedPaths.some((p) => url.pathname.startsWith(p));

  if (isProtected && !isLoggedIn) {
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // keep logged-in users away from /login
  if (url.pathname.startsWith("/login") && isLoggedIn) {
    url.pathname = "/docs";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/docs/:path*", "/qna/:path*", "/dashboard/:path*", "/login"],
};

