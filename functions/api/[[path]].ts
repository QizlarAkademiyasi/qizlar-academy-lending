const DEFAULT_UPSTREAM = 'https://test.obhavosi.uz';

const HOP_BY_HOP = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailers',
  'transfer-encoding',
  'upgrade',
  'host',
  'cf-connecting-ip',
  'cf-ipcountry',
  'cf-ray',
  'cf-visitor',
  'cf-ew-via',
  'cdn-loop',
]);

type PagesContext = {
  request: Request;
  env: { API_UPSTREAM?: string };
  next: () => Promise<Response>;
};

function copyHeaders(source: Headers, extraSkip?: Set<string>): Headers {
  const headers = new Headers();
  source.forEach((value, key) => {
    const name = key.toLowerCase();
    if (HOP_BY_HOP.has(name) || extraSkip?.has(name)) return;
    headers.append(key, value);
  });
  return headers;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const incoming = new URL(context.request.url);
  if (!incoming.pathname.startsWith('/api/')) {
    return context.next();
  }

  const upstream = (context.env.API_UPSTREAM || DEFAULT_UPSTREAM).replace(/\/+$/, '');
  const target = new URL(`${incoming.pathname}${incoming.search}`, `${upstream}/`);
  const headers = copyHeaders(context.request.headers);
  headers.set('Host', new URL(upstream).host);
  headers.set('X-Forwarded-Host', incoming.host);
  headers.set('X-Forwarded-Proto', incoming.protocol.replace(':', ''));

  const init: RequestInit = {
    method: context.request.method,
    headers,
    redirect: 'manual',
  };

  if (context.request.method !== 'GET' && context.request.method !== 'HEAD') {
    init.body = context.request.body;
    Object.assign(init, { duplex: 'half' });
  }

  try {
    const upstreamRes = await fetch(target, init);
    const resHeaders = copyHeaders(
      upstreamRes.headers,
      new Set([
        'access-control-allow-origin',
        'access-control-allow-credentials',
        'access-control-allow-headers',
        'access-control-allow-methods',
        'access-control-expose-headers',
        'access-control-max-age',
      ])
    );

    return new Response(upstreamRes.body, {
      status: upstreamRes.status,
      statusText: upstreamRes.statusText,
      headers: resHeaders,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Upstream fetch failed';
    return new Response(JSON.stringify({ error: 'bad_gateway', message }), {
      status: 502,
      headers: { 'content-type': 'application/json' },
    });
  }
}
