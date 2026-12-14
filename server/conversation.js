import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { signRtcRequest } from './volc-sign.js';
import JSONbig from 'json-bigint';
import { avatarPersona, conversationPrompt } from '../src/config/npc-dialogue.js';
import { museumNpcs, lostEraNpcs, spaceNpcs, shanheNpcs, npcConfig, fallbackNpcAvatar } from '../src/config/npcs.js';
import { ignoredBracketTypes, splitDialogueText } from '../src/dialogue-text.js';
import { authenticated } from './auth.js';
import { socketTicket } from './live-relay.js';
import { checkPost } from './security.js';
import { npcReferenceURI, npcReferenceImage } from './npc-reference.js';
import { createViduAvatar } from './vidu-fetch.js';
import { dramaTheme, dramaBranch } from '../src/config/interactive-drama.js';
import { dramaTools } from '../src/config/drama-tools.js';
import { asrHotwordContext } from '../src/config/asr-hotwords.js';
import registeredAvatars from '../src/config/vidu-avatars.json' with { type: 'json' };

const bigJSON = JSONbig({ storeAsString: true });
const required = ['VOLC_ACCESS_KEY_ID', 'VOLC_SECRET_KEY', 'RTC_APP_ID', 'RTC_APP_KEY', 'VOLC_SPEECH_APP_ID', 'VOLC_SPEECH_ACCESS_TOKEN', 'ARK_ENDPOINT_ID', 'VIDU_API_KEY'];
const fail = (message, status = 400) => Object.assign(new Error(message), { status });
const hmac = (data) => createHmac('sha256', process.env.RTC_APP_KEY).update(data).digest();
const u16 = n => { const b = Buffer.alloc(2); b.writeUInt16LE(n); return b; };
const u32 = n => { const b = Buffer.alloc(4); b.writeUInt32LE(n); return b; };
const bytes = b => Buffer.concat([u16(b.length), b]);
export function rtcToken(appId, appKey, room, user, expires) {
  const permissions = [0, 1, 2, 3, 4];
  const message = Buffer.concat([randomBytes(4), u32(Math.floor(Date.now() / 1000)), u32(expires),
    bytes(Buffer.from(room)), bytes(Buffer.from(user)), u16(permissions.length),
    ...permissions.flatMap(p => [u16(p), u32(expires)])]);
  return '001' + appId + Buffer.concat([bytes(message), bytes(createHmac('sha256', appKey).update(message).digest())]).toString('base64');
}
function ticket(session) {
  const data = Buffer.from(JSON.stringify(session)).toString('base64url');
  return data + '.' + hmac(data).toString('base64url');
}
function verify(value) {
  const [data, signature] = String(value || '').split('.');
  const expected = hmac(data || '');
  const actual = Buffer.from(signature || '', 'base64url');
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) throw fail('会话凭据无效', 401);
  const session = JSON.parse(Buffer.from(data, 'base64url'));
  // Stop remains possible for a short grace period after a timed-out call.
  if (session.exp < Date.now() - 120000) throw fail('会话已过期，请重新连接', 401);
  return session;
}
export async function voiceAPI(action, body) {
  const request = signRtcRequest(action, body, {
    accessKeyId: process.env.VOLC_ACCESS_KEY_ID, secretKey: process.env.VOLC_SECRET_KEY,
  });
  const response = await fetch(`https://rtc.volcengineapi.com?${request.query}`,
    { method: 'POST', headers: request.headers, body: request.text, signal: AbortSignal.timeout(20000) });
  const result = await response.json();
  if (!response.ok || result.ResponseMetadata?.Error) {
    const code = result.ResponseMetadata?.Error?.Code || response.status;
    throw fail(`语音服务连接失败（${code}）`, 502);
  }
  return result.Result;
}
function avatarFor(worldId, character, sceneReferenceDigest, registeredAvatar) {
  let map;
  try { map = JSON.parse(process.env.VIDU_AVATARS_JSON || '{}'); }
  catch { throw fail('数字人形象配置无效，请检查 VIDU_AVATARS_JSON', 503); }
  if (!map || typeof map !== 'object' || Array.isArray(map)) throw fail('VIDU_AVATARS_JSON 必须是按 NPC 绑定的 JSON 对象', 503);
  const legacyAvatar = !character?.preferSceneReference && !['museum', 'wild'].includes(worldId) ? map[worldId] : null;
  // Old installations copied the former built-in Yunxiu scene into the world
  // binding. Migrate only that known retired artwork when a current reference
  // is available; keep dedicated NPC bindings and other world assets intact.
  const retiredArtwork = sceneReferenceDigest && character?.previousPortraitSource
    && legacyAvatar?.avatar_id === character?.vidu?.avatar_id;
  const avatar = (character && map[`${worldId}:${character.characterId}`])
    // Fixed theme guides reuse a pre-registered asset in every new live.
    || registeredAvatar
    // Legacy world keys are unambiguous only in worlds with a single NPC.
    || (!retiredArtwork ? legacyAvatar : null)
    // A current-map reference supersedes historical built-in art, while
    // explicit per-NPC deployment bindings retain their priority.
    || (sceneReferenceDigest ? { sceneReferenceDigest, render_mode: 'scene' } : null)
    || character?.vidu
    || (process.env.VIDU_AVATAR_ID ? { avatar_id: process.env.VIDU_AVATAR_ID }
      : process.env.VIDU_IMAGE_URI ? { image_uri: process.env.VIDU_IMAGE_URI } : fallbackNpcAvatar);
  if (!avatar || (!avatar.avatar_id && !avatar.image_uri && !avatar.sceneReferenceDigest)) throw fail(`${character?.npc || '当前 NPC'}的数字人形象尚未配置，请绑定该 NPC 的 Vidu 素材`, 503);
  if (avatar.image_uri && !/^https:\/\//.test(avatar.image_uri)) throw fail('数字人参考图需要可公开访问的 HTTPS 地址', 503);
  if (avatar.chroma_key && avatar.chroma_key !== '#00ff00') throw fail('数字人透明处理目前需要纯绿幕参考图', 503);
  if (avatar.render_mode && avatar.render_mode !== 'scene') throw fail('数字人画面模式配置无效', 503);
  if (avatar.render_mode === 'scene' && avatar.chroma_key) throw fail('完整场景数字人不能同时启用绿幕处理', 503);
  return { ...(avatar.sceneReferenceDigest ? { sceneReferenceDigest: avatar.sceneReferenceDigest }
    : avatar.avatar_id ? { avatar_id: String(avatar.avatar_id) } : { image_uri: avatar.image_uri }),
    ...(avatar.chroma_key ? { chroma_key: avatar.chroma_key } : {}),
    ...(avatar.render_mode ? { render_mode: avatar.render_mode } : {}) };
}
const limitedText = (value, limit) => String(value || '').slice(0, limit);
export async function conversation(body) {
  const missing = required.filter(k => !process.env[k]);
  if (missing.length) throw fail(`对话服务尚未配置：${missing.join('、')}`, 503);
  if (body.action === 'prepare') {
    const worldId = limitedText(body.world?.id, 80);
    const theme = dramaTheme(body.world?.themeId);
    const interactiveDrama = !!theme;
    const branch = interactiveDrama ? dramaBranch(body.world?.branchId, theme.id) : null;
    const outpost = theme?.worldFirst && !body.world?.branchId && body.world?.scene === theme.introWorld.startScene;
    if (body.world?.themeId && (!theme || theme.worldId !== worldId || (!branch && !outpost))) throw fail('剧情主题与路线不匹配，请重新进入主题');
    if (theme?.worldFirst && !outpost) throw fail(`${theme.warden.displayName}留在${theme.introWorld.title}，请返回交谈`);
    const sceneCharacters = worldId === 'wild' ? lostEraNpcs : worldId === 'space' ? spaceNpcs
      : worldId === 'shanhe' ? shanheNpcs : null;
    if (sceneCharacters && body.world?.scene !== undefined &&
      (!Number.isInteger(body.world.scene) || body.world.scene < 0 || body.world.scene >= sceneCharacters.length)) {
      throw fail('当前地图不存在，请重新选择地点');
    }
    const character = outpost ? theme.warden : sceneCharacters
      ? body.world?.scene !== undefined ? sceneCharacters[body.world.scene]
        : sceneCharacters.find(npc => npc.characterId === body.world?.characterId)
      : worldId === 'museum' ? museumNpcs.find(npc => npc.characterId === body.world?.characterId)
      : npcConfig[worldId] || (interactiveDrama && theme.baseWorldId ? npcConfig[theme.baseWorldId] : null);
    if (worldId === 'museum' && !character) throw fail('博物馆角色不存在，请重新选择地点');
    if (sceneCharacters && !character) throw fail('当前地图角色不存在，请重新选择地点');
    if (character && body.world?.characterId && body.world.characterId !== character.characterId) throw fail('NPC 与当前世界不匹配，请重新进入场景');
    if (body.sceneReferenceDigest !== undefined && (typeof body.sceneReferenceDigest !== 'string'
      || !/^[a-f0-9]{64}$/.test(body.sceneReferenceDigest))) throw fail('角色参考画面凭据无效');
    // Resolve fixed assets only after validating the theme, scene and identity.
    // Custom worlds and other NPCs keep their current scene-reference behavior.
    const registered = outpost ? registeredAvatars[`${worldId}:${character.characterId}`] : null;
    const avatar = avatarFor(worldId, character, body.sceneReferenceDigest,
      registered?.status === 'success' ? { avatar_id: registered.avatarId, render_mode: registered.renderMode } : null);
    const id = randomBytes(12).toString('hex');
    const exp = Date.now() + 10 * 60 * 1000;
    const session = { room: `dc_${id}`, user: `player_${id}`, bot: `voice_${id}`, avatarUser: `avatar_${id}`,
      task: `task_${id}`, exp, avatar, worldId,
      ...(outpost ? { departureBranches: theme.branches.map(({ id, title, toolId }) => ({ id, title, toolId })),
        voice: { speaker: theme.voice.speaker, resource: theme.voice.resource } } : {}),
      npc: limitedText(character?.npc ?? body.world?.npc, 80), role: limitedText(theme?.role || character?.role || body.world?.role, 150),
      traits: limitedText(character?.traits, 400),
      context: outpost ? theme.warden.prompt : limitedText(body.world?.context, character ? 3000 : 4000)
        + (interactiveDrama ? `。${theme.context}。玩家选择的路线：${branch.title}。当前剧情任务：${branch.task}。${branch.objective}` : character ? `。${character.background}` : '')
        + (worldId === 'museum' ? '。文物苏醒是奇幻设定；介绍藏品与历史时区分史实和想象，不确定的细节应坦诚说明，不能编造考古结论。' : ''),
      greeting: limitedText(outpost ? theme.warden.greeting : branch?.greeting ?? character?.greeting ?? body.world?.greeting, 500) };
    return { ticket: ticket(session), appId: process.env.RTC_APP_ID, roomId: session.room, userId: session.user,
      botId: session.bot, avatarUserId: session.avatarUser, expiresAt: exp, audioSource: !outpost && process.env.AVATAR_AUDIO_SOURCE === 'voice' ? 'voice' : 'vidu',
      chromaKey: avatar.chroma_key,
      avatarRenderMode: avatar.render_mode,
      usesSceneReference: Boolean(avatar.sceneReferenceDigest),
      token: rtcToken(process.env.RTC_APP_ID, process.env.RTC_APP_KEY, session.room, session.user, Math.floor(exp / 1000)) };
  }
  const s = verify(body.ticket);
  const base = { AppId: process.env.RTC_APP_ID, RoomId: s.room, TaskId: s.task };
  if (body.action === 'stop') {
    await voiceAPI('StopVoiceChat', base);
    return { stopped: true };
  }
  if (s.exp < Date.now()) throw fail('会话已过期，请重新连接', 401);
  if (body.action === 'avatar') {
    let sceneReference;
    if (s.avatar.sceneReferenceDigest) {
      sceneReference = body.sceneReference;
      const match = typeof sceneReference === 'string' && sceneReference.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/]+=*)$/);
      const bytes = match && sceneReference.length <= 1500000 ? Buffer.from(match[1], 'base64') : null;
      if (!bytes || bytes[0] !== 255 || bytes[1] !== 216 || bytes[2] !== 255
        || createHash('sha256').update(sceneReference).digest('hex') !== s.avatar.sceneReferenceDigest) {
        throw fail('角色参考画面与当前会话不匹配，请重新连接');
      }
    }
    const response = await createViduAvatar({
      method: 'POST', headers: { Authorization: `Token ${process.env.VIDU_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'vidu-s2', resolution: '720p', persona: avatarPersona(s),
        ...(sceneReference ? { image_uri: npcReferenceURI(sceneReference) }
          : s.avatar.avatar_id ? { avatar_id: s.avatar.avatar_id } : { image_uri: s.avatar.image_uri }),
        customer_rtc: { provider: 'volcengine', app_id: process.env.RTC_APP_ID,
          channel_id: s.room, user_id: s.avatarUser,
          token: rtcToken(process.env.RTC_APP_ID, process.env.RTC_APP_KEY, s.room, s.avatarUser, Math.floor(s.exp / 1000)) },
        action: { enabled: true, library_id: process.env.VIDU_ACTION_LIBRARY_ID || '0' } }),
      signal: AbortSignal.timeout(60000),
    });
    const result = bigJSON.parse(await response.text());
    if (!response.ok || !result.live?.id || !result.client_secret) throw fail(`数字人创建失败（${result.code || response.status}）`, 502);
    const liveId = String(result.live.id), clientSecret = result.client_secret;
    return { liveId, clientSecret, socketTicket: socketTicket('avatar', liveId, clientSecret, s.exp),
      // NPC PCM is latency-sensitive. Avoid an extra overseas relay hop by
      // default; the browser receives only Vidu's temporary live credential.
      socketMode: process.env.NPC_SOCKET_MODE === 'relay' ? 'relay' : 'direct' };
  }
  if (body.action === 'start') {
    const speech = process.env.VOLC_SPEECH_APP_ID, speechToken = process.env.VOLC_SPEECH_ACCESS_TOKEN;
    await voiceAPI('StartVoiceChat', { ...base,
      // WelcomeMessage bypasses RTC's bracket filter, so clean it explicitly.
      AgentConfig: { UserId: s.bot, TargetUserId: [s.user], WelcomeMessage: s.departureBranches ? '' : splitDialogueText(s.greeting).spoken, EnableConversationStateCallback: true,
        // Match Voxie: automatic enrollment (no IdList), V2 processing and verification.
        VoicePrint: { Mode: 1, EnableSV: true, VoiceDuration: 2, Score: 35, ProcessMode: 2, SVMode: 2 } },
      Config: { ASRConfig: { Provider: 'volcano', ProviderParams: { Mode: 'bigmodel', AppId: speech,
        AccessToken: speechToken, ApiResourceId: 'volc.seedasr.sauc.duration', StreamMode: 2, enable_nonstream: true,
        context: asrHotwordContext(s.worldId) },
        VADConfig: { AIVAD: true, SilenceTime: 600 } },
      TTSConfig: { Provider: 'volcano_bidirection', IgnoreBracketText: ignoredBracketTypes, ProviderParams: {
        app: { appid: speech, token: speechToken }, audio: { voice_type: s.voice?.speaker || process.env.VOLC_TTS_VOICE || 'zh_female_sajiaoxuemei_uranus_bigtts', speech_rate: 0 },
        ResourceId: s.voice?.resource || process.env.VOLC_TTS_RESOURCE_ID || 'seed-tts-2.0' } },
      LLMConfig: { Mode: 'ArkV3', EndPointId: process.env.ARK_ENDPOINT_ID, HistoryLength: 20, ThinkingType: 'disabled',
        SystemMessages: [s.departureBranches ? s.context : conversationPrompt(s)],
        ...(s.departureBranches ? { Tools: dramaTools(s.departureBranches) } : {}) },
      SubtitleConfig: { SubtitleMode: 1, DisableRTSSubtitle: false }, InterruptMode: 0 } });
    return { started: true };
  }
  throw fail('未知对话操作');
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') {
    const token = new URL(req.url, 'http://localhost').searchParams.get('reference');
    if (!token) { res.statusCode = 405; return res.end(); }
    const image = npcReferenceImage(token);
    if (!image) { res.statusCode = 404; return res.end(); }
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.end(image);
  }
  if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
  try {
    checkPost(req);
    let body = req.body;
    if (!body) {
      let raw = '';
      for await (const chunk of req) { raw += chunk; if (raw.length > 1600000) throw fail('请求过大', 413); }
      body = JSON.parse(raw);
    }
    if (typeof body === 'string') body = JSON.parse(body);
    if (body.action !== 'stop' && !authenticated(req)) throw fail('请先登录后再开始对话', 401);
    const result = await conversation(body);
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(result));
  } catch (error) {
    res.statusCode = error.status || 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: error.status ? error.message : '对话服务暂时无法连接，请稍后重试' }));
  }
}
