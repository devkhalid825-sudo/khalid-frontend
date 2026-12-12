import { NextResponse } from 'next/server';

/**
 * E-04: junk legacy URLs (old WordPress / spam-injected paths).
 *
 * These URLs never existed in this Next.js app. Instead of letting them fall
 * through to the heavy HTML 404 page (or a redirect that ends in a 404), answer
 * with a single, cheap `410 Gone` so crawlers drop them quickly.
 *
 *   /products/<digits>      (spam product pages)
 *   /ctg/*, /sf/*, /mbr/*, /ja/*   (spam directories)
 *   /wp-*.php, /xmlrpc.php, /wp-admin|content|includes|json/*  (WordPress probes)
 *
 * Keep the patterns in sync with GONE_PATH in server.js.
 */
const GONE_PATH =
  /^\/(?:ctg|sf|mbr|ja)(?:\/|$)|^\/products\/[0-9]+\/?$|^\/(?:wp-[^/]+\.php|xmlrpc\.php)\/?$|^\/wp-(?:admin|content|includes|json)(?:\/|$)/i;

export function proxy(request) {
  if (GONE_PATH.test(request.nextUrl.pathname)) {
    return new NextResponse('410 Gone', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=600',
      },
    });
  }
  return NextResponse.next();
}

// Only run on the junk paths: every other request skips this file entirely.
export const config = {
  matcher: [
    '/products/:id(\\d+)',
    '/ctg',
    '/ctg/:path*',
    '/sf',
    '/sf/:path*',
    '/mbr',
    '/mbr/:path*',
    '/ja',
    '/ja/:path*',
    '/wp-:file.php',
    '/xmlrpc.php',
    '/wp-admin',
    '/wp-admin/:path*',
    '/wp-content/:path*',
    '/wp-includes/:path*',
    '/wp-json/:path*',
  ],
};
