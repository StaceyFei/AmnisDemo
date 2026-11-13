import { gzipSync, gunzipSync } from 'node:zlib';

// Volcano streaming ASR v3: big-endian framing, gzip JSON and PCM s16le.
// https://www.volcengine.com/docs/6561/1354869
export function speechRequest(payload, { audio = false, final = false } = {}) {
  const data = gzipSync(audio ? payload : Buffer.from(JSON.stringify(payload)));
  const header = Buffer.from([0x11, (audio ? 0x20 : 0x10) | (final ? 2 : 0), audio ? 0x01 : 0x11, 0]);
  const size = Buffer.alloc(4);
  size.writeUInt32BE(data.length);
  return Buffer.concat([header, size, data]);
}

export function speechResponse(data) {
  if (data.length < 8 || data[0] >> 4 !== 1) throw new Error('Invalid ASR frame');
  const type = data[1] >> 4, flags = data[1] & 15;
  let offset = (data[0] & 15) * 4;
  if (offset < 4) throw new Error('Invalid ASR header');
  let code = 0;
  if (type === 15) {
    if (offset + 4 > data.length) throw new Error('Invalid ASR error');
    code = data.readUInt32BE(offset); offset += 4;
  } else if (type === 9) {
    if (flags & 1) offset += 4;
  } else return null;
  if (offset + 4 > data.length) throw new Error('Missing ASR payload');
  const size = data.readUInt32BE(offset); offset += 4;
  if (size > 1024 * 1024 || offset + size !== data.length) throw new Error('Invalid ASR payload');
  let payload = data.subarray(offset);
  if ((data[2] & 15) === 1) payload = gunzipSync(payload, { maxOutputLength: 1024 * 1024 });
  else if ((data[2] & 15) !== 0) throw new Error('Unsupported ASR compression');
  if (type === 15) return { error: code };
  const value = JSON.parse(payload.toString('utf8'));
  return { text: typeof value.result?.text === 'string' ? value.result.text.slice(0, 2000) : '', final: !!(flags & 2) };
}
