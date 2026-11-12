import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { authenticated } from './auth.js';
import { checkPost } from './security.js';

const bridge = fileURLToPath(new URL('./seed-world.py', import.meta.url));
let probeCache;
let probePending;
const pendingStarts = new Set();
let activeStarts = 0;
const failure = (message, status = 503) => Object.assign(new Error(message), { status });

function binding(worldId, scene) {
  let bindings;
  try { bindings = JSON.parse(process.env.SEED_WORLD_BINDINGS_JSON || '{}'); }
  catch { throw failure('Seed World 世界绑定配置无效'); }
  const id = bindings?.[`${worldId}:${scene}`];
  if (id === undefined) return null;
  if (typeof id !== 'string' || !/^w_[a-zA-Z0-9_-]{1,120}$/.test(id)) throw failure('Seed World 世界绑定配置无效');
  return id;
}

export function callSeedWorld(request) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.env.SEED_WORLD_PYTHON || 'python3', [bridge], {
      stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true,
    });
    let output = '';
    let settled = false;
    const finish = (error, data) => {
      if (settled) return;
      settled = true; clearTimeout(timer);
      if (error) { child.kill('SIGKILL'); reject(error); } else resolve(data);
    };
    const timer = setTimeout(() => finish(failure('Seed World 创建会话超时，请稍后重试', 504)), 35000);
    child.on('error', () => finish(failure('Seed World Python 运行环境不可用')));
    child.stdin.on('error', () => {}); // A missing interpreter can close stdin before spawn emits error.
    child.stderr.resume(); // Never log provider headers, secrets or signed URLs.
    child.stdout.on('data', chunk => {
      output += chunk;
      if (Buffer.byteLength(output) > 256 * 1024) finish(failure('Seed World 返回的数据过大', 502));
    });
    child.on('close', code => {
      if (settled) return;
      let data;
      try { data = JSON.parse(output); } catch { return finish(failure('Seed World SDK 返回无效数据', 502)); }
      if (code !== 0 || !data || typeof data !== 'object') return finish(failure('Seed World SDK 执行失败', 502));
      if (data.error) return finish(failure(data.error, [409, 502, 503].includes(data.status) ? data.status : 502));
      finish(null, data);
    });
    child.stdin.end(JSON.stringify(request));
  });
}

async function sdkAvailable() {
  const python = process.env.SEED_WORLD_PYTHON || 'python3';
  if (probeCache?.python === python && probeCache.until > Date.now()) {
    if (probeCache.error) throw probeCache.error;
    return;
  }
  if (!probePending) {
    probePending = callSeedWorld({ action: 'probe' }).then(result => {
      if (result.available !== true) throw failure('Seed World SDK 尚未就绪');
      probeCache = { python, until: Date.now() + 30000 };
    }).catch(error => {
      probeCache = { python, until: Date.now() + 30000, error }; throw error;
    }).finally(() => { probePending = null; });
  }
  await probePending;
}

export default async function seedWorld(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  const reply = (status, data) => { res.statusCode = status; res.end(JSON.stringify(data)); };
  if (!authenticated(req)) return reply(401, { error: '请先登录' });
  if (!['GET', 'POST'].includes(req.method)) return reply(405, { error: '请求方式不支持' });
  try {
    let data;
    if (req.method === 'GET') {
      const query = new URL(req.url, 'http://localhost').searchParams;
      data = { worldId: query.get('worldId'), scene: Number(query.get('scene') ?? 0) };
    } else {
      checkPost(req);
      let body = req.body;
      if (!body) {
        let raw = '';
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 4096) return reply(413, { error: '请求过大' });
        }
        body = JSON.parse(raw);
      }
      data = typeof body === 'string' ? JSON.parse(body) : body;
      if (data?.action !== 'start') return reply(400, { error: '未知世界操作' });
    }
    if (!data || typeof data.worldId !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(data.worldId) ||
      !Number.isInteger(data.scene) || data.scene < 0 || data.scene > 99) return reply(400, { error: '世界或场景无效' });
    const worldId = binding(data.worldId, data.scene);
    if (!worldId) return reply(req.method === 'GET' ? 200 : 409, req.method === 'GET'
      ? { bound: false, available: false } : { error: '此场景尚未绑定 Seed World' });
    if (!process.env.ARK_API_KEY) throw failure('Seed World 服务尚未配置 ARK_API_KEY');
    await sdkAvailable();
    if (req.method === 'GET') return reply(200, { bound: true, available: true, maxDuration: 60 });
    // One authenticated account; serialize its starts and bound global provider work.
    const account = req.headers.cookie || '';
    if (pendingStarts.has(account) || activeStarts >= 4) return reply(429, { error: '正在创建世界会话，请稍后重试' });
    pendingStarts.add(account); activeStarts++;
    try {
      const result = await callSeedWorld({ action: 'start', world_id: worldId, max_duration: 60 });
      if (!result.connection || typeof result.connection !== 'object' || Array.isArray(result.connection)) {
        throw failure('Seed World SDK 未返回有效连接凭据', 502);
      }
      // Preserve the SDK ClientConnection exactly; no main credential is returned.
      return reply(200, result.connection);
    } finally { pendingStarts.delete(account); activeStarts--; }
  } catch (error) {
    const status = error.status || 400;
    return reply(status, { error: error.status ? error.message : '世界请求无效',
      ...(req.method === 'GET' && status === 503 ? { bound: true, available: false } : {}) });
  }
}
