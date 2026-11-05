import { createHash, createHmac } from 'node:crypto';
const sha = value => createHash('sha256').update(value).digest('hex');
const mac = (key, value) => createHmac('sha256', key).update(value).digest();

// Volcengine OpenAPI V4, equivalent to the official SDK's RTC request signer.
export function signRtcRequest(action, body, credentials, date = new Date()) {
  const text = JSON.stringify(body);
  const time = date.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const hash = sha(text);
  const query = `Action=${encodeURIComponent(action)}&Version=2024-12-01`;
  const headers = { Host: 'rtc.volcengineapi.com', 'Content-Type': 'application/json', 'X-Date': time, 'X-Content-Sha256': hash };
  const names = 'host;x-content-sha256;x-date';
  const canonical = `POST\n/\n${query}\nhost:rtc.volcengineapi.com\nx-content-sha256:${hash}\nx-date:${time}\n\n${names}\n${hash}`;
  const scope = `${time.slice(0, 8)}/cn-north-1/rtc/request`;
  const toSign = `HMAC-SHA256\n${time}\n${scope}\n${sha(canonical)}`;
  const key = mac(mac(mac(mac(credentials.secretKey, time.slice(0, 8)), 'cn-north-1'), 'rtc'), 'request');
  headers.Authorization = `HMAC-SHA256 Credential=${credentials.accessKeyId}/${scope}, SignedHeaders=${names}, Signature=${mac(key, toSign).toString('hex')}`;
  return { headers, text, query };
}
