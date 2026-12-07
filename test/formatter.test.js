const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const F = require('../formatter.js');

const sample = fs.readFileSync(path.join(__dirname, '..', 'sample.txt'), 'utf8');
const out = F.format(sample);
const lines = out.split('\n');

assert.ok(lines.includes('📋 THÔNG SỐ KỸ THUẬT'), 'spec heading');
assert.ok(lines.includes('🏷️ Tên sản phẩm: Kìm HSC8 6-4A'), 'key icon');
assert.ok(lines.includes('⚖️ Cân nặng: 380g'), 'trailing dot removed');
assert.ok(lines.includes('✅ Cos không bị vỡ khi bóp dây'), 'feature icon');
assert.ok(lines.includes('🔴 E1008 (Màu đỏ)'), 'color icon, trailing colon removed');
assert.ok(lines.includes('🔸 E0508: 100b'), 'implicit list item after heading');
assert.ok(lines.includes('🟢 60 chiếc x 3.0x45mm màu xanh lá cây'), 'xanh lá before xanh');
assert.ok(lines.includes('🔵 80 chiếc x 2.0x45mm màu xanh'), 'double dash bullet');
assert.ok(lines.includes('📐 Kích thước gói hàng: 190 x 130 x 36mm'), 'merged label + value');
assert.ok(!/<[a-z][^>]*>/i.test(out), 'no html');
assert.strictEqual(F.format(out), out, 'idempotent');

const guide = F.format('Hướng dẫn sử dụng\n1. Mở hộp\n2. Lắp pin', { headingStyle: 'simple' });
assert.strictEqual(guide, '📖 HƯỚNG DẪN SỬ DỤNG\n1️⃣ Mở hộp\n2️⃣ Lắp pin');

const sym = F.format('Ưu điểm\n- Bền đẹp', { theme: 'symbol', headingStyle: 'bracket' });
assert.strictEqual(sym, '■ 【 ƯU ĐIỂM 】\n✔ Bền đẹp');

const tags = F.format('- a', { hashtags: 'kim, #dungcu  dien' });
assert.ok(tags.endsWith('#kim #dungcu #dien'));

const signs = F.format('Dải nhiệt độ\n- -20°C đến 60°C\n- +84 hotline\n-5°C vẫn hoạt động');
assert.ok(signs.includes(' -20°C đến 60°C'), 'minus kept after bullet');
assert.ok(signs.includes(' +84 hotline'), 'plus kept');
assert.ok(signs.includes(' -5°C vẫn hoạt động'), 'leading minus not treated as bullet');

assert.ok(F.format('Ưu điểm\n- Bền\n\n-5 mA\n- Tiêu thụ thấp').includes('-5 mA'), 'measurement line not uppercased as heading');

const numHead = F.format('Ưu điểm\n- Bền\n\n3 bước lắp đặt\n- Mở hộp\n- Lắp\n\n"Combo" tiết kiệm\n- Rẻ', { headingStyle: 'simple' });
assert.ok(numHead.includes('🔶 3 BƯỚC LẮP ĐẶT'), 'number-initial heading');
assert.ok(numHead.includes('"COMBO" TIẾT KIỆM'), 'quote-initial heading');

const html = F.format('Ưu điểm<br><b>Bền</b> &amp; đẹp\n! <b>Marker QA</b>\n<ul><li>Một</li><li>Hai</li></ul>');
assert.ok(!/<[a-z\/][^>]*>/i.test(html), 'html stripped: ' + html);
assert.ok(html.includes('Bền & đẹp') && html.includes('Marker QA') && html.includes(' Hai'), 'html text kept');

const lt = F.format('Dòng điện <10A\nĐiện áp a<b và\nChiều dài: 175mm >5');
assert.ok(lt.includes('<10A') && lt.includes('a<b và') && lt.includes('175mm >5'), 'plain < kept: ' + lt);
const li = F.format('Thành phần\n<ul>\n<li>Thép</li>\n<li>Nhựa</li>\n</ul>', { headingStyle: 'simple' });
assert.ok(/Thép\n\S+ Nhựa/.test(li), 'html list stays one section: ' + li);
const cells = F.format('Dòng 1<br class="x">Dòng 2<table><tr><td>Chiều dài</td><td>175mm</td></tr></table>');
assert.ok(cells.includes('Dòng 1\n') && cells.includes('Chiều dài 175mm'), 'br attrs and cells separated: ' + cells);

const fig = F.format('<figure><img src="a.jpg"><figcaption>Kìm bấm cos</figcaption></figure>');
assert.ok(!/[<>]/.test(fig) && fig.includes('Kìm bấm cos'), 'figure stripped: ' + fig);

const attrs = F.format('<p title="dòng 1\ndòng 2" data-mô-tả="x">Bền đẹp</p>');
assert.ok(!/[<>]/.test(attrs) && attrs.includes('Bền đẹp'), 'multiline/accented attrs stripped: ' + attrs);

const cmp = F.format('Điều kiện A<B và C>D');
assert.ok(cmp.includes('A<B và C>D'), 'comparison kept: ' + cmp);
const wrapped = F.format('Dòng 1<br\n  class="x">Dòng 2<ul><li\n class="y">Một</li></ul>');
assert.ok(!/[<>]/.test(wrapped) && /Dòng 1\n/.test(wrapped) && wrapped.includes('Một'), 'wrapped tags stripped: ' + wrapped);

const blocks = F.format('<aside>Chất liệu thép</aside>Không ngâm nước');
assert.ok(blocks.includes('thép\n'), 'aside closes a line: ' + blocks);

const bool = F.format('<ol reversed><li>Một</li></ol><div itemscope class="x">Hai</div>');
assert.ok(!/[<>]/.test(bool) && bool.includes('Một') && bool.includes('Hai'), 'boolean attrs stripped: ' + bool);

const tk = F.format(sample, { platform: 'tiktok', title: '🔥 Kìm HSC8', footer: '- Giao nhanh 🚚', bulletOverride: '🔴' });
assert.ok(!/[\p{Extended_Pictographic}\uFE0F\u20E3]/u.test(tk), 'tiktok has no emoji: ' + tk.match(/[\p{Extended_Pictographic}]/gu));
assert.ok(tk.includes('◆ THÔNG SỐ KỸ THUẬT') && tk.includes('➤ Chiều dài: 175mm') && tk.includes('Giao nhanh'), 'tiktok layout: ' + tk);
assert.strictEqual(F.format('Hướng dẫn\n1. Mở hộp\n🔥 Lắp pin', { platform: 'tiktok', headingStyle: 'simple' }), '◆ HƯỚNG DẪN\n1. Mở hộp\n➤ Lắp pin');

assert.ok(F.format('Kích thước: 30✖️40 cm', { platform: 'tiktok' }).includes('30x40 cm'), 'tiktok keeps multiplication');
assert.ok(F.format('- a', { platform: 'tiktok', hashtags: 'combo➕qua' }).endsWith('#combo+qua'), 'tiktok hashtag kept whole');

assert.ok(F.format('- a', { platform: 'tiktok', footer: '- Đổi trả theo chính sách Shopee' }).includes('chính sách TikTok Shop'), 'tiktok footer names TikTok Shop');
assert.ok(F.format('- a', { platform: 'shopee', footer: '- Đổi trả theo chính sách Tiktok Shop' }).includes('chính sách Shopee'), 'shopee footer names Shopee');
assert.ok(F.format('- a', { platform: 'tiktok', footer: '- Đổi trả theo chính sách [shop]' }).includes('chính sách TikTok Shop'), '[shop] -> TikTok Shop');
assert.ok(F.format('- a', { platform: 'shopee', footer: '- Đổi trả theo chính sách [shop]\n- Chat với shop' }).includes('chính sách Shopee'), '[shop] -> Shopee');
assert.ok(F.format('- a', { footer: '- Chat với shop' }).includes('Chat với shop'), 'plain shop word kept');
assert.ok(F.format('Mua trên Shopee', { platform: 'tiktok' }).includes('Shopee'), 'body text not localized');
assert.strictEqual(F.format('Hướng dẫn\n1️⃣ Mở hộp\n2️⃣ Lắp pin', { platform: 'tiktok', headingStyle: 'simple' }), '◆ HƯỚNG DẪN\n1. Mở hộp\n2. Lắp pin');

const merged = F.format('Chú thích:\n# Bảo hành\n- 12 tháng', { headingStyle: 'simple' });
assert.ok(merged.includes('🛡️ BẢO HÀNH'), 'forced heading not merged into colon line');
const kvNext = F.format('Thông tin:\nMàu: đỏ\nNặng: 1kg', { headingStyle: 'simple' });
assert.ok(kvNext.includes('🎨 Màu: đỏ'), 'kv line not merged into colon line');
const sugg = F.suggestHashtags(sample, '');
assert.deepStrictEqual(sugg.slice(0, 4), ['kimbamcos', 'kimbam', 'hsc8', 'daucos'], 'hashtags from name + code + repeated phrase');
assert.ok(sugg.includes('genconhiet') && !sugg.includes('xanhlacay'), 'hashtags skip color words');
assert.ok(sugg.length <= 10 && sugg.every((t) => /^[a-z0-9]+$/.test(t)), 'hashtags ascii, max 10');
assert.deepStrictEqual(F.suggestHashtags('', 'Áo thun nam'), ['aothunnam', 'aothun'], 'hashtags from title');
assert.deepStrictEqual(F.suggestHashtags('', ''), [], 'no hashtags for empty input');

console.log('All tests passed');
