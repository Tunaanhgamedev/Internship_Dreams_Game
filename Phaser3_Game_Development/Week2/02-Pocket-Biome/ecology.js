'use strict';
const biomes = [
  ['Đồng cỏ ôn đới', '#95cb53', '#529e49', '#bc8050', 1, 'Đồng cỏ có nắng, cây cần nước từ suối.'],
  ['Rừng ngập mặn ven biển', '#74bf83', '#298363', '#9b7354', 2, 'Cây ngập mặn bám bùn, cần bờ nước.'],
  ['Hồ nước ngọt', '#aaca60', '#5eaa53', '#b68f64', 2, 'Cây ven hồ và cá cần dòng nước sạch.'],
  [
    'Rừng nhiệt đới mưa nhiều',
    '#5cc36b',
    '#168658',
    '#ad6946',
    3,
    'Mưa thường xuyên giúp rừng xanh quanh năm.',
  ],
  ['Ốc đảo sa mạc', '#f7d278', '#b7bd58', '#cf8246', 0, 'Nắng nóng làm nước bốc hơi nhanh.'],
  ['Vùng lãnh nguyên tuyết', '#e2f6fc', '#93c5ad', '#7b8ca4', 1, 'Ngày lạnh làm thực vật chậm lớn.'],
];
const weatherNames = ['Nắng', 'Mưa', 'Có mây', 'Tuyết'];
const types = ['Cỏ', 'Cây quả', 'Ong', 'Thỏ', 'Hươu', 'Cá', 'Cáo', 'Nấm', 'Cây rừng', 'Bướm'];
const roles = [
  'Sản xuất',
  'Sản xuất',
  'Thụ phấn',
  'Ăn thực vật',
  'Ăn thực vật',
  'Tiêu thụ',
  'Săn mồi',
  'Phân hủy',
  'Sản xuất',
  'Thụ phấn',
];
const natural = [
  'Dùng ánh sáng, nước và khí CO₂ để tạo chất hữu cơ.',
  'Hoa sau thụ phấn có thể tạo quả và hạt.',
  'Mang hạt phấn giữa các hoa khi tìm thức ăn.',
  'Ăn cây và chuyển năng lượng từ lá sang động vật.',
  'Góp phần phát tán hạt hoặc điều chỉnh lượng cây.',
  'Là một mắt xích trong lưới thức ăn dưới nước.',
  'Săn các con vật nhỏ, giúp điều hòa quần thể.',
  'Phân giải xác hữu cơ, trả chất dinh dưỡng về đất.',
  'Giữ đất bằng rễ, cung cấp chỗ trú cho nhiều loài.',
  'Bướm trưởng thành có thể chuyển phấn khi hút mật hoa.',
];
const facts = [
  [
    'Cỏ ba lá|Lá thường mọc thành nhóm ba lá chét.',
    'Táo tây|Hạt nằm trong lõi của quả.',
    'Ong mật|Sống theo đàn và dự trữ mật trong tổ.',
    'Thỏ châu Âu|Đào hang và thường kiếm ăn lúc chạng vạng.',
    'Hươu đỏ|Con đực thay gạc hằng năm.',
    'Cá chép|Dùng râu miệng dò tìm thức ăn ở đáy.',
    'Cáo đỏ|Dùng tai nhạy để định vị con mồi.',
    'Nấm mỡ|Lớn lên trên lớp mùn giàu hữu cơ.',
    'Thông Scots|Lá hình kim mọc từng đôi.',
  ],
  [
    'Cỏ bàng|Thân dài thường được dùng đan đệm.',
    'Bần chua|Rễ thở nhô lên khỏi lớp bùn.',
    'Ong khoái|Xây bánh tổ lớn ngoài trời.',
    'Thỏ đầm lầy|Bơi được và trú gần vùng đất ngập nước.',
    'Nai đầm lầy|Móng xòe giúp đi trên nền mềm.',
    'Cá thòi lòi|Dùng vây ngực để di chuyển trên bùn.',
    'Cầy giông|Kiếm ăn vào ban đêm.',
    'Nấm sò|Mọc thành cụm trên gỗ chết.',
    'Đước đôi|Rễ chống giúp cây đứng vững khi thủy triều lên.',
  ],
  [
    'Cỏ năn|Thân nhô khỏi mặt nước ở vùng đất ẩm.',
    'Sen hồng|Lá có bề mặt khó thấm nước.',
    'Ong nghệ đuôi trắng|Rung cơ cánh để lấy phấn ở một số hoa.',
    'Chuột xạ hương|Bơi giỏi và ăn nhiều cây thủy sinh.',
    'Nai sừng tấm|Có thể lặn xuống hái cây thủy sinh.',
    'Cá rô đồng|Có cơ quan hô hấp phụ để lấy khí trời.',
    'Rái cá Á Âu|Bàn chân có màng giúp bơi nhanh.',
    'Nấm tai mèo|Tai nấm mềm khi hút đủ nước.',
    'Liễu rủ|Cành mềm rủ dài sát bờ nước.',
  ],
  [
    'Dương xỉ tổ chim|Lá mọc vòng như chiếc tổ, sinh sản bằng bào tử.',
    'Xoài|Quả có một hạt lớn bên trong.',
    'Ong dú|Sống theo đàn và không có ngòi chích hữu hiệu.',
    'Thỏ vằn Sumatra|Bộ lông sọc giúp ngụy trang trong rừng.',
    'Mang đỏ|Phát tiếng kêu báo động giống tiếng sủa.',
    'Cá bảy màu|Cá mẹ sinh con thay vì đẻ trứng ra nước.',
    'Mèo báo|Hoạt động nhiều về đêm và leo cây giỏi.',
    'Nấm vân chi|Mũ nấm có các vòng màu xen kẽ.',
    'Sao đen|Quả có cánh xoay theo gió khi rơi.',
  ],
  [
    'Cỏ lạc đà|Lá hẹp làm giảm diện tích thoát hơi nước.',
    'Chà là|Quả mọc thành buồng lớn bên dưới tán.',
    'Ong thợ mộc|Đục lỗ trong thân gỗ để làm tổ.',
    'Thỏ tai đen|Đôi tai lớn giúp cơ thể tỏa nhiệt.',
    'Linh dương sừng kiếm|Có thể chịu khát lâu nhờ tiết kiệm nước.',
    'Cá sóc sa mạc|Sống trong các vũng nước nhỏ giữa vùng khô hạn.',
    'Cáo tai to sa mạc|Tai lớn giúp nghe và tản nhiệt.',
    'Nấm mực bờm sư tử|Mũ già hóa lỏng thành chất sẫm màu.',
    'Keo dù|Tán xòe rộng tạo bóng mát cho đất.',
  ],
  [
    'Cỏ bông|Cụm lông trắng giúp hạt phát tán nhờ gió.',
    'Mâm xôi Bắc Cực|Quả chín chuyển màu vàng cam.',
    'Ong nghệ Bắc Cực|Cơ thể nhiều lông giúp giữ nhiệt.',
    'Thỏ Bắc Cực|Tai ngắn hạn chế mất nhiệt.',
    'Tuần lộc|Móng rộng giúp đi trên tuyết.',
    'Cá hồi Bắc Cực|Ưa nước lạnh và giàu ôxy.',
    'Cáo Bắc Cực|Lông dày cả dưới lòng bàn chân.',
    'Nấm phễu tuyết|Phân giải tàn dư thực vật khi điều kiện thích hợp.',
    'Liễu Bắc Cực|Mọc thấp sát mặt đất để tránh gió.',
  ],
];
const butterflies = [
  'Bướm cải trắng|Ấu trùng thường ăn lá cây họ cải.',
  'Bướm hổ xanh|Những đốm xanh nhạt nổi bật trên nền cánh sẫm.',
  'Bướm chanh|Sâu non thường ăn lá cam, chanh.',
  'Bướm xanh Morpho|Vảy cánh phản chiếu ánh sáng tạo sắc xanh óng.',
  'Bướm phấn vàng|Khi đậu, cánh khép lại giống một chiếc lá.',
  'Bướm phấn Bắc Cực|Chỉ hoạt động trong mùa ấm ngắn ngủi.',
];
facts.forEach((group, z) => group.push(butterflies[z]));
const coords = [];
for (let q = -3; q <= 3; q++)
  for (let r = -3; r <= 3; r++) {
    const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
    if (ring <= 3) coords.push({ q, r, ring, x: Math.sqrt(3) * (q + r / 2), z: 1.5 * r });
  }
coords.sort((a, b) => a.ring - b.ring);
function dist(a, b) {
  return Math.max(Math.abs(a.q - b.q), Math.abs(a.r - b.r), Math.abs(a.q + a.r - b.q - b.r));
}
const lookup = new WeakMap();
function nearby(s, c, n = 1) {
  let index = lookup.get(s.cells);
  if (!index || index.size !== s.cells.length) {
    index = new Map(s.cells.map((v) => [v.q + ',' + v.r, v]));
    lookup.set(s.cells, index);
  }
  const result = [];
  for (let q = -n; q <= n; q++)
    for (let r = Math.max(-n, -q - n); r <= Math.min(n, -q + n); r++) {
      if (!q && !r) continue;
      const v = index.get(c.q + q + ',' + (c.r + r));
      if (v) result.push(v);
    }
  return result;
}
function expand(s) {
  const ring = s.cells.at(-1).ring + 1;
  for (let q = -ring; q <= ring; q++)
    for (let r = -ring; r <= ring; r++) {
      if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) === ring)
        s.cells.push(tile({ q, r, ring, x: Math.sqrt(3) * (q + r / 2), z: 1.5 * r }));
    }
}
function tile(pos) {
  return { ...pos, kind: 'land', sp: -1, age: 0, dry: 0, litter: false, food: 0, hunger: 0 };
}
function height(c) {
  return (
    0.12 * (c.r + 6) * -1 +
    0.8 +
    (c.kind === 'hill' ? 0.75 : c.kind === 'water' ? -0.17 : c.kind === 'forest' ? 0.1 : 0)
  );
}
function setTerrain(c, kind) {
  Object.assign(c, {
    kind,
    sp: kind === 'forest' ? 8 : -1,
    age: kind === 'forest' ? 3 : 0,
    dry: 0,
    hunger: 0,
    food: 0,
  });
}
function plant(c, sp, age = 0) {
  Object.assign(c, { sp, age, dry: 0, hunger: 0 });
}
function build(id, free = false) {
  const zone = Math.floor(id / 8),
    stage = id % 8;
  const s = {
    id,
    zone,
    stage,
    free,
    day: 0,
    weather: zone === 5 ? 2 : 0,
    cells: coords.slice(0, 37).map(tile),
    balance: 0,
    births: 0,
    compost: 0,
    pollinated: 0,
  };
  const at = (q, r) => s.cells.find((c) => c.q === q && c.r === r);
  for (const [q, r] of [
    [-1, -2],
    [1, -3],
    [2, -3],
  ])
    setTerrain(at(q, r), 'hill');
  for (const [q, r] of [
    [-2, 0],
    [-2, 1],
    [-1, -1],
    [1, -2],
    [3, -2],
    [2, 0],
    [-3, 2],
  ])
    setTerrain(at(q, r), 'forest');
  for (const [q, r] of [
    [0, -2],
    [0, -1],
    [0, 0],
    [-1, 1],
    [-1, 2],
    [-2, 3],
  ])
    setTerrain(at(q, r), 'water');
  if (zone === 2 || zone === 1)
    for (const [q, r] of [
      [1, 0],
      [0, 1],
      [-1, 0],
    ])
      setTerrain(at(q, r), 'water');
  if (zone === 4 && stage !== 0) setTerrain(at(-2, 3), 'land');
  for (const [q, r, k] of [
    [-2, 2, 0],
    [1, 1, 0],
    [1, -1, 1],
    [2, -1, 0],
    [0, 2, 3],
    [-1, 2, 5],
    [2, 1, 1],
  ]) {
    const c = at(q, r);
    if (c.kind !== 'water' || k === 5) plant(c, k, 3);
  }
  if (stage === 0 && !free) {
    setTerrain(at(0, 0), 'land');
    if (zone === 1 || zone === 2) setTerrain(at(-1, 0), 'land');
  }
  if (stage === 5 || stage === 7) {
    const available = s.cells.filter((c) => c.kind === 'land' && c.sp < 0);
    const reserved = new Set();
    let placed = 0;
    for (const c of available) {
      if (reserved.has(c)) continue;
      const spot = nearby(s, c).find((v) => available.includes(v) && !v.litter && !reserved.has(v));
      if (!spot) continue;
      reserved.add(spot);
      c.litter = true;
      if (++placed === 4) break;
    }
  }
  if (stage === 6) {
    plant(at(0, 3), 6, 2);
    plant(at(-3, 3), 6, 2);
  }
  return s;
}
function wet(s, c) {
  if (c.kind === 'water' || s.weather === 1 || c.food > 0) return true;
  const reach = s.zone === 4 ? 1 : 2;
  return nearby(s, c, reach).some(
    (v) => v.kind === 'water' && !v.litter && height(v) <= height(c) + 0.22,
  );
}
function flow(s) {
  const paths = new Map();
  function chain(c) {
    if (paths.has(c)) return paths.get(c);
    const next = nearby(s, c).filter(
      (v) => v.kind === 'water' && !v.litter && height(v) < height(c) - 0.01,
    );
    const result = 1 + Math.max(0, ...next.map(chain));
    paths.set(c, result);
    return result;
  }
  return Math.max(0, ...s.cells.filter((c) => c.kind === 'water' && !c.litter).map(chain));
}
const isPlant = (k) => [0, 1, 8].includes(k);
const isAnimal = (k) => (k >= 2 && k <= 6) || k === 9;
function prey(k, zone) {
  if (k === 6) return zone === 2 ? [5] : [3];
  return k === 2 || k === 9 ? [1] : k === 5 ? [0, 8] : [0, 1, 8];
}
function source(s, c) {
  const options = prey(c.sp, s.zone);
  return nearby(s, c, c.sp === 2 || c.sp === 9 ? 3 : 2)
    .filter((v) => options.includes(v.sp) && v.age >= 1 && !v.litter && !v.dry)
    .sort((a, b) => dist(c, a) - dist(c, b))[0];
}
function metrics(s) {
  const count = (k) => s.cells.filter((c) => c.sp === k).length;
  const healthy = s.cells.filter((c) => isPlant(c.sp) && c.age >= 2 && !c.dry && !c.litter).length;
  const dry = s.cells.filter((c) => isPlant(c.sp) && c.dry > 0).length;
  const waste = s.cells.filter((c) => c.litter).length;
  const missing = s.cells.filter((c) => isAnimal(c.sp) && !source(s, c)).length;
  const diversity = new Set(s.cells.map((c) => c.sp).filter((k) => k >= 0)).size;
  const excess = count(6) * 2 > count(s.zone === 2 ? 5 : 3);
  const water = s.cells.filter((c) => c.kind === 'water' && !c.litter).length;
  return {
    count,
    healthy,
    dry,
    waste,
    missing,
    diversity,
    excess,
    water,
    animals: s.cells.filter((c) => isAnimal(c.sp)).length,
  };
}
function place(s, c, tool) {
  if (tool === 'clean') {
    if (c.litter) c.litter = false;
    else if (c.sp !== -1) {
      plant(c, -1);
      if (c.kind === 'forest') c.kind = 'land';
    } else setTerrain(c, 'land');
    return;
  }
  if (c.litter) return 'Hãy dọn rác trên ô này trước.';
  if (['hill', 'land', 'forest', 'water'].includes(tool)) {
    if (isAnimal(c.sp)) return 'Hãy di dời con vật bằng công cụ Thu dọn trước.';
    setTerrain(c, tool);
    return;
  }
  const k = Number(tool);
  if (c.sp >= 0) return 'Ô đã có sinh vật. Chọn ô trống hoặc dùng Thu dọn.';
  if (c.kind === 'hill' || (k === 5) !== (c.kind === 'water'))
    return k === 5 ? 'Cá cần ô suối sạch.' : 'Chọn một ô đất trống.';
  if (!s.free && isAnimal(k) && !source(s, { ...c, sp: k }))
    return (
      'Cần thức ăn gần đây: ' +
      prey(k, s.zone)
        .map((v) => facts[s.zone][v].split('|')[0])
        .join(', ') +
      '.'
    );
  plant(c, k, isAnimal(k) ? 1 : 0);
}
function advance(s, moves = []) {
  s.day++;
  if (!s.free)
    s.weather =
      s.zone === 5 ? (s.day % 3 ? 2 : 3) : s.day % 5 === 0 || (s.zone === 3 && s.day % 2 === 0) ? 1 : 0;
  for (const c of s.cells) {
    if (c.sp === 7) {
      const debris = nearby(s, c).find((v) => v.litter);
      if (debris) {
        debris.litter = false;
        s.compost++;
      }
      nearby(s, c).forEach((v) => (v.food = 3));
      c.age++;
    }
    if (isPlant(c.sp)) {
      if (!wet(s, c) || c.litter) {
        c.dry++;
        if (c.dry >= 4) {
          plant(c, -1);
          c.litter = true;
          if (c.kind === 'forest') c.kind = 'land';
        }
      } else {
        c.dry = 0;
        if (s.weather !== 3) c.age = Math.min(5, c.age + 1);
      }
    }
    c.food = Math.max(0, c.food - 1);
  }
  const animals = s.cells.filter((c) => isAnimal(c.sp));
  for (const c of animals) {
    if (!isAnimal(c.sp)) continue;
    const meal = source(s, c);
    if (!meal || c.litter) {
      if (++c.hunger >= 3) {
        plant(c, -1);
        c.litter = true;
      }
      continue;
    }
    c.hunger = 0;
    c.age++;
    if (c.sp === 2 || c.sp === 9) {
      s.pollinated++;
      meal.age = Math.min(5, meal.age + 1);
    }
    if (c.sp === 6 && s.day % 3 === 0) plant(meal, -1);
    if ([3, 4].includes(c.sp) && meal.age > 2) meal.age--;
    const valid = (v) =>
      v.sp === -1 && !v.litter && v.kind === (c.sp === 5 ? 'water' : 'land') && dist(v, meal) <= 2;
    const dest = nearby(s, c)
      .filter(valid)
      .sort((a, b) => dist(a, meal) - dist(b, meal))[0];
    if (!dest) continue;
    const baby = c.age % 3 === 0 && s.cells.filter((v) => v.sp === c.sp).length < 5 && c.sp !== 6;
    moves.push({ from: c, to: dest });
    plant(dest, c.sp, c.age);
    if (baby) {
      plant(c, c.sp, 1);
      s.births++;
    } else plant(c, -1);
  }
  const m = metrics(s);
  s.balance =
    m.diversity >= 5 && !m.excess && !m.waste && !m.missing && m.healthy >= 4 ? s.balance + 1 : 0;
}
const goals = [
  'Nối dòng suối',
  'Ươm mầm xanh',
  'Mùa hoa nở',
  'Đàn con đầu tiên',
  'Sự sống dưới nước',
  'Tái chế tự nhiên',
  'Cân bằng săn mồi',
  'Đảo xanh bền vững',
];
function objective(s) {
  const m = metrics(s),
    z = s.zone;
  const spec = (k) => facts[z][k].split('|')[0];
  const tasks = [
    ['Nối các ô suối từ cao xuống thấp.', flow(s), 6],
    [
      'Trồng thêm ' + spec(1).toLowerCase() + ' gần nước, chăm đến khi lớn.',
      s.cells.filter((c) => c.sp === 1 && c.age >= 2 && !c.dry).length,
      3 + (z % 3),
    ],
    ['Đặt ' + spec(2).toLowerCase() + ' hoặc bướm gần cây quả để thụ phấn.', s.pollinated, 2 + (z % 3)],
    ['Cho thú ăn đủ và chừa chỗ cho con non.', s.births, 1 + (z % 2)],
    [
      'Thả ' + spec(5).toLowerCase() + ' gần cây ven suối để kiếm ăn.',
      s.cells.filter((c) => c.sp === 5 && source(s, c) && c.age >= 2).length,
      2 + (z % 2),
    ],
    ['Đặt nấm cạnh rác hữu cơ để phân hủy.', s.compost, 3 + (z % 2)],
    [
      'Duy trì ít nhất 1 thú săn mồi, 2 con mồi mỗi thú và đủ thức ăn.',
      !m.excess && m.count(6) > 0 && !m.missing ? m.count(z === 2 ? 5 : 3) : 0,
      2 + (z % 2),
    ],
    [
      'Giữ 5 loài, 4 cây khỏe, đủ thức ăn, sạch rác và cân bằng liên tiếp.',
      s.balance,
      2 + Math.floor(z / 2),
    ],
  ];
  return tasks[s.stage];
}
function passed(s) {
  const [, n, target] = objective(s);
  return !s.free && s.day > 0 && n >= target;
}
