/* Shared team notes for the presentation page on the Worker domain (talenthub.<account>.workers.dev).
   Loaded by docs/project-presentation-deck.html only where claude.ai comments are unavailable.
   - "Ghi chú" button: with text selected it notes that text; otherwise the next click picks any element.
   - Numbered pins mark open notes on the page; "Danh sách" opens the list for the whole team.
   Notes are stored by /api/notes (worker/talenthub-worker-with-notes-api.js). Values from other people are
   always set with textContent. Hidden in present mode. */
(function () {
  const API = '/api/notes', PAGE = 'trinh-bay', NAME_KEY = 'th-note-author';
  const main = document.getElementById('main');
  if (!main) return;
  let notes = [], showDone = false, draft = null;

  const css = `.nt-fab{position:fixed;right:20px;bottom:20px;z-index:45;display:flex;gap:8px}
  .nt-fab .btn{height:42px;border-radius:999px;box-shadow:0 10px 28px -8px rgba(0,0,0,.6)}
  .nt-fab .btn:not(.btn-primary){background:#121A26;color:#E2E8F0;border-color:rgba(255,255,255,.18)}
  .nt-tip{position:fixed;left:50%;bottom:76px;transform:translateX(-50%);z-index:45;padding:8px 14px;border-radius:10px;background:#0B1018;border:1px solid rgba(255,255,255,.15);color:#E2E8F0;font-size:13.5px}
  body.nt-pick main{cursor:crosshair}body.nt-pick main *:hover{outline:2px dashed #00DD64;outline-offset:2px}
  .nt-pin{position:absolute;z-index:44;width:24px;height:24px;margin:-10px 0 0 -14px;border-radius:50% 50% 50% 4px;border:2px solid #fff;background:#00B14F;color:#fff;font:700 11px/20px Arial,sans-serif;text-align:center;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.45)}
  .nt-pop,.nt-panel{position:fixed;z-index:50;background:#121A26;color:#E2E8F0;border:1px solid rgba(255,255,255,.16);box-shadow:0 24px 60px -20px rgba(0,0,0,.8);font:14px/1.5 Arial,sans-serif}
  .nt-pop{width:min(340px,calc(100vw - 24px));padding:14px;border-radius:12px;display:grid;gap:8px}
  .nt-pop q,.nt-item q{display:block;padding:6px 8px;border-radius:6px;background:rgba(255,255,255,.06);color:#94A3B8;font-size:12.5px;quotes:none;max-height:3.2em;overflow:hidden}
  .nt-pop textarea,.nt-pop input{width:100%;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:#0B1018;color:#fff;padding:8px 10px;font:inherit}
  .nt-pop textarea{min-height:88px;resize:vertical}.nt-row{display:flex;gap:8px;justify-content:flex-end}.nt-row .btn{height:34px}
  .nt-panel{top:0;right:0;bottom:0;width:min(380px,100vw);display:flex;flex-direction:column}
  .nt-head{display:flex;align-items:center;gap:10px;padding:16px;border-bottom:1px solid rgba(255,255,255,.1)}.nt-head b{flex:1;font-size:15px}
  .nt-head label{font-size:12.5px;color:#94A3B8;display:flex;gap:6px;align-items:center}
  .nt-list{overflow:auto;padding:8px 16px 24px;display:grid;gap:10px;align-content:start}
  .nt-item{padding:12px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);display:grid;gap:6px}
  .nt-item.done{opacity:.55}.nt-item.hit{border-color:#00DD64}.nt-meta{font-size:12px;color:#94A3B8}.nt-meta b{color:#00DD64}
  .nt-text{white-space:pre-wrap;word-break:break-word}.nt-acts{display:flex;gap:12px;font-size:12.5px}
  .nt-acts button{all:unset;cursor:pointer;color:#00DD64}.nt-acts button:last-child{color:#F87171;margin-left:auto}
  .nt-empty{color:#94A3B8;font-size:13.5px;padding:12px 0}
  body.present .nt-fab,body.present .nt-pin,body.present .nt-pop,body.present .nt-panel,body.present .nt-tip{display:none}
  @media(max-width:640px){.nt-fab{right:12px;bottom:12px}}`;
  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; };
  const keyOf = (p) => p.dataset.sec === p.dataset.id ? p.dataset.id : p.dataset.sec + '/' + p.dataset.id;

  /* Anchor = part key + child-index path inside the part; falls back to the part if the layout changed */
  function anchorOf(node) {
    const part = node.closest('.part'), path = [];
    for (let n = node; n && n !== part; n = n.parentElement) path.unshift([...n.parentElement.children].indexOf(n));
    return keyOf(part) + '>' + path.join('.');
  }
  function resolve(anchor) {
    const [key, path] = anchor.split('>');
    let n = [...document.querySelectorAll('.part')].find((p) => keyOf(p) === key);
    if (!n || !path) return n || null;
    for (const i of path.split('.').map(Number)) { const c = n.children[i]; if (!c) break; n = c; }
    return n;
  }

  async function call(method, url, body) {
    const r = await fetch(url, { method, headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'HTTP ' + r.status);
    return r.json();
  }
  async function load() {
    try { notes = (await call('GET', API + '?page=' + PAGE)).notes; render(); } catch (e) { /* keep the last list */ }
  }

  /* Floating buttons */
  const fab = el('div', 'nt-fab');
  const addBtn = btn('btn btn-primary', 'Ghi chú', () => {
    const sel = getSelection();
    if (sel && !sel.isCollapsed && main.contains(sel.anchorNode)) {
      const r = sel.getRangeAt(0), node = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement;
      compose(node, sel.toString(), r.getBoundingClientRect());
    } else pick(!document.body.classList.contains('nt-pick'));
  });
  addBtn.addEventListener('mousedown', (e) => e.preventDefault()); /* keep the selection */
  const listBtn = btn('btn', 'Danh sách', () => togglePanel());
  fab.append(listBtn, addBtn);
  const tip = el('div', 'nt-tip', 'Bấm vào chỗ cần ghi chú · Esc để huỷ');
  tip.hidden = true;
  document.body.append(fab, tip);

  function pick(on) { document.body.classList.toggle('nt-pick', on); tip.hidden = !on; }
  document.addEventListener('click', (e) => {
    if (!document.body.classList.contains('nt-pick') || !main.contains(e.target)) return;
    e.preventDefault(); e.stopPropagation(); pick(false);
    compose(e.target, (e.target.textContent || '').trim().slice(0, 160), { left: e.clientX, bottom: e.clientY });
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { pick(false); closePop(); } });

  /* Composer popover */
  function closePop() { if (draft) { draft.remove(); draft = null; } }
  function compose(node, quote, rect) {
    closePop();
    if (!node.closest('.part')) return;
    const pop = el('form', 'nt-pop'), text = el('textarea'), name = el('input');
    text.placeholder = 'Ghi chú cho chỗ này…'; text.required = true; text.maxLength = 2000;
    name.placeholder = 'Tên bạn'; name.maxLength = 60;
    try { name.value = localStorage.getItem(NAME_KEY) || ''; } catch (e) { /* storage blocked */ }
    if (quote) pop.append(el('q', '', quote));
    const row = el('div', 'nt-row');
    row.append(btn('btn', 'Huỷ', closePop), Object.assign(el('button', 'btn btn-primary', 'Lưu'), { type: 'submit' }));
    pop.append(text, name, row);
    pop.style.left = Math.max(12, Math.min(rect.left, innerWidth - 352)) + 'px';
    pop.style.top = Math.max(12, Math.min(rect.bottom + 8, innerHeight - 260)) + 'px';
    pop.addEventListener('submit', async (e) => {
      e.preventDefault();
      const part = node.closest('.part');
      try { localStorage.setItem(NAME_KEY, name.value.trim()); } catch (err) { /* storage blocked */ }
      row.lastChild.disabled = true;
      try {
        await call('POST', API, { page: PAGE, anchor: anchorOf(node), quote, label: part.dataset.title, text: text.value, author: name.value });
        closePop(); await load();
      } catch (err) { row.lastChild.disabled = false; row.lastChild.textContent = 'Lưu lại'; }
    });
    document.body.append(pop); draft = pop; text.focus();
  }

  /* Pins and list */
  let panel = null, hit = null;
  function togglePanel(open = !panel) {
    if (panel) { panel.remove(); panel = null; }
    if (open) { panel = el('aside', 'nt-panel'); document.body.append(panel); render(); }
  }
  function render() {
    document.querySelectorAll('.nt-pin').forEach((p) => p.remove());
    const open = notes.filter((n) => !n.resolved);
    listBtn.textContent = 'Danh sách (' + open.length + ')';
    open.forEach((n, i) => {
      const target = resolve(n.anchor);
      if (!target || !target.getClientRects().length) return;
      const r = target.getBoundingClientRect(), pin = el('button', 'nt-pin', String(i + 1));
      pin.type = 'button'; pin.title = n.text;
      pin.style.left = (r.right + scrollX) + 'px'; pin.style.top = (r.top + scrollY) + 'px';
      pin.addEventListener('click', () => { hit = n.id; togglePanel(true); });
      document.body.append(pin);
    });
    if (!panel) return;
    panel.replaceChildren();
    const head = el('div', 'nt-head'), lab = el('label'), chk = el('input');
    chk.type = 'checkbox'; chk.checked = showDone; chk.addEventListener('change', () => { showDone = chk.checked; render(); });
    lab.append(chk, 'Hiện cả đã xong');
    head.append(el('b', '', 'Ghi chú của nhóm'), lab, btn('btn', '✕', () => togglePanel(false)));
    const list = el('div', 'nt-list');
    const shown = notes.filter((n) => showDone || !n.resolved);
    if (!shown.length) list.append(el('p', 'nt-empty', 'Chưa có ghi chú. Bấm "Ghi chú" rồi chọn chỗ cần góp ý.'));
    shown.forEach((n) => {
      const item = el('div', 'nt-item' + (n.resolved ? ' done' : '') + (n.id === hit ? ' hit' : '')), meta = el('div', 'nt-meta');
      const no = open.indexOf(n);
      meta.append(el('b', '', no >= 0 ? '#' + (no + 1) + ' ' : ''), (n.author || 'Ẩn danh') + ' · ' + (n.label || '') + ' · ' + new Date(n.created).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' }));
      item.append(meta);
      if (n.quote) item.append(el('q', '', n.quote));
      item.append(el('div', 'nt-text', n.text));
      const acts = el('div', 'nt-acts');
      acts.append(
        btn('', 'Tới chỗ này', () => { const t = resolve(n.anchor); if (t) t.scrollIntoView({ block: 'center' }); }),
        btn('', n.resolved ? 'Mở lại' : 'Đã xong', async () => { await call('PATCH', API + '/' + n.id, { resolved: !n.resolved }).catch(() => {}); load(); }),
        btn('', 'Xoá', async () => { if (confirm('Xoá ghi chú này cho cả nhóm?')) { await call('DELETE', API + '/' + n.id).catch(() => {}); load(); } }));
      item.append(acts); list.append(item);
      if (n.id === hit) requestAnimationFrame(() => item.scrollIntoView({ block: 'nearest' }));
    });
    panel.append(head, list);
  }

  let t = 0;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(render, 150); });
  addEventListener('load', render); /* images and fonts move anchors after first paint */
  setInterval(() => { if (!document.hidden && !draft) load(); }, 30000);
  load();
})();
