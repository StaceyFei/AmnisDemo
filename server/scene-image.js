// Read generated scenery through this origin so canvas export can embed its pixels.
export default async function sceneImage(req, res) {
  if (req.method !== 'GET') { res.statusCode = 405; res.end(); return; }
  const query = new URL(req.url, 'http://localhost').searchParams;
  const prompt = query.get('prompt');
  const size = query.get('image_size');
  const sizes = ['square_hd', 'square', 'portrait_4_3', 'portrait_16_9', 'landscape_4_3', 'landscape_16_9'];
  if (!prompt || prompt.length > 12000 || !sizes.includes(size)) {
    res.statusCode = 400; res.end('Invalid image parameters'); return;
  }
  const upstream = new URL('https://copilot-cn.bytedance.net/api/ide/v1/text_to_image');
  upstream.searchParams.set('prompt', prompt);
  upstream.searchParams.set('image_size', size);
  try {
    const response = await fetch(upstream, { signal: AbortSignal.timeout(20000) });
    const type = response.headers.get('content-type') || '';
    if (!response.ok || !type.startsWith('image/')) throw new Error('Image unavailable');
    const bytes = Buffer.from(await response.arrayBuffer());
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(bytes);
  } catch {
    res.statusCode = 502;
    res.end('Scene image unavailable');
  }
}
