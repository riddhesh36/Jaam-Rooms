import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Skip middleware for API routes and static files
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/animations") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const session = await getKindeServerSession();

  // Public routes that don't require authentication
  const publicRoutes = ["/", "/explore", "/login"];
  const isPublicRoute = publicRoutes.some((route) => pathname === route || pathname.startsWith(route + "/"));

  // Protected routes
  const isProtectedRoute = 
    pathname.startsWith("/dashboard") || 
    pathname.startsWith("/rooms") ||
    pathname.startsWith("/onboarding");

  // Check if user is authenticated
  let isAuthenticated = false;
  if (session) {
    try {
      const user = await session.getUser();
      isAuthenticated = !!user;
    } catch {
      isAuthenticated = false;
    }
  }

  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users away from login page to onboarding
  if (pathname === "/login" && isAuthenticated) {
    return NextResponse.redirect(new URL("/onboarding", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|animations).*)",
  ],
};
