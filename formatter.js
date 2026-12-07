(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ShopeeFormatter = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function w(src) {
    return new RegExp('(?<![\\p{L}\\p{N}])(?:' + src + ')(?![\\p{L}\\p{N}])', 'iu');
  }

  const COLORS = [
    [w('xanh lá(?: cây)?|xanh lục|xanh rêu|xanh bộ đội'), '🟢'],
    [w('xanh dương|xanh biển|xanh navy|xanh da trời|xanh lam|xanh ngọc|xanh'), '🔵'],
    [w('đỏ'), '🔴'],
    [w('vàng'), '🟡'],
    [w('cam'), '🟠'],
    [w('tím'), '🟣'],
    [w('nâu'), '🟤'],
    [w('đen'), '⚫'],
    [w('trắng'), '⚪'],
    [w('xám|màu ghi'), '🔘'],
    [w('hồng(?! ngoại)'), '🌸']
  ];

  const KEY_ICONS = [
    [w('tên|model|mã|mã sản phẩm|mẫu'), '🏷️'],
    [w('thương hiệu|hãng'), '🏢'],
    [w('xuất xứ|sản xuất tại|nguồn gốc|nơi sản xuất'), '🌏'],
    [w('chất liệu|vật liệu|chất vải|chất lượng vật liệu'), '🧱'],
    [w('kích thước|kích cỡ|size|kt'), '📐'],
    [w('chiều dài|dài|chiều cao|cao|chiều rộng|rộng|đường kính|độ dày|dày'), '📏'],
    [w('cân nặng|trọng lượng|khối lượng|nặng'), '⚖️'],
    [w('màu|màu sắc'), '🎨'],
    [w('phạm vi|dải đo|thang đo|phạm vi đo|độ chính xác'), '📊'],
    [w('công suất|điện áp|dòng điện|pin|nguồn|nguồn điện|sạc'), '⚡'],
    [w('dung tích|thể tích'), '🧴'],
    [w('bảo hành'), '🛡️'],
    [w('số lượng|đóng gói|quy cách|bộ gồm'), '📦'],
    [w('thời gian|thời lượng'), '⏱️'],
    [w('nhiệt độ'), '🌡️'],
    [w('ứng dụng|công dụng|sử dụng|dùng cho'), '🛠️'],
    [w('giá|giá bán'), '💰'],
    [w('lưu ý|chú ý|cảnh báo'), '⚠️'],
    [w('quà tặng|tặng kèm|khuyến mãi'), '🎁']
  ];

  const FEATURE_RE = w('không bị|không gây|chống|bền|chắc chắn|an toàn|tiện lợi|dễ dàng|dễ sử dụng|nhanh chóng|chất lượng|ổn định|tiết kiệm|cao cấp|chính hãng|đẹp');

  const PROMO_RE = w('shop có thêm|tặng|quà tặng|khuyến mãi|ưu đãi|miễn phí|freeship|giảm giá');

  const SECTIONS = [
    ['spec', /thông số|thông tin|đặc tính kỹ thuật|specification|chi tiết sản phẩm/iu],
    ['guide', /hướng dẫn|cách sử dụng|cách dùng|các bước/iu],
    ['note', /lưu ý|chú ý|cảnh báo/iu],
    ['warranty', /bảo hành|cam kết|chính sách|đổi trả/iu],
    ['feature', /ưu điểm|đặc điểm|tính năng|nổi bật|công dụng|lợi ích|ứng dụng/iu],
    ['promo', /quà tặng|tặng kèm|khuyến mãi|ưu đãi/iu],
    ['package', /bao gồm|(?<![\p{L}])gồm(?![\p{L}])|trọn bộ|bộ sản phẩm|đóng gói|phân loại|(?<![\p{L}])hộp(?![\p{L}])|(?<![\p{L}])set(?![\p{L}])|kích thước gói/iu]
  ];

  const HEADING_START = /^(thông số|thông tin|đặc điểm|đặc tính|ưu điểm|tính năng|công dụng|ứng dụng|hướng dẫn|cách sử dụng|cách dùng|lưu ý|chú ý|bảo hành|chính sách|cam kết|bộ sản phẩm|trọn bộ|sản phẩm bao gồm|mô tả|giới thiệu|chi tiết|quà tặng|khuyến mãi)/iu;
  const HEADING_END = /(bao gồm|gồm|như sau|gồm có)\s*:?$/iu;

  const THEMES = {
    emoji: {
      heading: { spec: '📋', guide: '📖', note: '⚠️', warranty: '🛡️', feature: '⭐', promo: '🎁', package: '📦', default: '🔶' },
      bullet: { intro: '🔥', spec: '🔹', guide: '👉', note: '❗', warranty: '✅', feature: '✅', promo: '🎁', package: '🔸', default: '✅' },
      feature: '✅', para: '👉', promo: '🎁', noteLine: '📝', title: ['🔥', '🔥'], useColors: true, useKeys: true,
      keycap: true, line: '━'
    },
    symbol: {
      heading: { spec: '■', guide: '■', note: '■', warranty: '■', feature: '■', promo: '■', package: '■', default: '■' },
      bullet: { intro: '★', spec: '➤', guide: '➤', note: '※', warranty: '✔', feature: '✔', promo: '★', package: '•', default: '✔' },
      feature: '✔', para: '➤', promo: '★', noteLine: '※', title: ['★', '★'], useColors: false, useKeys: false,
      keycap: false, line: '─'
    },
    tiktok: {
      heading: { spec: '◆', guide: '◆', note: '◆', warranty: '◆', feature: '◆', promo: '★', package: '◆', default: '◆' },
      bullet: { intro: '★', spec: '➤', guide: '➤', note: '※', warranty: '✓', feature: '✓', promo: '★', package: '•', default: '✓' },
      feature: '✓', para: '➤', promo: '★', noteLine: '※', title: ['★', '★'], useColors: false, useKeys: false,
      keycap: false, line: '─'
    },
    cute: {
      heading: { spec: '🎀', guide: '🎀', note: '🎀', warranty: '🎀', feature: '🎀', promo: '🎁', package: '🎀', default: '🎀' },
      bullet: { intro: '💖', spec: '🌸', guide: '🌷', note: '💡', warranty: '💕', feature: '💕', promo: '🎁', package: '🌼', default: '💕' },
      feature: '💕', para: '🌟', promo: '🎁', noteLine: '💡', title: ['🌸', '🌸'], useColors: true, useKeys: false,
      keycap: true, line: '┈'
    }
  };

  const DEFAULTS = {
    platform: 'shopee',
    theme: 'emoji',
    headingStyle: 'line',
    uppercaseHeadings: true,
    colorIcons: true,
    smartIcons: true,
    keepIcons: true,
    bulletOverride: '',
    title: '',
    footer: '',
    hashtags: ''
  };

  const PLATFORM_NAMES = { shopee: 'Shopee', tiktok: 'TikTok Shop' };
  const PLATFORM_RE = /\[(?:shop|sàn|san)\]|tik\s*tok(?:\s*shop)?|shopee/giu;
  function localizePlatform(text, platform) {
    return text.replace(PLATFORM_RE, PLATFORM_NAMES[platform] || PLATFORM_NAMES.shopee);
  }

  const LEADING_EMOJI = /^((?:[0-9#*]\uFE0F?\u20E3|[\p{Extended_Pictographic}\u2600-\u27BF\u2B00-\u2BFF\u25A0-\u25FF\u3010\u3011](?:\uFE0F|\u200D[\p{Extended_Pictographic}])*)+)\s*/u;
  const BULLET_RE = /^(?:(?![-+]\d)[-*•+–—>·●○■□▪▫◆◇★☆✓✔➤➢►▶→=~]+\s*|\d{1,2}[.)]\s+|[a-z][.)]\s+)/u;
  const NUM_RE = /^(\d{1,2})[.)]\s+/;
  const SEPARATOR_RE = /^[\s\-=_~━─┈—*.•·_+#]{3,}$/u;
  const KEYCAPS = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

  function cleanText(s) {
    return s
      .replace(/\\([*_#\-.])/g, '$1')
      .replace(/(\d)\s*[*×]\s*(?=\d)/g, '$1 x ')
      .replace(/\s+:\s*/g, ': ')
      .replace(/\s{2,}/g, ' ')
      .replace(/[\s:;,]+$/u, '')
      .replace(/(?<!\.)\.$/u, '')
      .trim();
  }

  function capFirst(s) {
    return s.replace(/^([^\p{L}\p{N}]*)(\p{Ll})/u, (m, a, b) => a + b.toLocaleUpperCase('vi'));
  }

  function splitKV(s) {
    if (/\d:\d/.test(s) && !/\s:|:\s/.test(s)) return null;
    const m = s.match(/^([^:]{1,40}?)\s*:\s*(.+)$/u);
    if (!m) return null;
    if (/https?$/i.test(m[1])) return null;
    return { key: m[1].trim(), value: m[2].trim() };
  }

  function sectionType(text) {
    for (const [type, re] of SECTIONS) if (re.test(text)) return type;
    return 'default';
  }

  function letters(s) { return (s.match(/\p{L}/gu) || []); }

  function isAllCaps(s) {
    const l = letters(s);
    return l.length >= 6 && l.every((c) => c === c.toLocaleUpperCase('vi') && c !== c.toLocaleLowerCase('vi'));
  }

  function looksLikeHeading(s) {
    if (/^["'“‘«(\[]*\p{L}/u.test(s)) return true;
    return (s.match(/\p{L}{2,}/gu) || []).length >= 2;
  }

  const HTML_TAG = '(?:a|b|i|u|s|em|strong|span|font|small|big|mark|sup|sub|p|div|section|article|header|footer|blockquote|pre|br|hr|h[1-6]|ul|ol|li|table|thead|tbody|tfoot|tr|td|th|img|center|figure|figcaption|picture|source|nav|main|aside|caption|dl|dt|dd|code|del|ins|cite|q|label)';
  const BOOL_ATTR = '(?:reversed|itemscope|hidden|open|nowrap|async|defer|disabled|checked|selected|controls|autoplay|loop|muted|ismap|allowfullscreen|contenteditable|draggable|translate|inert)(?=[\\s/>])';
  const HTML_ATTRS = '(?:\\s+(?:[^\\s"\'<>/=]+\\s*=\\s*(?:"[^"]*"|\'[^\']*\'|[^\\s"\'<>]+)|' + BOOL_ATTR + '))*\\s*\\/?';
  const tagRe = (names, close) => new RegExp('<' + (close ? '\\/' : '') + names + '(?=[\\s/>])' + (close ? '\\s*' : HTML_ATTRS) + '>', 'gi');
  const BR_RE = tagRe('br', false);
  const LI_RE = new RegExp('\\s*' + tagRe('li', false).source, 'gi');
  const CELL_END_RE = tagRe('(?:td|th)', true);
  const BLOCK_END_RE = tagRe('(?:p|div|section|article|header|footer|blockquote|pre|h[1-6]|tr|ul|ol|table|figure|figcaption|dl|dt|dd|caption|nav|main|aside)', true);
  const ANY_TAG_RE = new RegExp('<\\/?' + HTML_TAG + '(?=[\\s/>])' + HTML_ATTRS + '>', 'gi');

  function stripHtml(s) {
    return s
      .replace(BR_RE, '\n')
      .replace(LI_RE, '\n- ')
      .replace(tagRe('li', true), '')
      .replace(CELL_END_RE, ' ')
      .replace(BLOCK_END_RE, '\n')
      .replace(ANY_TAG_RE, '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/gi, '&');
  }

  function preprocess(raw) {
    let pendingGap = false;
    const lines = stripHtml(String(raw || ''))
      .normalize('NFC')
      .replace(/\r\n?/g, '\n')
      .replace(/[\u00A0\u2007\u202F\u200B]/g, ' ')
      .split('\n')
      .map((line) => {
        let t = line.trim();
        if (!t) { pendingGap = true; return null; }
        if (SEPARATOR_RE.test(t)) return null;
        const gap = pendingGap;
        pendingGap = false;
        let forced = null;
        if (/^#+\s*/.test(t) && !/^#\w/u.test(t.replace(/^#+\s+/, 'x'))) {
          if (/^#+\s/.test(t) || /^#+$/.test(t)) { forced = 'heading'; t = t.replace(/^#+\s*/, ''); }
        }
        if (!forced && /^!\s*/.test(t)) { forced = 'para'; t = t.replace(/^!\s*/, ''); }
        let icon = null;
        const em = t.match(LEADING_EMOJI);
        if (em && !/^[0-9#*]$/.test(em[1])) { icon = em[1]; t = t.slice(em[0].length); }
        t = t.replace(/^【\s*(.*?)\s*】$/u, '$1');
        let bullet = false; let num = null;
        const nm = t.match(NUM_RE);
        if (nm) num = parseInt(nm[1], 10);
        if (BULLET_RE.test(t)) { bullet = true; t = t.replace(BULLET_RE, ''); }
        const em2 = t.match(LEADING_EMOJI);
        if (em2 && !icon) { icon = em2[1]; t = t.slice(em2[0].length); }
        t = t.replace(/^(?:[-–—]+\s+)+/, '').trim();
        t = t.replace(/^【\s*(.*?)\s*】$/u, '$1');
        if (icon) t = t.replace(/\s*(?:[\p{Extended_Pictographic}★]\uFE0F?)+$/u, '');
        if (icon) icon = icon.replace(/\s+$/, '');
        if (!t) return null;
        return { text: t, bullet, num, icon, forced, gap };
      })
      .filter(Boolean);
    if (lines.length) lines[0].gap = false;
    const gaps = lines.filter((l) => l.gap).length;
    const doubleSpaced = lines.length > 3 && gaps / (lines.length - 1) > 0.5;
    for (const l of lines) l.gap = doubleSpaced ? false : l.gap;
    return lines;
  }

  function classify(lines) {
    const blocks = [];
    for (let i = 0; i < lines.length; i++) {
      const L = lines[i];
      const next = lines[i + 1];
      const next2 = lines[i + 2];
      const prev = blocks[blocks.length - 1];
      const text = L.text;
      const kv = splitKV(text);
      const endsColon = /:\s*$/.test(text);
      const len = text.length;
      const push = (b) => { b.gap = L.gap; blocks.push(b); };

      if (L.forced === 'heading') { push({ type: 'heading', text, icon: L.icon }); continue; }
      if (L.forced === 'para') { push({ type: 'para', text, icon: L.icon }); continue; }

      if (L.bullet && !(isAllCaps(text) && len <= 60)) { push({ type: 'item', text, num: L.num, icon: L.icon, explicit: true }); continue; }

      if (/^\(.*\)$/u.test(text)) { push({ type: 'note', text, icon: L.icon }); continue; }

      if (endsColon && next && !next.bullet && !next.forced && !next.icon && next.text.length <= 40 &&
          !/:\s*$/.test(next.text) && !splitKV(next.text) &&
          !(next2 && next2.bullet) && len <= 50) {
        push({ type: 'item', text: text.replace(/:\s*$/, '') + ': ' + next.text, icon: L.icon, explicit: false });
        i++;
        continue;
      }

      const prevIsHeading = prev && prev.type === 'heading';
      let heading = false;
      if (len <= 80 && !prevIsHeading) {
        if (endsColon && len <= 70) heading = true;
        else if (!kv && HEADING_END.test(text) && len <= 70) heading = true;
        else if (!kv && HEADING_START.test(text) && len <= 50) heading = true;
        else if (!kv && isAllCaps(text) && len <= 60) heading = true;
        else if (!kv && !L.icon && looksLikeHeading(text) && len <= 60 && next && (next.bullet || next.icon)) heading = true;
      }
      if (heading) { push({ type: 'heading', text, icon: L.icon }); continue; }
      if (L.icon) { push({ type: 'item', text, num: L.num, icon: L.icon, explicit: true }); continue; }

      const implicitList = prev && (prev.type === 'heading' || (prev.type === 'item' && !prev.explicit));
      if (kv && len <= 120) { push({ type: 'item', text, icon: L.icon, explicit: false }); continue; }
      if (implicitList && len <= 90) { push({ type: 'item', text, num: L.num, icon: L.icon, explicit: false }); continue; }
      push({ type: 'para', text, icon: L.icon });
    }
    return blocks;
  }

  function singleColor(text) {
    const found = new Set();
    let probe = text;
    for (const [re, icon] of COLORS) {
      const g = new RegExp(re.source, 'giu');
      if (g.test(probe)) { found.add(icon); probe = probe.replace(g, ' '); }
    }
    return found.size === 1 ? [...found][0] : null;
  }

  function keyIcon(key) {
    for (const [re, icon] of KEY_ICONS) {
      const anchored = new RegExp('^(?:' + re.source.replace(/^\(\?<!\[\\p\{L\}\\p\{N\}\]\)/, '') + ')', 'iu');
      if (anchored.test(key.trim())) return icon;
    }
    return null;
  }

  function headingLines(text, icon, o, th) {
    let t = cleanText(text);
    t = o.uppercaseHeadings ? t.toLocaleUpperCase('vi') : capFirst(t);
    const ic = icon ? icon + ' ' : '';
    const bar = th.line.repeat(16);
    switch (o.headingStyle) {
      case 'bracket': return [ic + '【 ' + t + ' 】'];
      case 'star': return [(icon || '✨') + ' ' + t + ' ' + (icon || '✨')];
      case 'simple': return [ic + t];
      case 'underline': return [ic + t, bar];
      default: return [bar, ic + t, bar];
    }
  }

  const EMOJI_CHARS = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\uFE0E\uFE0F\u200D\u20E3]/gu;

  function stripEmoji(line) {
    return line
      .replace(/([0-9#*])\uFE0F?\u20E3/g, '$1.')
      .replace(/\u2716\uFE0F?/g, 'x')
      .replace(/\u2795\uFE0F?/g, '+')
      .replace(/\u2796\uFE0F?/g, '-')
      .replace(EMOJI_CHARS, '')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
  }

  function format(raw, opts) {
    const o = Object.assign({}, DEFAULTS, opts || {});
    const noEmoji = o.platform === 'tiktok';
    if (noEmoji) {
      o.theme = 'tiktok';
      o.keepIcons = false;
      o.bulletOverride = stripEmoji(o.bulletOverride || '');
    }
    const th = THEMES[o.theme] || THEMES.emoji;
    const useColors = o.colorIcons && th.useColors;
    const useKeys = o.smartIcons && th.useKeys;
    const blocks = classify(preprocess(raw));
    if (noEmoji) {
      for (const b of blocks) {
        if (b.type !== 'item' || b.num != null || !b.icon) continue;
        const k = KEYCAPS.indexOf(b.icon.replace(/^([0-9])\u20E3$/, '$1\uFE0F\u20E3'));
        if (k >= 0) b.num = k;
      }
    }
    const out = [];
    let section = 'intro';
    let lastType = null;
    let counter = 0;

    const pushBlank = () => { if (out.length && out[out.length - 1] !== '') out.push(''); };

    if (o.title && o.title.trim()) {
      const t = cleanText(stripHtml(o.title)).toLocaleUpperCase('vi');
      out.push(th.title[0] + ' ' + t + ' ' + th.title[1]);
      out.push('');
    }

    for (const b of blocks) {
      if (b.type === 'heading') {
        section = sectionType(b.text);
        counter = 0;
        pushBlank();
        const icon = (o.keepIcons && b.icon) || th.heading[section] || th.heading.default;
        out.push(...headingLines(b.text, icon, o, th));
        lastType = 'heading';
        continue;
      }
      if (b.gap && lastType && lastType !== 'heading') {
        pushBlank();
        if (lastType === 'item') section = 'default';
      }
      let text = capFirst(cleanText(b.text));
      const kv = splitKV(text);
      if (kv) text = capFirst(kv.key) + ': ' + kv.value;

      if (b.type === 'note') {
        out.push(((o.keepIcons && b.icon) || th.noteLine) + ' ' + text);
        lastType = 'note';
        continue;
      }
      if (b.type === 'para') {
        if (lastType === 'item') pushBlank();
        out.push(((o.keepIcons && b.icon) || (PROMO_RE.test(text) ? th.promo : th.para)) + ' ' + text);
        lastType = 'para';
        continue;
      }

      let icon = null;
      const sec = section === 'intro' ? 'intro' : section;
      if (o.keepIcons && b.icon) icon = b.icon;
      if (!icon && b.num != null) {
        counter = b.num;
        icon = th.keycap && b.num <= 10 ? KEYCAPS[b.num] : b.num + '.';
      }
      if (!icon && useKeys && kv) icon = keyIcon(kv.key);
      if (!icon && useColors && sec !== 'spec') icon = singleColor(text);
      if (!icon && o.bulletOverride.trim()) icon = o.bulletOverride.trim();
      if (!icon && sec !== 'spec' && sec !== 'package' && FEATURE_RE.test(text)) icon = th.feature;
      if (!icon) icon = th.bullet[sec] || th.bullet.default;
      out.push(icon + ' ' + text);
      lastType = 'item';
    }

    if (o.footer && o.footer.trim()) {
      const footerText = format(localizePlatform(o.footer, o.platform), Object.assign({}, o, { title: '', footer: '', hashtags: '' }));
      pushBlank();
      out.push(...footerText.split('\n'));
    }

    if (o.hashtags && o.hashtags.trim()) {
      const tags = o.hashtags
        .split(/[\s,;]+/)
        .map((t) => t.replace(/^#+/, '').trim())
        .filter(Boolean)
        .map((t) => '#' + t);
      if (tags.length) { pushBlank(); out.push(tags.join(' ')); }
    }

    const lines = noEmoji ? out.map((l) => (l ? stripEmoji(l) || null : l)).filter((l) => l !== null) : out;
    while (lines.length && lines[lines.length - 1] === '') lines.pop();
    return lines.join('\n');
  }

  const TAG_STOP = new Set(('và các của cho có là được không khi với theo từ để dùng sử dụng bị một những này đã đang sẽ trên trong gồm bao loại màu chiếc cái đủ hộp shop sản phẩm hàng tốt rất nhiều nên thì mà cũng hay hoặc như vì nếu ra vào lên xuống tạo giúp phù hợp kích thước số lượng chiều dài cân nặng tên phạm vi thông kỹ thuật thêm phân hỗ trợ đổi trả chính sách cam kết vui lòng chat với bạn quý khách đường kính xanh lá cây dương đỏ đen vàng trắng xám tím hồng nâu cam mm cm kg g ml').split(' '));
  function slugTag(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]/g, '');
  }
  function tagWords(line) {
    return stripEmoji(line).replace(BULLET_RE, '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  }
  const isTagWord = (t) => t.length > 1 && !/\d/.test(t) && !TAG_STOP.has(t);

  function suggestHashtags(raw, title, max) {
    const limit = max || 10;
    const lines = stripHtml(String(raw || '')).split('\n').map((l) => l.trim()).filter(Boolean);
    const name = (title && title.trim()) || lines[0] || '';
    const tags = [];
    const add = (t) => { if (t.length >= 3 && t.length <= 30 && !tags.includes(t)) tags.push(t); };

    const nameWords = tagWords(name);
    const head = [];
    for (const t of nameWords) { if (/\d/.test(t) || (head.length && TAG_STOP.has(t))) break; if (!TAG_STOP.has(t)) head.push(t); if (head.length === 4) break; }
    for (let n = head.length; n >= 2; n--) add(slugTag(head.slice(0, n).join('')));
    for (const t of nameWords) if (/[a-z]/i.test(slugTag(t)) && /\d/.test(t) && t.length >= 3) { add(slugTag(t)); break; }

    const counts = new Map();
    for (const line of lines) {
      const ws = tagWords(line);
      for (let n = 3; n >= 2; n--) {
        for (let i = 0; i + n <= ws.length; i++) {
          const g = ws.slice(i, i + n);
          if (!g.every(isTagWord)) continue;
          const k = g.join(' ');
          counts.set(k, (counts.get(k) || 0) + 1);
        }
      }
    }
    const grams = [...counts].filter(([, c]) => c >= 2)
      .sort((a, b) => b[1] - a[1] || b[0].split(' ').length - a[0].split(' ').length);
    for (const [k] of grams) {
      if (tags.length >= limit) break;
      const s = slugTag(k);
      if (!tags.some((t) => t.includes(s))) add(s);
    }
    return tags.slice(0, limit);
  }

  function countChars(s) { return [...String(s || '')].length; }
  function countHashtags(s) { return (String(s || '').match(/(^|\s)#[^\s#]+/gu) || []).length; }

  return { format, countChars, countHashtags, stripEmoji, suggestHashtags, DEFAULTS, THEMES, _internal: { preprocess, classify } };
});
