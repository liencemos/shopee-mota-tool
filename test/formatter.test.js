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

const merged = F.format('Chú thích:\n# Bảo hành\n- 12 tháng', { headingStyle: 'simple' });
assert.ok(merged.includes('🛡️ BẢO HÀNH'), 'forced heading not merged into colon line');
const kvNext = F.format('Thông tin:\nMàu: đỏ\nNặng: 1kg', { headingStyle: 'simple' });
assert.ok(kvNext.includes('🎨 Màu: đỏ'), 'kv line not merged into colon line');

console.log('All tests passed');
