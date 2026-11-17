import './login.css';
import { apiURL } from './backend.js';
import brandMark from './assets/dreamcraft-mark.svg?raw';

const thresholdImage = new URL('./assets/amnis-world-threshold.webp', import.meta.url).href;
const submitLabel = '<span class="login-submit-label">开启我的世界</span><svg class="login-submit-arrow" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 12h22m-6-6 6 6-6 6"/></svg>';

export async function authRequest(body) {
  const response = await fetch(apiURL('/api/auth'), body ? {
    credentials: 'same-origin',
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  } : { credentials: 'same-origin' });
  let result;
  try { result = await response.json(); }
  catch { throw new Error('登录服务暂时无法连接，请稍后再试'); }
  if (!response.ok) throw new Error(result.error || '暂时无法登录，请稍后重试');
  return result;
}
export function showLogin(app, onLogin) {
  app.innerHTML = `<main class="login-page">
    <div class="login-art" aria-hidden="true">
      <img src="${thresholdImage}" alt="" width="1920" height="1080" fetchpriority="high" decoding="async"/>
    </div>
    <svg class="login-starlight" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <path d="M-90 641C81 575 154 408 105 231S203-25 424-45M1177 970C1470 751 1455 490 1507 367" stroke="currentColor" stroke-width=".6" opacity=".25"/>
      <g fill="currentColor"><circle cx="98" cy="312" r="1.5"/><circle cx="82" cy="605" r="1"/><circle cx="1340" cy="220" r="1.5"/><circle cx="1274" cy="735" r="1"/><path d="m160 168 2 7 7 2-7 2-2 7-2-7-7-2 7-2Zm1131 565 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></g>
    </svg>
    <header class="login-header">
      <div class="login-brand"><span class="login-brand-mark" aria-hidden="true">${brandMark}</span><div>Am<span>nis</span><small>实时多模态平台</small></div></div>
      <span class="login-header-note">A WORLD BEYOND THE ORDINARY</span>
    </header>
    <div class="login-main">
      <section class="login-story" aria-labelledby="login-promise">
        <p class="login-eyebrow">IMAGINATION HAS A PLACE</p>
        <h1 id="login-promise" class="login-promise">让想象，<br>有处可往。</h1>
        <p class="login-story-note">一句话，创建你的世界。</p>
        <span class="login-story-line" aria-hidden="true"></span>
      </section>
      <section class="login-content" aria-labelledby="login-title">
        <p class="login-eyebrow"><span aria-hidden="true">✧</span> YOUR NEXT CHAPTER</p>
        <h2 id="login-title">故事，从你开始。</h2>
        <p class="login-intro">登录，推开通往另一个世界的门。</p>
        <form class="login-form">
          <label for="login-username">用户名</label><input id="login-username" name="username" autocomplete="username" required maxlength="80" placeholder="输入用户名" autocapitalize="none" spellcheck="false"/>
          <label for="login-password">密码</label><div class="login-password"><input id="login-password" name="password" type="password" autocomplete="current-password" required maxlength="100" placeholder="输入密码"/><button type="button" class="login-toggle" aria-label="显示密码" aria-pressed="false">显示</button></div>
          <p class="login-error" role="alert" aria-live="polite"></p>
          <button type="submit" class="login-submit">${submitLabel}</button>
        </form>
        <p class="login-welcome-note"><span aria-hidden="true"></span>你的下一段旅程，正在等待。</p>
      </section>
    </div>
    <footer class="login-powered"><span>POWERED BY AMNIS</span><small>世界模型、语音模型等多模态模型的实时传输与调度由 Amnis 实时多模态平台支持</small></footer>
  </main>`;
  const form = app.querySelector('form'), button = app.querySelector('.login-submit'), error = app.querySelector('.login-error');
  const password = app.querySelector('#login-password'), toggle = app.querySelector('.login-toggle');
  toggle.addEventListener('click', () => {
    const visible = password.type === 'password';
    password.type = visible ? 'text' : 'password'; toggle.textContent = visible ? '隐藏' : '显示';
    toggle.setAttribute('aria-label', visible ? '隐藏密码' : '显示密码'); toggle.setAttribute('aria-pressed', String(visible));
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true; button.textContent = '正在登录…'; error.textContent = '';
    form.setAttribute('aria-busy', 'true');
    try {
      const session = await authRequest({ action: 'login', username: form.elements.username.value.trim(), password: password.value });
      password.value = ''; onLogin(session);
    } catch (failure) {
      error.textContent = failure.message; button.disabled = false;
      button.innerHTML = submitLabel;
    } finally {
      form.removeAttribute('aria-busy');
    }
  });
}
