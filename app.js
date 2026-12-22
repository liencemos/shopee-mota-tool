(function () {
  'use strict';
  const F = window.ShopeeFormatter;
  const $ = (id) => document.getElementById(id);
  const STORE = 'shopee-mota-tool:v1';
  const SAMPLE_URL = 'sample.txt';
  const DEFAULT_FOOTER = [
    'Cam kết của shop:',
    '- Được kiểm tra kỹ lưỡng trước khi giao hàng',
    '- Hỗ trợ đổi trả theo chính sách [shop]',
    '- Giao hàng toàn quốc, đóng gói cẩn thận',
    '! Có thắc mắc vui lòng chat với shop để được tư vấn'
  ].join('\n');
  const OLD_FOOTER_BASE = [
    'Cam kết của shop:',
    '- Sản phẩm giống mô tả, đúng hình ảnh',
    '- Đóng gói cẩn thận, giao hàng nhanh',
    '- Hỗ trợ đổi trả theo chính sách SÀN',
    '! Có thắc mắc vui lòng chat với shop để được tư vấn'
  ].join('\n');
  const OLD_DEFAULT_FOOTERS = ['Shopee', 'của sàn'].map((s) => OLD_FOOTER_BASE.replace('SÀN', s));
  const SHOPEE_MAX = 3000;
  const HASHTAG_MAX = 18;

  const fields = ['input', 'platform', 'theme', 'headingStyle', 'bulletOverride', 'title', 'uppercaseHeadings',
    'colorIcons', 'smartIcons', 'keepIcons', 'footer', 'hashtags'];
  let manualEdit = false;
  let lastOpts = null;

  function readOpts() {
    const o = {};
    for (const k of fields) {
      const el = $(k);
      o[k] = el.type === 'checkbox' ? el.checked : el.value;
    }
    return o;
  }

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(readOpts())); } catch (e) { /* ignore */ }
  }

  function load() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) { data = null; }
    if (!data) { $('footer').value = DEFAULT_FOOTER; return false; }
    for (const k of fields) {
      if (!(k in data)) continue;
      const el = $(k);
      if (el.type === 'checkbox') el.checked = !!data[k]; else el.value = data[k];
    }
    if (OLD_DEFAULT_FOOTERS.includes($('footer').value)) $('footer').value = DEFAULT_FOOTER;
    return true;
  }

  const isTiktok = () => $('platform').value === 'tiktok';

  function updatePlatformUI() {
    const tk = isTiktok();
    for (const id of ['theme', 'colorIcons', 'smartIcons', 'keepIcons']) $(id).disabled = tk;
    document.body.classList.toggle('tiktok', tk);
  }

  function stats(text) {
    const n = F.countChars(text);
    const tags = F.countHashtags(text);
    const parts = [];
    if (isTiktok()) parts.push(n + ' ký tự');
    else parts.push(n > SHOPEE_MAX
      ? '<span class="warn">' + n + ' / ' + SHOPEE_MAX + ' ký tự — vượt giới hạn Shopee</span>'
      : n + ' / ' + SHOPEE_MAX + ' ký tự');
    if (!isTiktok()) parts.push(tags > HASHTAG_MAX
      ? '<span class="warn">' + tags + ' hashtag (tối đa ' + HASHTAG_MAX + ')</span>'
      : tags + ' hashtag');
    else parts.push(tags + ' hashtag');
    parts.push(text ? text.split('\n').length + ' dòng' : '0 dòng');
    $('stats').innerHTML = parts.join(' · ');
  }

  function showResult(text) {
    $('preview').textContent = text;
    stats(text);
  }

  function confirmDiscard() {
    return !manualEdit || confirm('Bạn đã sửa tay kết quả. Tạo lại sẽ mất phần sửa. Tiếp tục?');
  }

  function render() {
    const o = readOpts();
    lastOpts = o;
    updatePlatformUI();
    const out = F.format(o.input, o);
    $('output').value = out;
    manualEdit = false;
    showResult(out);
    save();
  }

  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { t.hidden = true; }, 1800);
  }

  async function copy() {
    const text = $('output').value;
    if (!text) { toast('Chưa có nội dung'); return; }
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = $('output');
      const hidden = ta.classList.contains('hidden');
      ta.classList.remove('hidden');
      ta.select();
      document.execCommand('copy');
      if (hidden) ta.classList.add('hidden');
    }
    toast('Đã copy — dán vào ô Mô tả sản phẩm trên ' + (isTiktok() ? 'TikTok Shop' : 'Shopee'));
  }

  function download() {
    const text = $('output').value;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = isTiktok() ? 'mo-ta-tiktok.txt' : 'mo-ta-shopee.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  async function loadSample() {
    let text = window.SHOPEE_SAMPLE || '';
    if (!text) {
      try {
        const res = await fetch(SAMPLE_URL);
        if (res.ok) text = await res.text();
      } catch (e) { text = ''; }
    }
    if (!text) { toast('Không tải được ví dụ mẫu'); return; }
    $('input').value = text;
    render();
  }

  function setView(view) {
    document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
    $('viewPhone').classList.toggle('hidden', view !== 'phone');
    $('output').classList.toggle('hidden', view !== 'text');
  }

  const hasSaved = load();
  for (const k of fields) {
    const el = $(k);
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', () => {
      if (!confirmDiscard()) {
        if (lastOpts) {
          if (el.type === 'checkbox') el.checked = lastOpts[k]; else el.value = lastOpts[k];
        }
        return;
      }
      render();
    });
  }
  $('output').addEventListener('input', () => { manualEdit = true; showResult($('output').value); });
  $('btnCopy').addEventListener('click', copy);
  $('btnDownload').addEventListener('click', download);
  $('btnSample').addEventListener('click', () => { if (confirmDiscard()) loadSample(); });
  $('btnClear').addEventListener('click', () => {
    if (!confirmDiscard()) return;
    $('input').value = '';
    render();
    $('input').focus();
  });
  $('btnFooter').addEventListener('click', () => {
    if (!confirmDiscard()) return;
    if ($('footer').value.trim() && $('footer').value !== DEFAULT_FOOTER && !confirm('Thay phần cam kết hiện tại bằng mẫu?')) return;
    $('footer').value = DEFAULT_FOOTER;
    render();
  });
  $('btnTags').addEventListener('click', () => {
    const current = $('hashtags').value.split(/[\s,;]+/).map((t) => t.replace(/^#+/, '').trim()).filter(Boolean);
    const room = Math.max(0, Math.min(10, HASHTAG_MAX - current.length));
    const known = new Set(current.map((t) => t.toLowerCase()));
    const added = F.suggestHashtags($('input').value, $('title').value, HASHTAG_MAX)
      .filter((t) => !known.has(t)).slice(0, room);
    if (!added.length) { toast(room ? 'Không tìm được hashtag mới từ mô tả' : 'Đã đủ ' + HASHTAG_MAX + ' hashtag'); return; }
    if (!confirmDiscard()) return;
    $('hashtags').value = current.concat(added).join(' ');
    render();
    toast('Đã thêm ' + added.length + ' hashtag');
  });
  document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));

  if (!hasSaved) loadSample(); else render();
})();
