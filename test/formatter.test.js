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

console.log('All tests passed');
