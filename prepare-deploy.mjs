import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const target = resolve('.deploy-ready');
if (existsSync(target)) throw new Error('.deploy-ready already exists. Keep or rename the previous package first.');
mkdirSync(target);
const archive = execFileSync('git', ['archive', 'HEAD'], { maxBuffer: 100 * 1024 * 1024 });
execFileSync('tar', ['-x', '-C', target], { input: archive });
const files = ['package.json', '.env.example', '.gitignore', '.vercelignore', '.dockerignore',
  'Dockerfile', 'railway.json', 'vercel.json', 'vite.production.config.js', 'DEPLOYMENT.md',
  'src/backend.js', 'src/npc-conversation.js', 'src/studio-media.js', 'src/scene-photo.js',
  'src/avatar-protocol.js', 'src/editing-protocol.js', 'server/security.js', 'server/live-relay.js',
  'server/index.js', 'src/config/npcs.js', 'src/config/index.js', 'src/config/npc-dialogue.js',
  'src/config/vidu-avatars.json', 'src/npc-avatar.js', 'conversation-check.mjs'];
for (const file of files) copyFileSync(file, resolve(target, file));

// Retain the local private login work. Only the published baseline plus the
// production connection changes are copied into the release directory.
for (const file of ['server/conversation.js', 'server/editing.js']) {
  const source = readFileSync(file, 'utf8').split('\n').filter(line =>
    !line.includes("from './auth.js'") && !line.includes('!authenticated(req)')).join('\n');
  if (/authenticated|\.\/auth\.js/.test(source)) throw new Error(`Unexpected login dependency in ${file}`);
  writeFileSync(resolve(target, file), source);
}
const published = execFileSync('git', ['show', 'HEAD:src/main.js'], { encoding: 'utf8' });
let main = readFileSync('src/main.js', 'utf8')
  .replace(/^import \{ authRequest, showLogin \} from '\.\/login\.js';\r?\n/m, '')
  .replace(/^let loggedIn = false;\r?\n/m, '')
  .replace(/^  if \(!loggedIn\) return;\r?\n/gm, '')
  .replace(/  if \(target\.dataset\.action === 'logout'\) \{[\s\S]*?\n    return;\n  \}\n/, '')
  .replace(/function personalMenu\(\) \{[\s\S]*?\n\}/, published.match(/function personalMenu\(\) \{[\s\S]*?\n\}/)[0])
  .replace(/function finishLogin\(\)[\s\S]*$/, 'render();\n');
if (/authRequest|showLogin|loggedIn|finishLogin|login\.js|退出登录/.test(main)) throw new Error('Unexpected private login code in release');
writeFileSync(resolve(target, 'src/main.js'), main);
let readme = execFileSync('git', ['show', 'HEAD:README.md'], { encoding: 'utf8' });
const localReadme = readFileSync('README.md', 'utf8').split('\n');
for (const start of ['面对面模型已加入', '本地开发时，Vidu', '将 `.env.example`']) {
  const current = localReadme.find(line => line.startsWith(start));
  if (!current) throw new Error(`Missing production documentation: ${start}`);
  readme = readme.split('\n').map(line => line.startsWith(start) ? current : line).join('\n');
}
readme = readme.replace('本地 `/api/editing` 和 Vercel `api/editing.js`', '本地与生产 `/api/editing`')
  .replace('部署后直连官方 Editing WebSocket', 'Vercel 后端使用短期会话凭据直连官方 Editing WebSocket');
for (const prefix of ['数字人形象', '「博物奇夜」']) {
  const current = localReadme.find(line => line.startsWith(prefix));
  if (!current) throw new Error(`Missing NPC binding documentation: ${prefix}`);
  readme = readme.split('\n').map(line => line.startsWith(prefix) ? current : line).join('\n');
}
writeFileSync(resolve(target, 'README.md'), readme);
// The preparation helper itself is useful for the local working copy only.
const pkg = JSON.parse(readFileSync(resolve(target, 'package.json')));
delete pkg.scripts['prepare:deploy'];
delete pkg.scripts['prepare:api'];
writeFileSync(resolve(target, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');
console.log('Release prepared in .deploy-ready: no local login files or environment credentials copied.');
