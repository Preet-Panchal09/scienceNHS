import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { contentDeskResponseHeaders } from "@/lib/admin/http";

export function proxy(request: NextRequest) {
  const headers = contentDeskResponseHeaders(request.nextUrl.pathname);
  if (!headers) return NextResponse.next();
  const response = NextResponse.next();
  for (const [key, value] of Object.entries(headers)) {
    response.headers.set(key, value);
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|map|txt|xml|woff2?)$).*)",
  ],
};
