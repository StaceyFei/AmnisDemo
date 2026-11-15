import './login.css';
import { apiURL } from './backend.js';
import brandMark from './assets/dreamcraft-mark.svg?raw';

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
    <div class="login-brand"><span class="login-brand-mark" aria-hidden="true">${brandMark}</span><div>Am<span>nis</span><small>实时多模态平台</small></div></div>
    <section class="login-content" aria-labelledby="login-title">
      <p class="login-eyebrow">YOUR NEXT CHAPTER</p>
      <h1 id="login-title">故事，从你开始。</h1><p class="login-intro">登录，走进属于你的世界。</p>
      <form class="login-form">
        <label for="login-username">用户名</label><input id="login-username" name="username" autocomplete="username" required maxlength="80" placeholder="输入用户名" autocapitalize="none" spellcheck="false"/>
        <label for="login-password">密码</label><div class="login-password"><input id="login-password" name="password" type="password" autocomplete="current-password" required maxlength="100" placeholder="输入密码"/><button type="button" class="login-toggle" aria-label="显示密码" aria-pressed="false">显示</button></div>
        <p class="login-error" role="alert" aria-live="polite"></p>
        <button type="submit" class="login-submit">进入实时多模态平台 <span aria-hidden="true">↗</span></button>
      </form>
    </section><p class="login-footnote">一句话，创建你的世界</p>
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
    try {
      const session = await authRequest({ action: 'login', username: form.elements.username.value.trim(), password: password.value });
      password.value = ''; onLogin(session);
    } catch (failure) {
      error.textContent = failure.message; button.disabled = false;
      button.innerHTML = '进入实时多模态平台 <span aria-hidden="true">↗</span>';
    }
  });
}
