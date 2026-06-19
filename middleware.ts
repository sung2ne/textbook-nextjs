import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decode } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const cookieName =
    process.env.NODE_ENV === "production"
      ? "__Secure-authjs.session-token"
      : "authjs.session-token";

  const token = await decode({
    token: request.cookies.get(cookieName)?.value,
    secret: process.env.AUTH_SECRET!,
    salt: cookieName,
  });

  // 관리자 전용 경로
  if (pathname.startsWith("/admin")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if ((token as { role?: string }).role !== "admin") {
      return NextResponse.redirect(new URL("/403", request.url));
    }
  }

  // 일반 인증 필요 경로
  if (pathname.startsWith("/dashboard") && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico).*)"],
};
