// Supports an official browser ESM bundle while the npm distribution is unavailable.
export async function loadSeeWorld() {
  const source = import.meta.env?.VITE_SEED_WORLD_SDK_URL?.trim();
  if (!source) throw new Error('实时世界客户端尚未配置，请安装官方 Seed World SDK');
  const url = new URL(source, location.origin);
  if (url.username || url.password || url.hash || !['https:', 'http:'].includes(url.protocol) ||
    (url.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))) {
    throw new Error('Seed World SDK 地址需要使用 HTTPS');
  }
  const module = await import(/* @vite-ignore */ url.href);
  if (!module.SeeWorld) throw new Error('Seed World SDK 未导出 SeeWorld');
  return module.SeeWorld;
}
