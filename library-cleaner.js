(() => {
  'use strict';

  const PANEL_ID = 'chatgpt-library-cleaner';

  // ===== 待機時間（秒）：任意の数字に変更 =====
  const WAIT_SECONDS = 10;
  // ==========================================

  const CYCLE_LIMIT = 15000;
  const NEXT_DELAY = WAIT_SECONDS * 1000;

  let running = false;
  let nextTimer = null;
  let cancelWait = null;
  let completed = 0;

  const isLibrary = () => location.origin === 'https://chatgpt.com' && (location.pathname === '/library' || location.pathname === '/space/files');
  const panel = () => document.getElementById(PANEL_ID);
  const main = () => document.querySelector('main');
  const text = el => (el?.innerText || el?.textContent || el?.getAttribute?.('aria-label') || '').replace(/\s+/g, ' ').trim();

  function visible(el) {
    if (!el?.isConnected) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  }

  function setStatus(value) {
    const el = panel()?.querySelector('[data-status]');
    if (el) el.textContent = value;
  }

  function syncButtons() {
    const root = panel();
    if (!root) return;
    root.querySelector('[data-start]').disabled = running;
    root.querySelector('[data-stop]').disabled = !running;
  }

  function stop(status = 'Stopped') {
    running = false;
    if (nextTimer !== null) clearTimeout(nextTimer);
    nextTimer = null;
    if (cancelWait) cancelWait();
    cancelWait = null;
    setStatus(status);
    syncButtons();
  }

  const fail = () => stop('Stopped');

  function checkboxes(scope) {
    const root = panel();
    return [...scope.querySelectorAll('input[type="checkbox"], [role="checkbox"]')]
      .filter(el => visible(el) && !root?.contains(el));
  }

  function nameHeader(scope) {
    return [...scope.querySelectorAll('th, [role="columnheader"], div, span')]
      .find(el => visible(el) && /^(名前|Name)$/i.test(text(el))) || null;
  }

  function selectAllCheckbox(scope, header) {
    const h = header.getBoundingClientRect();
    const hy = h.top + h.height / 2;

    return checkboxes(scope)
      .map(el => {
        const r = el.getBoundingClientRect();
        return { el, r, d: Math.abs((r.top + r.height / 2) - hy) };
      })
      .filter(x => x.d < 35 && x.r.left < h.left)
      .sort((a, b) => a.d - b.d)[0]?.el || null;
  }

  function rowCheckboxes(scope, selectAll) {
    const s = selectAll.getBoundingClientRect();
    const sx = s.left + s.width / 2;

    return checkboxes(scope).filter(el => {
      if (el === selectAll) return false;
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2;
      return r.top > s.bottom && Math.abs(x - sx) < 40;
    });
  }

  function actionDeleteButton(scope) {
    return [...scope.querySelectorAll('button, [role="button"]')]
      .filter(el => visible(el) && !el.closest('[role="dialog"], [aria-modal="true"]'))
      .find(el => /^(削除|Delete)$/i.test(text(el))) || null;
  }

  function deleteDialog() {
    return [...document.querySelectorAll('[role="dialog"], [aria-modal="true"]')].find(visible) || null;
  }

  function confirmDeleteButton() {
    const dialog = deleteDialog();
    if (!dialog) return null;
    return [...dialog.querySelectorAll('button, [role="button"]')]
      .filter(visible)
      .find(el => /^(削除|Delete)$/i.test(text(el))) || null;
  }

  function waitFor(find, scope, deadline) {
    return new Promise(resolve => {
      const ms = deadline - Date.now();
      if (!running || ms <= 0) return resolve(null);

      const first = find();
      if (first) return resolve(first);

      let done = false;
      const observer = new MutationObserver(check);
      const timeout = setTimeout(() => finish(null), ms);

      function finish(value) {
        if (done) return;
        done = true;
        observer.disconnect();
        clearTimeout(timeout);
        if (cancelWait === cancel) cancelWait = null;
        resolve(value);
      }

      function cancel() {
        finish(null);
      }

      function check() {
        if (!running) return finish(null);
        const value = find();
        if (value) finish(value);
      }

      cancelWait = cancel;
      observer.observe(scope, { childList: true, subtree: true });
    });
  }

  async function runCycle() {
    if (!running || !isLibrary()) return fail();

    const scope = main();
    if (!scope) return fail();

    const deadline = Date.now() + CYCLE_LIMIT;
    setStatus('Checking…');

    const header = await waitFor(() => nameHeader(scope), scope, deadline);
    if (!header) return fail();

    const selectAll = await waitFor(() => selectAllCheckbox(scope, header), scope, deadline);
    if (!selectAll) return fail();

    if (rowCheckboxes(scope, selectAll).length === 0) return stop('No items');

    setStatus('Selecting…');
    selectAll.click();

    const deleteButton = await waitFor(() => actionDeleteButton(scope), scope, deadline);
    if (!deleteButton) return fail();

    setStatus('Deleting…');
    deleteButton.click();

    const confirm = await waitFor(confirmDeleteButton, document.body, deadline);
    if (!confirm) return fail();
    confirm.click();

    const finished = await waitFor(
      () => !deleteDialog() && !actionDeleteButton(scope) ? true : null,
      document.body,
      deadline
    );
    if (!finished || !running) return fail();

    completed += 1;
    setStatus(`${completed} completed / waiting ${WAIT_SECONDS}s`);
    nextTimer = setTimeout(() => {
      nextTimer = null;
      runCycle().catch(fail);
    }, NEXT_DELAY);
  }

  function start() {
    if (running || !isLibrary()) return;
    running = true;
    completed = 0;
    syncButtons();
    setStatus('Started');
    runCycle().catch(fail);
  }

  function mount() {
    if (!isLibrary() || panel()) return;

    const style = document.createElement('style');
    style.textContent = `
      #${PANEL_ID}{position:fixed;top:76px;right:18px;z-index:2147483647;width:180px;padding:12px;border:1px solid #aaa5;border-radius:10px;background:#fff;color:#111;box-shadow:0 6px 20px #0002;font:13px system-ui}
      #${PANEL_ID} strong{display:block;margin-bottom:8px}
      #${PANEL_ID} .buttons{display:flex;gap:8px}
      #${PANEL_ID} button{flex:1;padding:7px;border:1px solid #9996;border-radius:7px;cursor:pointer}
      #${PANEL_ID} [data-start]{background:#111;color:#fff}
      #${PANEL_ID} button:disabled{opacity:.45;cursor:default}
      #${PANEL_ID} [data-status]{margin-top:8px;font-size:12px;opacity:.7}
    `;
    document.documentElement.appendChild(style);

    const root = document.createElement('div');
    root.id = PANEL_ID;
    root.innerHTML = `
      <strong>Library Cleaner</strong>
      <div class="buttons">
        <button type="button" data-start>Start</button>
        <button type="button" data-stop disabled>Stop</button>
      </div>
      <div data-status>Stopped</div>
    `;
    root.querySelector('[data-start]').addEventListener('click', start);
    root.querySelector('[data-stop]').addEventListener('click', () => stop('Stopped'));
    document.body.appendChild(root);
  }

  mount();
})();
