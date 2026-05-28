import { type NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured, updateSession } from "@/lib/supabase/middleware";

const publicRoutes = ["/login", "/auth/callback", "/auth/demo", "/instalar", "/suporte", "/legal"];

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route));
  const isAsset =
    pathname.startsWith("/_next") ||
    pathname.startsWith("/brand") ||
    pathname.startsWith("/icons") ||
    pathname === "/favicon.ico" ||
    pathname === "/favicon.jpeg" ||
    pathname === "/apple-touch-icon.jpeg" ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/sw.js" ||
    pathname.match(/\.(svg|png|jpg|jpeg|gif|webp|ico|css|js)$/);

  if (isPublicRoute || isAsset) {
    return updateSession(request);
  }

  const response = await updateSession(request);
  const hasSupabaseSession = request.cookies.getAll().some((cookie) => cookie.name.startsWith("sb-"));
  const hasDemoSession = request.cookies.get("jr-demo-session")?.value === "1";

  if (!hasSupabaseSession && !hasDemoSession && isSupabaseConfigured()) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
