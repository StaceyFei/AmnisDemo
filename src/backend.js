// This address is public. Service keys must never use the VITE_ prefix.
const configured = import.meta.env?.VITE_API_BASE_URL?.trim() || '';
const base = configured ? new URL(configured) : null;
if (base && (base.username || base.password || base.search || base.hash ||
  base.pathname !== '/' || !['https:', 'http:'].includes(base.protocol) ||
  (base.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(base.hostname)))) {
  throw new Error('VITE_API_BASE_URL 需要填写后端的 HTTPS 域名');
}
// HTTP requests share the frontend origin and its HttpOnly login cookie.
// Vercel forwards /api to Railway; the backend address is used for WebSockets.
export const apiURL = path => path;

export function worldVoiceSocketURL(ticket) {
  const url = new URL('/__world-voice', base || location.origin);
  url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
  url.searchParams.set('ticket', ticket);
  return url.href;
}

export function liveSocketURL(path, ticket, directURL, mode) {
  if (mode === 'direct' || (!base && !import.meta.env?.DEV)) return directURL;
  const url = new URL(path, base || location.origin);
  url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
  if (ticket) url.searchParams.set('ticket', ticket);
  return url.href;
}
