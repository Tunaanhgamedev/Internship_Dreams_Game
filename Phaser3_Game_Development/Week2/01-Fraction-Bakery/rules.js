'use strict';
// 24 is the least common multiple of every mould.
const unit = 24,
  moulds = [2, 3, 4, 6, 8, 12];
const zones = [
  'Tiệm Pizza Hình Tròn',
  'Lò Bánh Vuông',
  'Xưởng Kem Thanh',
  'Bếp Tiệc Hoàng Gia',
  'Hội Chợ Tỉ Lệ',
];
const skills = ['Nhận diện', 'Tương đương', 'Cùng mẫu', 'Khác mẫu & hỗn số', 'Toán lời văn', 'Tự do'];
const flavors = ['Dâu', 'Vani', 'Cacao', 'Bạc hà', 'Việt quất', 'Xoài'];
const colors = ['#fa7682', '#ffcf64', '#985333', '#68cba3', '#9984df', '#ff933d'];
const symbols = ['♥', '✿', '◆', '♣', '●', '★'];
function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}
function fraction(n, d = 24) {
  if (n % d === 0) return String(n / d);
  const common = gcd(n, d);
  return (n > d ? Math.floor(n / d) + ' ' : '') + (n % d) / common + '/' + d / common;
}
const levels = [];
function addOrder(text, amounts, denom, allowed = moulds) {
  const id = levels.length,
    zone = Math.floor(id / 12);
  const first = id % Math.min(6, 2 + zone);
  const targets = amounts.map((qty, i) => ({ flavor: (first + i) % 6, qty: (qty * unit) / denom }));
  levels.push({
    text,
    targets,
    denom,
    allowed,
    zone,
    id,
    shape: zone === 1 ? 'square' : zone === 2 ? 'bar' : 'round',
  });
}
for (const [a, d] of [
  [1, 2],
  [1, 3],
  [2, 3],
  [1, 4],
  [3, 4],
  [1, 6],
  [5, 6],
  [3, 8],
  [5, 8],
  [7, 8],
  [7, 12],
  [11, 12],
])
  addOrder('Cho mình ' + a + '/' + d + ' chiếc bánh nhé!', [a], d, [d]);
for (const [a, d, m] of [
  [1, 2, 4],
  [1, 3, 6],
  [2, 3, 6],
  [1, 4, 8],
  [3, 4, 8],
  [2, 4, 2],
  [4, 6, 3],
  [3, 6, 4],
  [6, 8, 4],
  [5, 6, 12],
  [8, 12, 6],
  [9, 12, 8],
])
  addOrder('Lấy ' + a + '/' + d + ' bánh bằng khuôn ' + m + ' phần.', [(a * m) / d], m, [m]);
for (const [a, b, d] of [
  [1, 1, 3],
  [3, -1, 4],
  [2, 1, 4],
  [5, -2, 6],
  [2, 3, 6],
  [6, -5, 6],
  [3, 2, 8],
  [7, -4, 8],
  [5, 3, 8],
  [9, -4, 12],
  [5, 6, 12],
  [12, -5, 12],
])
  addOrder(
    a + '/' + d + (b < 0 ? ' − ' : ' + ') + Math.abs(b) + '/' + d + ' bánh là bao nhiêu?',
    [a + b],
    d,
  );
for (const [a, b, d] of [
  [3, 2, 4],
  [2, 1, 6],
  [3, -2, 6],
  [3, 4, 6],
  [2, 3, 8],
  [6, -1, 8],
  [5, 4, 8],
  [8, 3, 12],
  [10, -3, 12],
  [9, 8, 12],
  [11, -4, 12],
  [10, 9, 12],
]) {
  const left = fraction(a, d),
    right = fraction(Math.abs(b), d);
  addOrder(
    b < 0
      ? left + ' − ' + right + ' bánh = ?'
      : left + ' vị đầu + ' + right + ' vị sau. Viết hỗn số nhé!',
    b < 0 ? [a + b] : [a, b],
    d,
  );
}
for (const [text, d, ...amounts] of [
  ['Chia đều 1 bánh cho 4 bạn. Lấy phần của 3 bạn.', 4, 3],
  ['Có 1 bánh, đã ăn 1/3. Gói phần còn lại.', 3, 2],
  ['Mỗi bạn ăn 1/6 bánh. Lấy cho 5 bạn.', 6, 5],
  ['Lấy nửa bánh vị đầu và 1/4 bánh vị sau.', 4, 2, 1],
  ['Có 7/8 bánh, tặng 1/2. Còn bao nhiêu?', 8, 3],
  ['Chia 1 bánh theo tỉ lệ 1 : 2 cho hai vị.', 3, 1, 2],
  ['Lấy 2/3 bánh, thêm 1/4 bánh cùng vị.', 12, 11],
  ['Chia 1 bánh theo tỉ lệ 3 : 5 cho hai vị.', 8, 3, 5],
  ['Hai bạn mỗi bạn 1/3 vị đầu và 1/4 vị sau.', 6, 4, 3],
  ['Từ 1 bánh rưỡi, bớt 2/3 bánh. Gói phần còn lại.', 12, 10],
  ['Chia 1 bánh theo tỉ lệ 1 : 2 : 3 cho ba vị.', 6, 1, 2, 3],
  ['Ba bạn mỗi bạn 1/4 vị đầu và 1/3 vị sau.', 12, 9, 12],
])
  addOrder(text, amounts, d);
function amount(pieces, f) {
  return pieces.reduce((n, p) => n + (f === undefined || p.flavor === f ? p.qty : 0), 0);
}
function correct(order, pieces) {
  return (
    pieces.every((p) => order.allowed.includes(p.d)) &&
    order.targets.every((t) => amount(pieces, t.flavor) === t.qty) &&
    amount(pieces) === amount(order.targets)
  );
}
function encodeOrder(order) {
  if (order.id !== undefined) return 'M' + (order.id + 1);
  return (
    'B' +
    order.denom +
    '-' +
    order.targets.map((t) => t.flavor + ':' + (t.qty * order.denom) / unit).join(',')
  );
}
function decodeOrder(code) {
  code = code.trim().toUpperCase();
  if (/^M\d{1,2}$/.test(code)) return levels[Number(code.slice(1)) - 1];
  if (!/^B\d{1,2}-[0-5]:\d{1,2}(,[0-5]:\d{1,2}){1,5}$/.test(code)) return;
  const [head, list] = code.split('-'),
    denom = Number(head.slice(1));
  if (!moulds.includes(denom)) return;
  const targets = list.split(',').map((pair) => {
    const [flavor, n] = pair.split(':').map(Number);
    return { flavor, qty: (n * unit) / denom };
  });
  if (
    new Set(targets.map((t) => t.flavor)).size !== targets.length ||
    targets.some((t) => !t.qty) ||
    amount(targets) !== unit
  )
    return;
  return {
    targets,
    denom,
    shape: 'round',
    zone: 5,
    allowed: moulds,
    text: 'Quan sát bánh mẫu và ghép đúng từng vị!',
  };
}
