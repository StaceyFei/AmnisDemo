import { randomBytes } from 'node:crypto';

const references = new Map();
const lifetime = 120000;
const fail = message => Object.assign(new Error(message), { status: 503 });

export function npcReferenceURI(image) {
  if (!process.env.NPC_REFERENCE_BASE_URL) return image;
  let base;
  try { base = new URL(process.env.NPC_REFERENCE_BASE_URL); }
  catch { throw fail('数字人参考图地址配置无效'); }
  if (base.protocol !== 'https:' || base.username || base.password || base.pathname !== '/' || base.search || base.hash) {
    throw fail('数字人参考图地址需要 HTTPS 来源域名');
  }
  if (references.size >= 40) throw fail('数字人正在准备其他会话，请稍后重试');
  const token = randomBytes(24).toString('hex');
  references.set(token, { image: Buffer.from(image.split(',')[1], 'base64'), expiresAt: Date.now() + lifetime });
  setTimeout(() => references.delete(token), lifetime).unref();
  const url = new URL('/api/conversation', base);
  url.searchParams.set('reference', token);
  return url.href;
}

export function npcReferenceImage(token) {
  if (!/^[a-f0-9]{48}$/.test(token || '')) return null;
  const reference = references.get(token);
  if (!reference || reference.expiresAt <= Date.now()) return null;
  return reference.image;
}
