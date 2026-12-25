import { NextResponse, type NextRequest } from 'next/server';

// Hindi is served at the root (/packages), English under /en (/en/packages).
// Internally both map to app/[lang]/..., so the root is rewritten to /hi/...
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // One public URL per page: /hi/... is never linked, so send it to the root.
  if (pathname === '/hi' || pathname.startsWith('/hi/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/hi${pathname === '/' ? '' : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes, the Sanity studio and any file with an extension.
  matcher: ['/((?!_next|api|studio|.*\\..*).*)'],
};
