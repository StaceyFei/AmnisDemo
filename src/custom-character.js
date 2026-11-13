import { imageURL } from './config/index.js';
import { apiURL } from './backend.js';

// Only self descriptions affect the camera; characters in the scenery do not.
export function playerDescription(setting, appearance = '') {
  if (appearance.trim()) return appearance.trim();
  const sentences = setting.split(/(?<=[。！？!?\n])/);
  return sentences.filter(text => /(?:我(?:自己|的形象|的角色|在[^，,。；;!?！？\n]{0,20})?(?:是|穿|戴|有|化身|扮演|变成|身着)|玩家(?:是|穿|戴|形象|角色|扮演)|主角(?:是|穿|戴|形象)|\b(?:I am|I'm|I wear|my (?:character|avatar|appearance)|player (?:character|avatar))\b)/i.test(text)).join(' ').trim();
}

export function recommendedCamera(setting, appearance = '') {
  if (/第一(?:人称|视角)|\bfirst.person\b/i.test(setting)) return 'first';
  if (/第三(?:人称|视角)|\bthird.person\b/i.test(setting)) return 'follow';
  return playerDescription(setting, appearance) ? 'follow' : 'first';
}

export function customCharacterDraft(setting, appearance = '') {
  const supplied = playerDescription(setting, appearance);
  const description = supplied || suggestedAppearance(setting);
  const gender = /女生|女性|女孩|女人|女子|少女|\b(?:woman|female|girl)\b/i.test(description) ? 'female'
    : /男生|男性|男孩|男人|男子|\b(?:man|male|boy)\b/i.test(description) ? 'male' : 'neutral';
  return { name: '梦中的我', description, supplied: !!supplied, gender };
}

export function suggestedAppearance(setting) {
  if (/星|太空|星际|宇宙|飞船|space|sci.?fi/i.test(setting)) return '一位成年星际旅人，短发，银白航行服与青蓝细节，轻便探索装备';
  if (/海底|海洋|潜水|ocean|underwater/i.test(setting)) return '一位成年海洋探索者，短发，深蓝潜水服与浅青细节，轻便潜水装备';
  if (/仙|古风|剑|云海|xianxia/i.test(setting)) return '一位成年云海旅人，黑色长发束起，月白与青绿的轻盈长袍';
  if (/侦探|伦敦|福尔摩斯|detective|london/i.test(setting)) return '一位成年城市探员，栗色短发，雾绿长外套与米白衬衫';
  if (/雪|山|冰|snow|mountain/i.test(setting)) return '一位成年山野探索者，短发，青灰户外夹克与轻便背包';
  return '一位成年梦境旅人，栗色短发，米白衬衫与苔绿轻便外套，舒适的探索装束';
}

function sheetPrompt(setting, description) {
  return `Character turnaround reference sheet of ONE identical adult player character in two views, left half front view, right half strictly rear view, same person, same hair and identical clothes in both views. Player appearance: ${description}. Adapt clothing materials and artistic style to this world: ${setting}. Full body head to shoes entirely visible in both halves, both figures same height, standing straight with arms relaxed beside torso, centered individually in each half with wide empty margins. Refined realistic game character concept art, accurate anatomy, clean detailed fabric, soft even studio lighting. Pure solid white seamless background, no shadows on background, no scenery, no props held in hands, no captions, no text, no border, no watermark.`;
}

// Flood fill from the edge removes the studio backdrop without erasing light clothes.
function isolateRear(canvas) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const { width, height } = canvas, pixels = ctx.getImageData(0, 0, width, height);
  const data = pixels.data, visited = new Uint8Array(width * height), queue = new Int32Array(width * height);
  let start = 0, end = 0;
  const corners = [0, width - 1, (height - 1) * width, width * height - 1];
  const background = [0, 1, 2].map(channel => corners.reduce((sum, index) => sum + data[index * 4 + channel], 0) / 4);
  const add = index => {
    if (visited[index]) return;
    visited[index] = 1;
    const offset = index * 4;
    if (Math.max(...background.map((value, channel) => Math.abs(data[offset + channel] - value))) > 18) return;
    queue[end++] = index;
  };
  for (let x = 0; x < width; x++) { add(x); add((height - 1) * width + x); }
  for (let y = 0; y < height; y++) { add(y * width); add(y * width + width - 1); }
  while (start < end) {
    const index = queue[start++], x = index % width, y = Math.floor(index / width);
    data[index * 4 + 3] = 0;
    if (x) add(index - 1);
    if (x < width - 1) add(index + 1);
    if (y) add(index - width);
    if (y < height - 1) add(index + width);
  }
  let left = width, top = height, right = 0, bottom = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    if (!data[(y * width + x) * 4 + 3]) continue;
    left = Math.min(left, x); right = Math.max(right, x);
    top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  if (right - left < width * .15 || bottom - top < height * .4 || end < width * height * .15) {
    throw new Error('形象参考图未能清晰分离，请重新生成一次。');
  }
  ctx.putImageData(pixels, 0, 0);
  const result = document.createElement('canvas');
  result.width = right - left + 1; result.height = bottom - top + 1;
  result.getContext('2d').drawImage(canvas, left, top, result.width, result.height, 0, 0, result.width, result.height);
  return result.toDataURL('image/png');
}

export async function generateCustomCharacter({ setting, appearance, signal }) {
  const draft = customCharacterDraft(setting, appearance);
  const { description } = draft;
  const prompt = sheetPrompt(setting, description);
  // The existing same-origin image proxy supplies pixels for crop/export.
  const source = imageURL(prompt, 'landscape_4_3');
  const response = await fetch(apiURL(`/api/scene-image?${new URL(source).searchParams}`), { signal });
  if (!response.ok) throw new Error('形象暂时无法生成，请稍后重试。');
  const blob = await response.blob();
  const image = await createImageBitmap(blob);
  try {
    if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
    if (image.width < 640 || image.height < 480 || (image.width === 1832 && image.height === 1832)) {
      throw new Error('尚未收到有效的形象参考图，请重试。');
    }
    const half = Math.floor(image.width / 2);
    const front = document.createElement('canvas'), rear = document.createElement('canvas');
    front.width = rear.width = Math.round(half * Math.min(1, 960 / image.height));
    front.height = rear.height = Math.min(960, image.height);
    front.getContext('2d').drawImage(image, 0, 0, half, image.height, 0, 0, front.width, front.height);
    rear.getContext('2d').drawImage(image, half, 0, half, image.height, 0, 0, rear.width, rear.height);
    const referenceImage = front.toDataURL('image/jpeg', .86);
    const backImage = isolateRear(rear);
    if (referenceImage.length > 2000000 || backImage.length > 3000000) throw new Error('形象图片过大，请重新生成。');
    return { ...draft, referenceImage, backImage };
  } finally { image.close(); }
}
