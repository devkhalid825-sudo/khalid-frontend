import { BACKEND_ORIGIN } from '@/utils/api';

const PASS_HEADERS = [
  'content-type',
  'content-length',
  'content-range',
  'accept-ranges',
  'cache-control',
  'etag',
  'last-modified',
];

async function proxyMedia(request, context, method) {
  const params = await context.params;
  const segments = Array.isArray(params?.path) ? params.path : [];
  if (segments.length === 0) {
    return new Response('Not found', {
      status: 404,
      headers: { 'X-Robots-Tag': 'noindex, follow' },
    });
  }

  const encodedPath = segments.map((s) => encodeURIComponent(s)).join('/');
  const upstreamUrl = `${BACKEND_ORIGIN}/media/${encodedPath}`;
  const reqHeaders = {};
  const range = request.headers.get('range');
  if (range) reqHeaders.range = range;
  const ifNoneMatch = request.headers.get('if-none-match');
  if (ifNoneMatch) reqHeaders['if-none-match'] = ifNoneMatch;

  try {
    const upstream = await fetch(upstreamUrl, {
      method,
      headers: reqHeaders,
      cache: 'no-store',
    });

    const headers = new Headers();
    for (const key of PASS_HEADERS) {
      const val = upstream.headers.get(key);
      if (val) headers.set(key, val);
    }
    headers.set('X-Robots-Tag', 'noindex, follow');

    return new Response(method === 'HEAD' ? null : upstream.body, {
      status: upstream.status,
      headers,
    });
  } catch {
    return new Response('Bad gateway', {
      status: 502,
      headers: { 'X-Robots-Tag': 'noindex, follow' },
    });
  }
}

export async function GET(request, context) {
  return proxyMedia(request, context, 'GET');
}

export async function HEAD(request, context) {
  return proxyMedia(request, context, 'HEAD');
}
