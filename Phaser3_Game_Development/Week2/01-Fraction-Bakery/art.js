'use strict';
const tau = 2 * Math.PI;
const boardX = 353,
  boardY = 432;
let ctx,
  texture,
  faces = [];
function path(points) {
  const p = new Path2D();
  points.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
  p.closePath();
  return p;
}
function fill(p, color, line, width = 2) {
  ctx.fillStyle = color;
  ctx.fill(p);
  if (line) {
    ctx.lineWidth = width;
    ctx.strokeStyle = line;
    ctx.stroke(p);
  }
}
function oval(x, y, w, h, color, line) {
  const p = new Path2D();
  p.ellipse(x, y, w, h, 0, 0, tau);
  fill(p, color, line);
}
function rect(x, y, w, h, r, color, line) {
  const p = new Path2D();
  p.roundRect(x, y, w, h, r);
  fill(p, color, line);
}
function label(text, x, y, size, color) {
  ctx.font = '900 ' + size + 'px Nunito, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}
function tint(color, k) {
  const n = parseInt(color.slice(1), 16);
  return 'rgb(' + [n >> 16, (n >> 8) & 255, n & 255].map((c) => Math.round(c * k)).join(',') + ')';
}
// Equal sectors or strips in the horizontal plane, extruded along the vertical axis.
function geometry(shape, d, i) {
  const a = (i * tau) / d - Math.PI / 2,
    b = a + tau / d;
  if (shape === 'round') {
    const edge = Array.from({ length: 48 / d + 1 }, (_, j) => [
      Math.cos(a + (j * tau) / 48),
      Math.sin(a + (j * tau) / 48),
    ]);
    return {
      vertices: d === 1 ? edge : [[0, 0], ...edge],
      center: [Math.cos((a + b) / 2) * 0.65, Math.sin((a + b) / 2) * 0.65],
    };
  }
  const rows = shape === 'bar' ? 1 : [4, 6, 8, 12].includes(d) ? 2 : 1,
    cols = d / rows;
  const w = shape === 'bar' ? 1.1 : 0.82,
    h = shape === 'bar' ? 0.55 : 0.82;
  const x = (2 * w * (i % cols)) / cols - w,
    y = (2 * h * Math.floor(i / cols)) / rows - h;
  const dx = (2 * w) / cols,
    dy = (2 * h) / rows;
  return {
    vertices: [
      [x, y],
      [x + dx, y],
      [x + dx, y + dy],
      [x, y + dy],
    ],
    center: [x + dx / 2, y + dy / 2],
  };
}
function garnish(x, y, f, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  oval(0, 5, 18, 9, '#87372642');
  oval(0, 0, 16, 10, '#fff2c9');
  oval(-2, -4, 13, 9, '#fffdf0');
  if (f === 0) {
    fill(
      path([
        [-12, -14],
        [-7, -23],
        [4, -25],
        [12, -17],
        [10, -9],
        [1, 0],
        [-9, -6],
      ]),
      '#e92e43',
    );
    fill(
      path([
        [-12, -14],
        [-7, -23],
        [2, -21],
        [-3, -7],
        [-8, -6],
      ]),
      '#ff6062',
    );
    for (const [u, v] of [
      [-6, -14],
      [2, -9],
      [5, -16],
    ])
      oval(u, v, 1.4, 2, '#ffe798');
    fill(
      path([
        [-12, -23],
        [-4, -23],
        [-1, -30],
        [3, -24],
        [12, -26],
        [6, -20],
        [0, -18],
      ]),
      '#368456',
    );
  } else {
    oval(0, -12, 10, 10, tint(colors[f], 0.84));
    oval(-3, -16, 4, 3, '#fff8');
  }
  ctx.restore();
}
function cake(shape, d, i, f, x, y, r, gap = 0, outline = false, interactive = false) {
  const { vertices, center } = geometry(shape, d, i);
  const color = colors[f],
    height = r * 0.34;
  function project([u, v], z = 0) {
    return [x + r * u + gap * center[0], y + r * 0.62 * v + gap * center[1] * 0.62 + z];
  }
  const top = path(vertices.map((v) => project(v)));
  const hit = new Path2D();
  const layers = [
    [0, 0.2, color],
    [0.2, 0.33, '#fff1cd'],
    [0.33, 0.57, '#efb66a'],
    [0.57, 0.7, color],
    [0.7, 0.8, '#fff1cf'],
    [0.8, 1, '#dc8d49'],
  ];
  vertices.forEach((v, j) => {
    const next = vertices[(j + 1) % vertices.length];
    if (next[0] >= v[0]) return;
    const light = 0.91 - (0.14 * (v[0] + next[0])) / 2;
    for (const [lo, hi, c] of layers) {
      const side = path([
        project(v, lo * height),
        project(next, lo * height),
        project(next, hi * height),
        project(v, hi * height),
      ]);
      const shade = tint(c, light);
      fill(side, shade, shade, 1);
      hit.addPath(side);
    }
  });
  fill(top, color, outline ? '#fffde6' : '#ffdabc', outline ? 4 : 2);
  ctx.save();
  ctx.clip(top);
  const light = ctx.createLinearGradient(x - r, y - r * 0.6, x + r, y + r * 0.5);
  light.addColorStop(0, '#fff8');
  light.addColorStop(1, '#fff0');
  fill(top, light);
  for (let k = 0; k < 40; k++) {
    const a = k * 2.4,
      rad = r * (0.17 + (0.76 * (k % 13)) / 13);
    oval(
      x + rad * Math.cos(a),
      y + 0.62 * rad * Math.sin(a),
      r * 0.014,
      r * 0.01,
      k % 2 ? '#fff9' : '#81372155',
    );
  }
  ctx.restore();
  if (shape === 'round') {
    const n = d === 1 ? 8 : Math.max(1, Math.floor(8 / d));
    for (let j = 0; j < n; j++) {
      const a = ((i + (j + 0.5) / n) * tau) / d - Math.PI / 2;
      garnish(...project([0.77 * Math.cos(a), 0.77 * Math.sin(a)]), f, r / 156);
    }
  } else garnish(...project(center), f, r / Math.max(156, d * 20));
  if (d > 1 && r > 95) {
    const [u, v] = center;
    const position = shape === 'round' ? [u * 0.67, v * 0.67] : [u, v + 0.15];
    label(symbols[f], ...project(position, 0.04 * r), 17, '#572921');
  }
  if (interactive) faces.push({ i, hit, top });
}
function render() {
  if (!texture) return;
  ctx.clearRect(0, 0, 1280, 760);
  faces = [];
  ctx.lineJoin = 'round';
  const x = boardX,
    y = boardY;
  oval(x + 6, 501, 244, 120, '#8b401735');
  oval(x, 490, 238, 119, '#367c70');
  oval(x, 480, 238, 119, '#a9e1cd', '#fff6cd');
  oval(x, 478, 212, 106, '#fff8dc', '#63b69c');
  oval(x, 485, 186, 94, '#b75d322f');
  const count = cut ? denom : 1;
  const orderIndices = Array.from({ length: count }, (_, i) => i).sort(
    (a, b) => geometry(order.shape, count, a).center[1] - geometry(order.shape, count, b).center[1],
  );
  for (const i of orderIndices) {
    if (!used.includes(i) && drag?.i !== i)
      cake(order.shape, count, i, flavor, x, y, 167, cut ? 8 : 0, cut, true);
  }
  if ((!cut && (hint || preview)) || (cut && hint === 1)) {
    ctx.save();
    ctx.setLineDash([9, 6]);
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 3;
    for (let i = 0; i < denom; i++) {
      ctx.stroke(
        path(geometry(order.shape, denom, i).vertices.map(([u, v]) => [x + 167 * u, y + 104 * v])),
      );
    }
    ctx.restore();
  }
  if (swipe) {
    ctx.beginPath();
    ctx.moveTo(swipe.x, swipe.y);
    ctx.lineTo(swipe.toX, swipe.toY);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#fff5b3';
    ctx.stroke();
  }
  // One box per whole. A second compartment opens for mixed numbers.
  const two = amount(order.targets) > unit || amount(pieces) > unit;
  const xs = two ? [835, 1075] : [955];
  for (const [k, cx] of xs.entries()) {
    const w = two ? 112 : 193;
    rect(cx - w, 403, w * 2, 188, 21, '#9d553742');
    rect(cx - w, 394, w * 2, 187, 21, '#bb6b43');
    rect(cx - w, 382, w * 2, 181, 21, '#f6c78e', '#fff0c6');
    rect(cx - w + 11, 394, w * 2 - 22, 155, 16, '#fff6df', '#cf9866');
    ctx.setLineDash([7, 5]);
    oval(cx, 476, two ? 96 : 132, two ? 58 : 66, '#ffe9ca', '#d79764');
    ctx.setLineDash([]);
    if (amount(pieces) <= k * unit) label('Thả bánh vào đây', cx, 483, two ? 17 : 20, '#9b603b');
    label('Hộp ' + (k + 1) + '  •  1 đơn vị', cx, 576, 16, 'white');
  }
  // Split a slice only at a box boundary. Paint every base before the top faces.
  const portions = [];
  const r = two ? 88 : 111;
  let offset = 0;
  for (const piece of pieces) {
    let left = piece.qty;
    while (left > 0) {
      const cx = xs[Math.floor(offset / unit)];
      const first = offset % unit;
      const count = Math.min(left, unit - first);
      const angle = (step) => (step * tau) / unit - Math.PI / 2;
      const points = [[cx, 466]];
      for (let j = 0; j <= count * 3; j++) {
        const a = angle(first + j / 3);
        points.push([cx + r * Math.cos(a), 466 + r * 0.61 * Math.sin(a)]);
      }
      portions.push({ points, cx, mid: angle(first + count / 2), flavor: piece.flavor });
      left -= count;
      offset += count;
    }
  }
  for (const h of [16, 9, 0]) {
    for (const part of portions) {
      const face = path(part.points.map(([u, v]) => [u, v + h]));
      fill(face, h === 16 ? '#cb8044' : h ? '#ffe2a6' : colors[part.flavor], h ? null : '#fff8d8', 2);
    }
  }
  for (const { flavor, cx, mid } of portions) {
    label(symbols[flavor], cx + r * 0.7 * Math.cos(mid), 471 + r * 0.43 * Math.sin(mid), 16, '#50281d');
  }
  if (drag) {
    const center = geometry(order.shape, denom, drag.i).center;
    cake(
      order.shape,
      denom,
      drag.i,
      flavor,
      drag.x - center[0] * 125,
      drag.y - center[1] * 78,
      125,
      0,
      true,
    );
  }
  texture.refresh();
}
