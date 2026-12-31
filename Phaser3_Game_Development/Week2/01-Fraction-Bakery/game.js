'use strict';
const $ = (id) => document.getElementById(id);
const key = 'edu-lowpoly.v1';
let profile = {};
try {
  profile = JSON.parse(localStorage.getItem(key)) || {};
} catch {}
const saveData = (profile.bakery ??= { wins: [], stats: {}, current: 0, decor: 0 });
profile.badges ??= [];
profile.notes ??= [];
profile.competencies ??= {};
const guests = ['Gấu Nâu', 'Cáo Cam', 'Nhím Xanh'];
const decorations = ['', '🌻', '🪴', '🎈', '🏆', '🌈'];
let order,
  denom,
  flavor,
  pieces = [],
  used = [],
  cut = false,
  preview = false,
  drag,
  swipe,
  hint = 0;
let history = [],
  messageTimer,
  demoTimer,
  team = null,
  bookPage = 0,
  won = false;
let sound,
  track = 0;
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(profile));
  } catch {
    notice('Trình duyệt đang chặn lưu tiến độ.');
  }
}
function resize() {
  const s = Math.min(innerWidth / 1280, innerHeight / 760);
  $('app').style.transform = 'scale(' + s + ')';
  $('app').style.left = (innerWidth - s * 1280) / 2 + 'px';
  $('app').style.top = (innerHeight - s * 760) / 2 + 'px';
}
resize();
window.addEventListener('resize', resize);
function notice(text) {
  clearTimeout(messageTimer);
  $('notice').textContent = text;
  messageTimer = setTimeout(() => ($('notice').textContent = ''), 2900);
}
function tone(hz, duration = 0.4, volume = 0.12, type = 'sine', delay = 0) {
  if (!sound || saveData.muted) return;
  const osc = sound.createOscillator(),
    gain = sound.createGain(),
    start = sound.currentTime + delay;
  osc.type = type;
  osc.frequency.value = hz;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(sound.destination);
  osc.start(start);
  osc.stop(start + duration);
}
function audio() {
  if (!window.AudioContext) return;
  if (!sound) {
    sound = new AudioContext();
    const song = [
      196, 294, 392, 494, 587, 494, 392, 294, 165, 247, 330, 392, 494, 392, 330, 247, 131, 196, 330, 392,
      523, 392, 330, 196, 147, 220, 294, 370, 440, 370, 294, 220,
    ];
    setInterval(() => {
      if (!document.hidden && !saveData.quiet) {
        const f = song[track++ % song.length];
        tone(f, 1.15, 0.052, 'triangle');
        tone(f * 2, 0.45, 0.012);
      }
    }, 365);
  }
  if (sound.state === 'suspended') sound.resume();
}
document.addEventListener('pointerdown', audio);
function sliceSound() {
  if (!sound || saveData.muted) return;
  const buffer = sound.createBuffer(1, Math.floor(sound.sampleRate * 0.17), sound.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < channel.length; i++)
    channel[i] = (Math.random() - 0.5) * 0.34 * (1 - i / channel.length) ** 3;
  const noise = sound.createBufferSource();
  noise.buffer = buffer;
  noise.connect(sound.destination);
  noise.start();
  tone(175, 0.18, 0.18, 'triangle', 0.08);
}
function recipePie(parts, d) {
  let angle = 0;
  const wedges = parts.map((f) => {
    const start = angle;
    angle += 360 / d;
    return colors[f] + ' ' + start + 'deg ' + angle + 'deg';
  });
  if (angle < 359.99) wedges.push('#fff6de ' + angle + 'deg 360deg');
  const grid =
    'repeating-conic-gradient(transparent 0deg ' +
    (360 / d - 2) +
    'deg,#72472a ' +
    (360 / d - 2) +
    'deg ' +
    360 / d +
    'deg)';
  const labels = parts.map((f, i) => {
    const rad = ((i + 0.5) * Math.PI * 2) / d;
    return (
      '<b style="left:' +
      (50 + 35 * Math.sin(rad)) +
      '%;top:' +
      (50 - 35 * Math.cos(rad)) +
      '%">' +
      symbols[f] +
      '</b>'
    );
  });
  return (
    '<span class="recipe" style="background:' +
    grid +
    ',conic-gradient(' +
    wedges.join(',') +
    ')">' +
    labels.join('') +
    '</span>'
  );
}
function pie(n, d, color = '#ffae43') {
  const stops =
    'repeating-conic-gradient(transparent 0deg ' +
    (360 / d - 3) +
    'deg,#98582e ' +
    (360 / d - 3) +
    'deg ' +
    360 / d +
    'deg)';
  return (
    '<span class="pie" style="background:' +
    stops +
    ',conic-gradient(' +
    color +
    ' ' +
    (n / d) * 100 +
    '%,#fff4cf 0)"></span>'
  );
}
function button(action, title, cls = '') {
  return '<button data-act="' + action + '" class="' + cls + '">' + title + '</button>';
}
function row(...contents) {
  return '<div class="row">' + contents.join('') + '</div>';
}
function grid(...contents) {
  return '<div class="grid">' + contents.join('') + '</div>';
}
function closePanel() {
  $('modal').close();
  $('panel').replaceChildren();
  $('app').classList.remove('dim');
}
function show(title, content, closable = true) {
  clearInterval(demoTimer);
  drag = swipe = null;
  render();
  $('panel').innerHTML =
    (closable ? button('close', '×', 'close') : '') + '<h2>' + title + '</h2>' + content;
  $('app').classList.add('dim');
  $('modal').show();
  $('modal').scrollTop = 0;
}
function start(o) {
  clearInterval(demoTimer);
  closePanel();
  order = o;
  flavor = o.targets[0].flavor;
  denom = 2;
  cut = preview = won = false;
  pieces = [];
  used = [];
  history = [];
  drag = swipe = null;
  hint = 0;
  $('notice').textContent = '';
  if (!team && o.id !== undefined) {
    saveData.current = o.id;
    save();
  }
  update();
}
function update() {
  const o = order,
    customer = (o.id || 0) % 3;
  $('guest').style.backgroundPositionX = customer * 50 + '%';
  $('order').classList.toggle('custom', o.zone === 5);
  $('who').textContent = team
    ? 'Đội ' + (team.turn + 1) + ' • Lượt ' + (team.round + 1) + '/3'
    : guests[customer] + ' đặt bánh';
  $('question').textContent = o.text
    .replace('vị đầu', flavors[o.targets[0].flavor].toLowerCase())
    .replace('vị sau', flavors[o.targets[1]?.flavor]?.toLowerCase() || '');
  $('sample').innerHTML = o.targets
    .map((t) => {
      const visual = o.zone === 0 || o.zone === 1 || o.zone === 5 || hint > 0;
      const parts = o.zone === 1 && !hint ? Number(o.text.match(/\/(\d+)/)[1]) : o.denom;
      return (
        (visual ? pie((t.qty * parts) / 24, parts, colors[t.flavor]) : '') +
        symbols[t.flavor] +
        ' ' +
        flavors[t.flavor]
      );
    })
    .join(' + ');
  if (o.zone === 5) {
    const slices = o.targets.flatMap((t) => Array((t.qty * o.denom) / unit).fill(t.flavor));
    $('sample').innerHTML =
      recipePie(slices, o.denom) +
      '<span>' +
      o.targets.map((t) => symbols[t.flavor] + ' ' + flavors[t.flavor]).join(' · ') +
      '</span>';
  }
  $('level').textContent =
    o.id === undefined ? 'Tự do • Đố bạn' : 'Màn ' + (o.id + 1) + '  ·  ' + zones[o.zone] + '  ▾';
  $('score').textContent = '⭐ ' + saveData.wins.length;
  $('decor').textContent = decorations[saveData.decor];
  $('flavors').classList.toggle('many', o.targets.length > 4);
  $('flavors').innerHTML = o.targets
    .map((t) =>
      button(
        'flavor:' + t.flavor,
        symbols[t.flavor] + ' ' + flavors[t.flavor],
        flavor === t.flavor ? 'selected' : '',
      ),
    )
    .join('');
  $('moulds').innerHTML = moulds
    .map((d) => button('mould:' + d, pie(1, d) + d, d === denom ? 'selected' : ''))
    .join('');
  const total = amount(pieces);
  let bars = '';
  for (let offset = 0; offset < Math.max(24, total, amount(o.targets)); offset += 24) {
    let pos = 0;
    bars +=
      '<div class="track">' +
      pieces
        .map((p) => {
          const length = Math.max(0, Math.min(pos + p.qty, offset + 24) - Math.max(pos, offset));
          pos += p.qty;
          return (
            '<i style="width:' + (length / 24) * 100 + '%;background:' + colors[p.flavor] + '"></i>'
          );
        })
        .join('') +
      '</div>';
  }
  $('meter').innerHTML =
    '<div>Trong hộp <b style="float:right">' + fraction(total) + ' bánh</b></div>' + bars;
  $('guide').textContent = cut
    ? 'Kéo lát bánh vào hộp hoặc chạm vào lát để xếp.'
    : 'Chọn khuôn bên dưới rồi kéo một đường qua bánh.';
  if (used.length === denom)
    $('guide').textContent = 'Chọn vị hoặc khuôn để lấy bánh mới • Giao khi đã đủ.';
  $('app').classList.toggle('large', !!saveData.large);

  render();
}
function snapshot() {
  history.push({ denom, flavor, cut, used: [...used], pieces: [...pieces] });
}
function undo() {
  const prev = history.pop();
  if (!prev) return notice('Chưa có thao tác để hoàn tác.');
  ({ denom, flavor, cut, used, pieces } = prev);
  preview = !cut;
  update();
}
function choose(d, f) {
  snapshot();
  denom = d;
  flavor = f;
  cut = false;
  used = [];
  preview = true;
  drag = swipe = null;
  update();
}
function celebrate() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const scene = game.scene.scenes[0];
  for (let i = 0; i < 18; i++) {
    const star = scene.add.star(955, 470, 5, 5, 13, i % 2 ? 0xffda44 : 0xfff4c2);
    scene.tweens.add({
      targets: star,
      x: 955 + 240 * Math.cos((i * tau) / 18),
      y: 465 + 160 * Math.sin((i * tau) / 18),
      angle: 150,
      alpha: 0,
      duration: 640,
      ease: 'Quad.easeOut',
      onComplete: () => star.destroy(),
    });
  }
}
function addSlice(i) {
  if (used.includes(i)) return;
  const qty = unit / denom;
  if (amount(pieces) + qty > 48) return notice('Hai hộp đã đầy. Hãy bớt lát bánh.');
  snapshot();
  used.push(i);
  pieces.push({ flavor, qty, d: denom });
  tone(420, 0.18);
  if (amount(pieces) % unit === 0) {
    celebrate();
    tone(880, 1);
    tone(1320, 1, 0.1, 'sine', 0.15);
  }
  update();
}
function hitAt(p) {
  return [...faces]
    .reverse()
    .find((face) => ctx.isPointInPath(face.top, p.x, p.y) || ctx.isPointInPath(face.hit, p.x, p.y));
}
function blocked() {
  return $('modal').open || won;
}
class Bakery extends Phaser.Scene {
  create() {
    texture = this.textures.createCanvas('counter', 1280, 760);
    ctx = texture.getContext();
    this.add.image(0, 0, 'counter').setOrigin(0);
    this.input.on('pointerdown', (p) => {
      if (blocked()) return;
      clearInterval(demoTimer);
      swipe = null;
      if (p.x > 700 && p.y > 385 && p.y < 595 && pieces.length) {
        undoPiece();
        return;
      }
      const hit = hitAt(p);
      if (cut && hit) drag = { i: hit.i, x: p.x, y: p.y, x0: p.x, y0: p.y };
      else if (!cut && p.x < 630 && p.y > 260) swipe = { x: p.x, y: p.y, toX: p.x, toY: p.y };
    });
    this.input.on('pointermove', (p) => {
      if (drag) {
        drag.x = p.x;
        drag.y = p.y;
        render();
      }
      if (swipe) {
        swipe.toX = p.x;
        swipe.toY = p.y;
        render();
      }
    });
    this.input.on('pointerup', (p) => {
      if (blocked()) return;
      if (drag) {
        const item = drag;
        drag = null;
        if (
          (p.x > 698 && p.x < 1215 && p.y > 350 && p.y < 610) ||
          Math.hypot(p.x - item.x0, p.y - item.y0) < 15
        )
          addSlice(item.i);
        render();
      }
      if (swipe) {
        const dx = p.x - swipe.x,
          dy = p.y - swipe.y;
        const t = Math.max(
          0,
          Math.min(1, ((boardX - swipe.x) * dx + (boardY - swipe.y) * dy) / (dx * dx + dy * dy || 1)),
        );
        const dist = Math.hypot(swipe.x + t * dx - boardX, (swipe.y + t * dy - boardY) * 1.5);
        swipe = null;
        if (Math.hypot(dx, dy) > 85 && dist < 110) doCut();
        else notice('Kéo qua giữa bánh để cắt nhé!');
        render();
      }
    });
    this.input.on('pointerupoutside', () => {
      drag = swipe = null;
      render();
    });
    render();
  }
}
function doCut() {
  snapshot();
  cut = true;
  sliceSound();
  update();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const scene = game.scene.scenes[0];
    const beam = scene.add.rectangle(boardX, boardY, 350, 4, 0xfff9bf);
    scene.tweens.add({
      targets: beam,
      scaleY: 3,
      alpha: 0,
      duration: 270,
      onComplete: () => beam.destroy(),
    });
  }
}
function undoPiece() {
  snapshot();
  const last = pieces.pop();
  if (last.d === denom && last.flavor === flavor && used.length) used.pop();
  update();
}
function giveHint() {
  hint = (hint % 3) + 1;
  if (hint === 1) {
    preview = true;
    notice('Đếm các phần bằng nhau theo nét đứt.');
  } else if (hint === 2) {
    notice('Thử dùng mẫu số ' + order.denom + ' để đếm các phần.');
  } else {
    const t = order.targets.find((t) => amount(pieces, t.flavor) < t.qty) || order.targets[0];
    choose(order.denom, t.flavor);
    let x = 160;
    clearInterval(demoTimer);
    demoTimer = setInterval(() => {
      swipe = { x: 160, y: boardY, toX: x, toY: boardY };
      x += 12;
      render();
      if (x > 545) {
        clearInterval(demoTimer);
        swipe = null;
        doCut();
      }
    }, 32);
    notice(
      'Mẫu • ' +
        flavors[t.flavor] +
        ' cần tổng cộng ' +
        (t.qty * order.denom) / unit +
        ' lát 1/' +
        order.denom +
        '.',
    );
  }
  update();
}
function comparison() {
  return order.targets
    .map((t) => {
      const got = amount(pieces, t.flavor);
      function portion(q) {
        const d = q % (unit / order.denom) === 0 ? order.denom : unit / gcd(q, unit);
        return (
          pie((Math.min(q, unit) * d) / unit, d, colors[t.flavor]) +
          (q > unit ? pie(((q - unit) * d) / unit, d, colors[t.flavor]) : '') +
          ' ' +
          fraction(q)
        );
      }
      const diff = got - t.qty;
      return (
        '<div class="card">' +
        symbols[t.flavor] +
        ' ' +
        flavors[t.flavor] +
        ' • ' +
        (diff === 0 ? 'Vừa đủ' : (diff > 0 ? 'Thừa ' : 'Thiếu ') + fraction(Math.abs(diff))) +
        row('<span>Cần</span>', portion(t.qty), '<span>Trong hộp</span>', portion(got)) +
        '</div>'
      );
    })
    .join('');
}
function recordResult(ok) {
  const stat = (saveData.stats[order.zone] ??= { attempts: 0, hits: 0 });
  stat.attempts++;
  if (ok) stat.hits++;
  profile.competencies.math = saveData.stats;
}
function deliver() {
  const ok = correct(order, pieces);
  const mixed = order.zone === 3 && amount(pieces) > 24;
  if (!ok || !mixed) recordResult(ok);
  if (!ok) {
    if (team) team.missed = true;
    save();
    const wrong = pieces.some((p) => !order.allowed.includes(p.d));
    show(
      'Cùng so sánh hai phần bánh',
      comparison() +
        (wrong ? '<p>Dùng đúng khuôn ' + order.denom + ' phần cho đơn này nhé.</p>' : '') +
        row(button('reset', 'Làm lại'), button('close', 'Sửa bánh', 'primary')),
    );
    return;
  }
  if (mixed) {
    const n = amount(pieces);
    const answers = [n, n - 2, n + 3].sort((a, b) => ((a * 11) % 17) - ((b * 11) % 17));
    show('Chọn hỗn số đúng', row(...answers.map((v) => button('mixed:' + v, fraction(v)))));
    return;
  }
  finish();
}
function finish() {
  won = true;
  tone(523);
  tone(659, 0.5, 0.12, 'sine', 0.13);
  tone(784, 0.9, 0.12, 'sine', 0.26);
  if (team) {
    team.points[team.turn] += team.missed ? 1 : 2;
    team.missed = false;
    team.turn++;
    if (team.turn === team.points.length) {
      team.turn = 0;
      team.round++;
    }
    const done = team.round === 3;
    const best = Math.max(...team.points);
    const leaders = team.points.flatMap((points, i) => (points === best ? [i + 1] : []));
    show(
      done ? 'Kết quả thi đấu' : 'Giao bánh thành công!',
      (done ? '<p>🏆 Dẫn đầu • Đội ' + leaders.join(' và đội ') + '</p>' : '') +
        team.points.map((n, i) => '<p>Đội ' + (i + 1) + ' • ' + n + ' điểm</p>').join('') +
        row(button(done ? 'endTeam' : 'nextTeam', done ? 'Về tiệm' : 'Chuyển lượt', 'primary')),
      false,
    );
    save();
    return;
  }
  const fresh = order.id !== undefined && !saveData.wins.includes(order.id);
  $('score').textContent = '⭐ ' + (saveData.wins.length + Number(fresh));
  const reward = fresh ? '⭐ +1 sao vàng' : '✓ Đúng tỉ lệ';
  let extra = '';
  if (fresh) {
    saveData.wins.push(order.id);
    const stars = saveData.wins.length;
    if ([3, 6, 9, 12].includes(stars))
      extra += 'Mở vị ' + flavors[stars / 3 + 1] + ' trong chế độ tự do! ';
    if ([1, 5, 10, 20, 40].includes(stars)) extra += 'Có đồ trang trí mới trong tiệm!';
    if (saveData.wins.filter((id) => Math.floor(id / 12) === order.zone).length === 12) {
      profile.badges.push('Đầu bếp • ' + zones[order.zone]);
      extra += ' Đã nhận huy hiệu khu phố!';
    }
    saveData.current = levels.find((o) => !saveData.wins.includes(o.id))?.id ?? 59;
  }
  save();
  show(
    'Giao bánh thành công!',
    '<h2>' +
      reward +
      '</h2><p>' +
      extra +
      '</p>' +
      comparison() +
      row(
        button('replay', 'Chơi lại'),
        button('menu', 'Menu'),
        button('next', order.id === undefined ? 'Tạo bánh' : 'Đơn tiếp theo', 'primary'),
      ),
    false,
  );
}
