const PASTAS = {
  'mei.vendaazul.com.br': 'mei',
  'beleza.vendaazul.com.br': 'beleza',
  'ded.vendaazul.com.br': 'ded',
  'pdi.vendaazul.com.br': 'pdi',
  'ingles.vendaazul.com.br': 'ingles',
  'concurseiro.vendaazul.com.br': 'concurseiro',
  'financas.vendaazul.com.br': 'financas',
  'gratis.vendaazul.com.br': 'gratis',
  'checklist.vendaazul.com.br': 'gratis'
};

export default function middleware(request) {
  const url = new URL(request.url);
  const pasta = PASTAS[url.hostname];
  if (!pasta) return;
  if (url.pathname === '/') {
    url.pathname = '/' + pasta + '/index.html';
  } else if (url.pathname.startsWith('/assets/')) {
    url.pathname = '/' + pasta + url.pathname;
  } else {
    return;
  }
  return new Response(null, {
    headers: { 'x-middleware-rewrite': url.toString() }
  });
}

export const config = {
  matcher: ['/', '/assets/:path*']
};
