import { NextResponse } from "next/server";
import type { NextAuthRequest } from "next-auth";
import { auth } from "@/lib/auth";

const SIGN_IN_PATH = "/auth/sign-in";

function isPublicRoute(pathname: string) {
  return (
    pathname === "/auth" ||
    pathname.startsWith("/auth/") ||
    pathname === "/api/auth" ||
    pathname.startsWith("/api/auth/")
  );
}

function unauthorizedJson() {
  return NextResponse.json(
    {
      error: {
        code: "unauthorized",
        message: "You need to sign in before trying again.",
      },
    },
    { status: 401 },
  );
}

function redirectToSignIn(request: NextAuthRequest) {
  const url = request.nextUrl.clone();
  url.pathname = SIGN_IN_PATH;
  url.search = "";
  url.searchParams.set(
    "callbackUrl",
    `${request.nextUrl.pathname}${request.nextUrl.search}`,
  );
  return NextResponse.redirect(url);
}

export default auth((request: NextAuthRequest) => {
  const { pathname } = request.nextUrl;

  if (isPublicRoute(pathname) || request.auth?.user) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return unauthorizedJson();
  }

  return redirectToSignIn(request);
});

export const config = {
  matcher: [
    "/api/:path*",
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|avif|ico|svg|css|js|map|woff2?|ttf|otf)$).*)",
  ],
};
