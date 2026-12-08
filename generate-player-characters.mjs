import { readFileSync, writeFileSync, renameSync, mkdtempSync, rmSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { loadEnv } from 'vite';
import { characterThemes, characterPrompt } from './src/config/player-characters.js';

// Generate model reference assets, not webpage image resources.
const projectEnv = loadEnv('development', process.cwd(), '');
const sourceEnv = loadEnv('development', resolve('../Voxie'), '');
const key = projectEnv.ARK_IMAGE_API_KEY || projectEnv.ARK_API_KEY || sourceEnv.ARK_API_KEY;
if (!key) throw new Error('Image generation key missing');
const selected = process.argv.slice(2).filter(arg => characterThemes.includes(arg));
const themes = selected.length ? selected : characterThemes;
const file = resolve('server/character-references.json');
const references = JSON.parse(readFileSync(file, 'utf8'));
const command = (name, args, input) => new Promise((resolve, reject) => {
  const child = execFile(name, args, { encoding: 'utf8', maxBuffer: 2000000 },
    (error, stdout) => error ? reject(new Error(`${name} failed (${error.code})`)) : resolve(stdout));
  if (input) child.stdin.end(input);
});
const tasks = themes.flatMap(theme => {
  references[theme] ||= {};
  return ['female', 'male'].filter(gender => !references[theme][gender]).map(gender => ({ theme, gender }));
});
async function worker() {
  while (tasks.length) {
    const { theme, gender } = tasks.shift();
    const prompt = characterPrompt(theme, gender);
    const response = await command('/usr/bin/curl', ['-sS', '--max-time', '180', '--config', '-',
      '-X', 'POST', 'https://ark.cn-beijing.volces.com/api/v3/images/generations', '-H', 'Content-Type: application/json',
      '--data-binary', JSON.stringify({ model: 'ep-20260708213403-gzt6b', prompt, size: '2048x2048',
        response_format: 'url', watermark: false })], `header = "Authorization: Bearer ${key}"\n`);
    const result = JSON.parse(response);
    if (!result.data?.[0]?.url) throw new Error(`Generation failed for ${theme}/${gender}: ${result.error?.code || 'no image'} ${result.error?.message || ''}`);
    const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'amnis-character-'));
    try {
      const path = resolve(temporaryDirectory, `${theme}-${gender}.jpg`);
      await command('/usr/bin/curl', ['-sS', '--fail', '--max-time', '40', result.data[0].url, '-o', path]);
      await command('/usr/bin/sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '76', '-Z', '1280', path, '--out', path]);
      const image = readFileSync(path);
      references[theme][gender] = { image: `data:image/jpeg;base64,${image.toString('base64')}`,
        prompt, model: 'ep-20260708213403-gzt6b' };
      const nextFile = `${file}.next`;
      writeFileSync(nextFile, JSON.stringify(references));
      renameSync(nextFile, file);
      console.log('Generated:', theme, gender, image.length, 'bytes');
    } finally {
      rmSync(temporaryDirectory, { recursive: true, force: true });
    }
  }
}
await Promise.all(Array.from({ length: Math.min(3, tasks.length) }, worker));
