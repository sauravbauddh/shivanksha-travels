import { NextResponse, type NextRequest } from 'next/server';

// English is served at the root (/packages), Hindi under /hi (/hi/packages).
// Internally both map to app/[lang]/..., so the root is rewritten to /en/...
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // One public URL per page: /en/... is never linked (it was the English address
  // until Dec 2026), so send it to the root.
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }

  if (pathname === '/hi' || pathname.startsWith('/hi/')) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === '/' ? '' : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes, the Sanity studio and any file with an extension.
  matcher: ['/((?!_next|api|studio|.*\\..*).*)'],
};
