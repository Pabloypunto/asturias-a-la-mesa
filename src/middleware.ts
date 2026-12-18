import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Canonicaliza las rutas públicas con barra final.
 * Las URLs antiguas sin barra se redirigen con 301 y conservan la query string.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // No modificar métodos distintos de navegación ni la raíz.
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  if (
    pathname === "/" ||
    pathname.endsWith("/") ||
    pathname.startsWith("/.well-known/")
  ) {
    return NextResponse.next();
  }

  // No añadir barras a archivos estáticos (por ejemplo .svg, .png, .txt).
  if (/\.[^/]+$/.test(pathname)) {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.pathname = `${pathname}/`;

  return NextResponse.redirect(destination, 301);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|api/).*)"],
};
