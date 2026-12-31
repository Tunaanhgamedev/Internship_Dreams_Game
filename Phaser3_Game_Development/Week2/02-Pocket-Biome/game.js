'use strict';
const $ = (id) => document.getElementById(id);
const key = 'edu-lowpoly.v1';
function profile() {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}
const data = profile().biome || { wins: [], records: {}, notes: [], current: 0, free: false };
let state = data.saved || build(0),
  previous = data.previous || [],
  tool = 'water',
  tab = 0,
  links = false;
let automatic = false,
  changing = false,
  night = false,
  down = null,
  bookZone = state.zone;
let flashTimer,
  lastTick = 0,
  appScene,
  audio,
  wind;
const categories = [
  ['land', 'forest', 'water', 'hill', 'clean'],
  [0, 1, 8, 7, 'clean'],
  [2, 3, 4, 5, 6, 9, 'clean'],
];
const terrain = { land: 'Đất', forest: 'Rừng', water: 'Suối', hill: 'Đồi đá', clean: 'Thu dọn' };
const thumbnails = {};
let iconZone = -1;
const clone = (s) => JSON.parse(JSON.stringify(s));
const nameOf = (k, z = state.zone) => facts[z][k].split('|')[0];
const btn = (go, title, cls = '') =>
  '<button data-go="' + go + '" class="' + cls + '">' + title + '</button>';
const row = (...items) => '<div class="row">' + items.join('') + '</div>';
const grid = (items) => '<div class="grid">' + items.join('') + '</div>';
function save() {
  const p = profile();
  p.biome = { ...data, saved: state, previous };
  p.competencies ??= {};
  p.competencies.science = data.records;
  p.badges ??= [];
  p.notes ??= [];
  data.notes.forEach((n) => {
    if (!p.notes.includes(n)) p.notes.push(n);
  });
  biomes.forEach(([name], z) => {
    const badge = 'Người giữ rừng • ' + name;
    if (data.wins.filter((i) => Math.floor(i / 8) === z).length === 8 && !p.badges.includes(badge))
      p.badges.push(badge);
  });
  try {
    localStorage.setItem(key, JSON.stringify(p));
  } catch {
    toast('Hãy cho phép lưu dữ liệu để giữ tiến độ.');
  }
}
function fit() {
  const scale = Math.min(innerWidth / 1440, innerHeight / 850);
  Object.assign($('app').style, {
    left: (innerWidth - 1440 * scale) / 2 + 'px',
    top: (innerHeight - 850 * scale) / 2 + 'px',
    transform: 'scale(' + scale + ')',
  });
  if (appScene) appScene.scale.updateBounds();
}
window.addEventListener('resize', fit);
fit();
function toast(text) {
  clearTimeout(flashTimer);
  $('toast').textContent = text;
  flashTimer = setTimeout(() => ($('toast').textContent = ''), 3400);
}
function soundStart() {
  if (!window.AudioContext) return;
  if (!audio) {
    audio = new AudioContext();
    const noise = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
    const samples = noise.getChannelData(0);
    let last = 0;
    for (let i = 0; i < samples.length; i++) {
      last = 0.96 * last + 0.04 * (Math.random() - 0.5);
      samples[i] = last;
    }
    const src = audio.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    wind = audio.createGain();
    wind.gain.value = 0;
    src.connect(wind);
    wind.connect(audio.destination);
    src.start();
    ambience();
    setInterval(() => {
      if (
        !data.mute &&
        !document.hidden &&
        !night &&
        Math.random() < Math.min(0.85, metrics(state).animals * 0.17)
      ) {
        chirp(1350 + Math.random() * 650, 2300);
        chirp(1780, 1220, 0.21);
      }
    }, 1800);
  }
  if (audio.state === 'suspended') audio.resume();
}
function ambience() {
  if (wind) {
    const m = metrics(state);
    wind.gain.setTargetAtTime(
      data.mute || document.hidden
        ? 0
        : 0.07 + m.healthy * 0.013 + m.water * 0.004 + (state.weather === 1 ? 0.33 : 0),
      audio.currentTime,
      0.25,
    );
  }
}
function chirp(hz, to, delay = 0) {
  if (!audio || data.mute) return;
  const osc = audio.createOscillator(),
    g = audio.createGain(),
    start = audio.currentTime + delay;
  osc.frequency.setValueAtTime(hz, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + 0.15);
  g.gain.setValueAtTime(0.001, start);
  g.gain.exponentialRampToValueAtTime(0.056, start + 0.025);
  g.gain.exponentialRampToValueAtTime(0.001, start + 0.23);
  osc.connect(g);
  g.connect(audio.destination);
  osc.start(start);
  osc.stop(start + 0.24);
}
document.addEventListener('pointerdown', soundStart);
document.addEventListener('visibilitychange', ambience);
function makeIcons() {
  iconZone = state.zone;
  renderer.setSize(156, 126, false);
  camera.setViewOffset(156, 126, 0, 0, 156, 126);
  camera.position.set(2, 4, 7);
  camera.lookAt(0, 0.55, 0);
  camera.zoom = 5.15;
  camera.updateProjectionMatrix();
  for (const k of [...Object.keys(terrain), ...types.keys()]) {
    base();
    if (k === 'clean') {
      part('root', '#a8602b', 0.12, 0.94, 0, 0.075, 1.3, 0.075, -0.52);
      part('cone', '#efaf34', -0.36, 0.12, 0, 0.54, 0.98, 0.41, -0.55);
      part('hex', '#c47732', -0.24, 0.36, 0, 0.36, 0.11, 0.29, -0.55);
    } else if (typeof k === 'number') {
      base(0, k === 5 ? 0.25 : 0, 0, k === 8 || k === 1 ? 0.78 : 1.13, 0.48);
      specimen(k, state.zone);
    } else {
      part('hex', '#a56139', 0, 0.1, 0, 0.98, 0.36, 0.98);
      part('hex', k === 'water' ? '#21bbf3' : '#84cf3d', 0, 0.38, 0, 0.99, 0.25, 0.99);
      if (k === 'water')
        for (let i = -1; i < 2; i++) part('box', '#bdfbff', i * 0.16, 0.53, i * 0.32, 0.6, 0.04, 0.08);
      if (k === 'forest') {
        base(0, 0.48, 0, 0.64);
        specimen(8, 0);
      }
      if (k === 'hill') {
        part('rock', '#8c899a', 0, 0.75, 0, 0.73, 0.8, 0.65);
        part('cone', '#f6ffff', 0, 1.36, 0, 0.46, 0.58, 0.46);
      }
    }
    flush();
    renderer.render(scene, camera);
    thumbnails[k] = renderer.domElement.toDataURL();
  }
  camera.clearViewOffset();
  renderer.setSize(1440, 850);
}
function inventory() {
  $('tabs').innerHTML = ['Địa hình', 'Thực vật & nấm', 'Động vật']
    .map((n, i) => btn('tab:' + i, n, tab === i ? 'active' : ''))
    .join('');
  $('tools').innerHTML = categories[tab]
    .map((k) =>
      btn(
        'tool:' + k,
        '<img alt="" draggable="false" src="' + thumbnails[k] + '">' + (terrain[k] || nameOf(k)),
        tool === k ? 'active' : '',
      ),
    )
    .join('');
  for (const b of $('tools').children) b.title = b.textContent;
}
function hud() {
  const m = metrics(state),
    [label, n, target] = objective(state);
  $('app').classList.toggle('large', !!data.large);
  $('title').textContent = '🏝 ' + biomes[state.zone][0] + ' ▾';
  $('stats').innerHTML = [
    'Ngày ' + (state.day + 1),
    ['☀️', '🌧️', '⛅', '❄️'][state.weather] + ' ' + weatherNames[state.weather],
    '💧 ' + m.water,
    '🌱 ' + m.healthy,
    '🐾 ' + m.animals,
  ]
    .map(
      (v, i) =>
        '<span title="' +
        ['Ngày', 'Thời tiết', 'Ô nước sạch', 'Cây khỏe', 'Động vật'][i] +
        '">' +
        v +
        '</span>',
    )
    .join('');
  $('mission').innerHTML = state.free
    ? '<small>TỰ DO KIẾN TẠO</small><h2>Đảo của mình</h2><p>' +
      m.diversity +
      ' loài • ' +
      state.cells.length +
      ' ô</p>' +
      row(btn('weather', 'Thời tiết'), btn('expand', 'Mở rộng'))
    : '<small>🚩 NHIỆM VỤ ' +
      (state.id + 1) +
      ' / 48</small><h2>' +
      goals[state.stage] +
      '</h2><p>' +
      label +
      '</p><progress value="' +
      Math.min(n, target) +
      '" max="' +
      target +
      '"></progress>' +
      row(btn('hint', '💡 Gợi ý'), '<b>' + n + ' / ' + target + '</b>') +
      (n >= target ? '<small>Chọn Ngày tiếp để kiểm tra.</small>' : '');
  let warnings = [];
  if (m.waste) warnings.push('♻ ' + m.waste + ' ô rác hữu cơ');
  if (m.dry) warnings.push('⚠ ' + m.dry + ' cây thiếu nước');
  if (m.excess) warnings.push('⚠ Quá nhiều thú săn mồi');
  if (m.missing) warnings.push('⚠ ' + m.missing + ' con thiếu thức ăn');
  if (links) warnings.push('→ Có thức ăn · × Đứt chuỗi');
  $('alerts').innerHTML = warnings.join('<br>');
  $('web').classList.toggle('active', links);
  $('undo').innerHTML = '↶<small>' + previous.length + '</small>';
  $('undo').disabled = !previous.length;
  $('auto').textContent = automatic ? 'Ⅱ Tạm dừng' : '▷ Tự chạy';
  inventory();
  ambience();
}
function refresh() {
  if (iconZone !== state.zone) makeIcons();
  rebuild();
  hud();
  save();
}
function start(id, free = false) {
  stop();
  if (state.free) data.freeIsland = clone(state);
  else data.mission = clone(state);
  previous = [];
  state = build(id, free);
  tab = 0;
  tool = 'water';
  links = false;
  zoom = 1;
  angle = 0.24;
  data.current = id;
  data.free = free;
  bookZone = state.zone;
  closePanel();
  refresh();
}
function stop() {
  automatic = false;
  lastTick = 0;
}
function step() {
  if (changing || !$('panel').hidden) return;
  changing = true;
  down = null;
  highlight(-1);
  previous.push(clone(state));
  if (previous.length > 3) previous.shift();
  night = true;
  $('app').classList.add('dark');
  sun.intensity = 0.24;
  dirty = true;
  chirp(630, 320);
  appScene.time.delayedCall(660, () => {
    const moves = [];
    advance(state, moves);
    night = false;
    sun.intensity = 2.15;
    $('app').classList.remove('dark');
    const completeDay = () => {
      changing = false;
      const ok = passed(state);
      if (!state.free) {
        const rec = (data.records[state.id] ??= { days: 0, success: 0 });
        rec.days++;
        if (ok) {
          rec.success++;
          if (!data.wins.includes(state.id)) data.wins.push(state.id);
        }
      }
      if (ok || metrics(state).missing || metrics(state).waste) stop();
      refresh();
      if (ok) {
        chirp(580, 780);
        chirp(780, 1180, 0.18);
        panel(
          '🌟 ' + goals[state.stage],
          '<h3>Hoàn thành nhiệm vụ ' +
            (state.id + 1) +
            '</h3><p>' +
            lessons[state.stage] +
            '</p><p>' +
            data.wins.length +
            ' / 48 nhiệm vụ đã hoàn thành</p>' +
            row(
              btn('continue', 'Chăm đảo tiếp'),
              btn('map', 'Bản đồ'),
              btn('forward', state.id === 47 ? 'Xem thành tích' : 'Màn tiếp theo →', 'go'),
            ),
        );
      } else if (state.births > previous.at(-1).births) toast('Một con non vừa chào đời!');
    };
    if (!moves.length || matchMedia('(prefers-reduced-motion: reduce)').matches) completeDay();
    else
      appScene.tweens.addCounter({
        from: 0,
        to: 1,
        duration: 455,
        ease: 'Sine.easeInOut',
        onUpdate: (tween) => rebuild(moves, tween.getValue()),
        onComplete: completeDay,
      });
  });
}
const lessons = [
  'Nước chảy từ địa hình cao xuống thấp. Rác có thể làm đứt dòng suối.',
  'Cây dùng ánh sáng và nước để lớn lên. Lá vàng là dấu hiệu thiếu ẩm.',
  'Ong chuyển phấn giữa các hoa khi tìm mật.',
  'Động vật cần thức ăn và chỗ sống để sinh sản.',
  'Cây bên bờ góp phần nuôi sinh vật nhỏ làm thức ăn cho cá.',
  'Nấm phân giải lá rụng, trả chất dinh dưỡng về đất.',
  'Đàn thú săn mồi cần đủ con mồi để tồn tại.',
  'Nhiều loài cùng sống khỏe giúp hệ sinh thái bền vững hơn.',
];
function panel(title, body) {
  stop();
  down = null;
  highlight(-1);
  $('auto').textContent = '▷ Tự chạy';
  $('app').classList.add('open');
  $('panel').hidden = false;
  $('panel').innerHTML = btn('close', '×', 'close') + '<h2>' + title + '</h2>' + body;
  $('panel').scrollTop = 0;
}
function closePanel() {
  $('panel').hidden = true;
  $('app').classList.remove('open', 'inspect');
  if (viewer) {
    viewer = null;
    rebuild();
  }
}
function view(k) {
  bookZone = viewer?.z ?? bookZone;
  viewer = { k, z: bookZone, angle: 0.44, zoom: 1 };
  $('app').classList.add('inspect');
  const [name, info] = facts[bookZone][k].split('|');
  panel(
    name,
    '<small>' +
      biomes[bookZone][0] +
      ' • ' +
      roles[k] +
      '</small>' +
      [
        info,
        natural[k],
        isAnimal(k)
          ? 'Trong trò chơi, hãy đặt gần ' +
            prey(k, bookZone)
              .map((n) => nameOf(n, bookZone))
              .join(' hoặc ') +
            '.'
          : k === 7
            ? 'Đặt cạnh rác hữu cơ để làm sạch đất.'
            : 'Trồng gần suối và quan sát lá khi thiếu nước.',
      ]
        .map((v, i) => '<div class="card">' + (i + 1) + '. ' + v + '</div>')
        .join('') +
      row(btn('left', '↶'), btn('minus', '−'), btn('plus', '＋'), btn('right', '↷')) +
      row(
        btn('book', 'Danh mục'),
        btn('note', data.notes.includes(name + ' • ' + info) ? '✓ Đã lưu' : 'Lưu sổ tay'),
        btn('view:' + ((k + 1) % 10), 'Tiếp →'),
      ),
  );
  rebuild();
}
function book() {
  closePanel();
  panel(
    'Bách khoa 3D • 60 loài',
    row(...biomes.map(([n], i) => btn('zone:' + i, n, i === bookZone ? 'active' : ''))) +
      grid(
        facts[bookZone].map((_, i) =>
          btn('view:' + i, nameOf(i, bookZone) + '<br><small>' + roles[i] + '</small>'),
        ),
      ) +
      row(btn('notes', 'Sổ tay của mình')),
  );
}
function resumeIsland(saved) {
  const copy = clone(saved);
  if (state.free) data.freeIsland = clone(state);
  else data.mission = clone(state);
  state = copy;
  previous = [];
  zoom = 1;
  angle = 0.24;
  bookZone = state.zone;
  closePanel();
  refresh();
}
function goMap(free) {
  panel(
    free ? 'Chọn đảo tự do' : 'Hành trình 48 nhiệm vụ',
    free
      ? (data.freeIsland ? row(btn('restoreFree', 'Tiếp tục đảo tự do đã lưu')) : '') +
          grid(biomes.map(([n], i) => btn('free:' + i, n)))
      : biomes
          .map(
            ([n], z) =>
              '<h3>' +
              n +
              '</h3><div class="levels">' +
              Array.from({ length: 8 }, (_, j) => {
                const id = z * 8 + j;
                return btn(
                  'level:' + id,
                  (data.wins.includes(id) ? '★ ' : '') + (id + 1),
                  data.wins.includes(id) ? 'solved' : state.id === id ? 'active' : '',
                );
              }).join('') +
              '</div>',
          )
          .join('') + '<p>★ Đã hoàn thành</p>',
  );
}
function menu() {
  panel(
    'Đảo Sinh Thái Tí Hon',
    grid([
      btn('map', '🗺 Nhiệm vụ'),
      btn('freeMap', '🏝 Tự do kiến tạo'),
      btn('book', '📖 Bách khoa'),
      btn('report', '📊 Tiến độ'),
      btn('share', '🎁 Chia sẻ đề'),
      btn('help', '❔ Cách chơi'),
      btn('retry', '⟳ Chơi lại'),
      btn('settings', '⚙ Cài đặt'),
      btn('close', 'Tiếp tục →', 'go'),
    ]) + (state.free && data.mission ? row(btn('restoreMission', 'Quay lại nhiệm vụ đã lưu')) : ''),
  );
}
function settings() {
  panel(
    'Cài đặt',
    row(
      btn('mute', 'Âm thanh ' + (data.mute ? '○' : '✓')),
      btn('large', 'Chữ lớn ' + (data.large ? '✓' : '○')),
      btn('contrast', 'Ký hiệu tương phản ' + (data.contrast ? '✓' : '○')),
    ) + row(btn('full', 'Toàn màn hình'), btn('menu', 'Menu')),
  );
}
function help() {
  panel(
    'Sổ tay người giữ rừng',
    '<div class="card">1. Chọn công cụ, sau đó chạm vào ô lục giác. Dùng Thu dọn để bỏ rác, di dời sinh vật hoặc đưa ô về đất.</div><div class="card">2. Chạm Ngày tiếp để qua đêm, hoặc Tự chạy. Mặt trời, nước sạch và thức ăn giúp đảo phát triển. ↶ bên phải tua lại tối đa 3 lượt.</div><div class="card">3. Kéo ngang để xoay, cuộn để phóng to. Bật 🕸 để xem đường truyền thức ăn. 💧 nước sạch · 🌱 cây khỏe · 🐾 động vật.</div><p>Trong mô hình đơn giản này, mỗi ô có thể đại diện cho cả một quần thể.</p>' +
      row(btn('close', 'Về đảo', 'go')),
  );
}
function hint() {
  const hints = [
    'Chọn Suối rồi chạm ô đất sáng giữa hai đoạn nước. Chạm Ngày tiếp khi thanh đã đầy.',
    'Chọn Thực vật & nấm → ' + nameOf(1) + '. Trồng ở đất sát suối và chờ hai ngày có ánh sáng.',
    'Chọn Động vật → ' + nameOf(2) + '. Đặt gần cây quả đã lớn. Mỗi ngày có hoa, ong sẽ giúp thụ phấn.',
    'Giữ các ô trống gần cây. Thêm ' + nameOf(3) + ' gần cỏ, sau đó qua vài ngày.',
    'Đặt cá ở các ô nước gần cây đã lớn. Dùng lưới để xem cá có nguồn thức ăn không.',
    'Nấm chỉ xử lý rác hữu cơ ở ô bên cạnh. Đặt nhiều nấm trước khi sang ngày. Nếu thiếu rác, hãy tua lại.',
    'Dùng Thu dọn di dời bớt thú săn mồi, giữ lại một con. Thêm ' +
      nameOf(state.zone === 2 ? 5 : 3) +
      ' gần đó và bật lưới để kiểm tra.',
    'Dọn sạch rác, xếp thêm nấm và ong. Kiểm tra lưới mỗi ngày. Nếu cây khô, đặt suối bên cạnh.',
  ];
  panel(
    goals[state.stage],
    '<p>' +
      biomes[state.zone][5] +
      '</p><div class="card">' +
      hints[state.stage] +
      '</div>' +
      row(btn('close', 'Thử ngay', 'go')),
  );
}
function report() {
  const p = profile();
  panel(
    'Bản đồ năng lực • Khoa học',
    biomes
      .map(([n], z) => {
        const ids = Array.from({ length: 8 }, (_, j) => j + 8 * z);
        const turns = ids.reduce((n, id) => n + (data.records[id]?.days || 0), 0);
        return (
          '<div class="card">' +
          n +
          ' • ' +
          ids.filter((i) => data.wins.includes(i)).length +
          '/8 màn • ' +
          turns +
          ' lượt</div>'
        );
      })
      .join('') +
      '<p>Huy hiệu liên môn: ' +
      (p.badges?.join(', ') || 'Chưa có') +
      '</p>' +
      row(btn('notes', 'Sổ tay'), btn('export', 'Tải báo cáo')),
  );
}
function download(url, name) {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
}
function photo() {
  highlight(-1);
  paint();
  const canvas = document.createElement('canvas');
  canvas.width = 1440;
  canvas.height = 850;
  const c = canvas.getContext('2d'),
    sky = new Image();
  sky.onload = () => {
    try {
      c.drawImage(sky, 0, 0, 1440, 850);
      c.drawImage(renderer.domElement, 0, 0);
      download(canvas.toDataURL(), 'Dao-sinh-thai.png');
    } catch {
      download(renderer.domElement.toDataURL(), 'Dao-sinh-thai.png');
    }
  };
  sky.src = skyImage;
}
function rotate(delta) {
  if (viewer) viewer.angle += delta;
  else angle += delta;
  dirty = true;
}
function magnify(factor) {
  if (viewer) viewer.zoom = Phaser.Math.Clamp(viewer.zoom * factor, 0.65, 1.7);
  else zoom = Phaser.Math.Clamp(zoom * factor, 0.65, 1.55);
  dirty = true;
}
function action(code) {
  if (changing) return;
  const [a, v] = code.split(':'),
    i = Number(v);
  switch (a) {
    case 'menu':
      menu();
      break;
    case 'close':
      closePanel();
      break;
    case 'help':
      help();
      break;
    case 'hint':
      hint();
      break;
    case 'tab':
      tab = i;
      tool = categories[i][0];
      hud();
      break;
    case 'tool':
      tool = Number.isNaN(i) ? v : i;
      inventory();
      break;
    case 'map':
      goMap(false);
      break;
    case 'restoreFree':
      resumeIsland(data.freeIsland);
      break;
    case 'restoreMission':
      resumeIsland(data.mission);
      break;
    case 'freeMap':
      goMap(true);
      break;
    case 'free':
      start(i * 8, true);
      break;
    case 'level':
      start(i);
      break;
    case 'forward':
      if (state.id === 47) report();
      else start(state.id + 1);
      break;
    case 'continue':
      data.mission = clone(state);
      state.free = true;
      previous = [];
      closePanel();
      refresh();
      break;
    case 'retry':
      panel(
        'Khởi tạo lại đảo?',
        'Các huy hiệu và kết quả đã đạt vẫn được lưu.' +
          row(btn('close', 'Hủy'), btn('restart', 'Chơi lại')),
      );
      break;
    case 'restart':
      start(state.id, state.free);
      break;
    case 'next':
      stop();
      step();
      break;
    case 'auto':
      automatic = !automatic;
      lastTick = 0;
      hud();
      break;
    case 'undo':
      if (previous.length) {
        stop();
        state = previous.pop();
        refresh();
        toast('Đã quay lại ngày ' + (state.day + 1));
      }
      break;
    case 'web':
      links = !links;
      hud();
      dirty = true;
      break;
    case 'left':
    case 'right':
      rotate(a === 'left' ? -0.4 : 0.4);
      break;
    case 'plus':
    case 'minus':
      magnify(a === 'plus' ? 1.13 : 1 / 1.13);
      break;
    case 'book':
      book();
      break;
    case 'zone':
      bookZone = i;
      book();
      break;
    case 'view':
      view(i);
      break;
    case 'note': {
      const note = facts[viewer.z][viewer.k].replace('|', ' • ');
      if (!data.notes.includes(note)) data.notes.push(note);
      save();
      view(viewer.k);
      break;
    }
    case 'notes':
      panel('Sổ tay liên môn', '<div id="entries"></div>' + row(btn('book', 'Bách khoa')));
      $('entries').innerText = profile().notes?.join('\n') || 'Chọn Lưu sổ tay trong Bách khoa.';
      break;
    case 'weather':
      panel(
        'Thời tiết',
        row(...weatherNames.map((n, j) => btn('sky:' + j, n, j === state.weather ? 'active' : ''))),
      );
      break;
    case 'sky':
      state.weather = i;
      closePanel();
      refresh();
      break;
    case 'expand': {
      expand(state);
      refresh();
      break;
    }
    case 'report':
      report();
      break;
    case 'export':
      download(
        'data:text/plain;charset=utf-8,' + encodeURIComponent($('panel').innerText),
        'Tien-do-dao.txt',
      );
      break;
    case 'share':
      panel(
        'Chia sẻ nhiệm vụ',
        '<p>Gửi mã <b>DAO' +
          (state.id + 1) +
          '</b> cho lớp để mở cùng nhiệm vụ từ đầu.</p>' +
          row('<input id="code" placeholder="DAO1" maxlength="5">', btn('load', 'Mở đề')) +
          '<small id="error"></small>',
      );
      break;
    case 'load': {
      const match = /^DAO([1-9]|[1-3]\d|4[0-8])$/i.exec($('code').value.trim());
      if (match) start(Number(match[1]) - 1);
      else $('error').textContent = 'Nhập mã DAO1 đến DAO48.';
      break;
    }
    case 'settings':
      settings();
      break;
    case 'mute':
    case 'large':
    case 'contrast':
      data[a] = !data[a];
      save();
      hud();
      dirty = true;
      settings();
      break;
    case 'full':
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.();
      break;
    case 'photo':
      photo();
      break;
  }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go]');
  if (b && ($('panel').hidden || b.closest('#panel'))) action(b.dataset.go);
  else if (e.target === $('veil')) closePanel();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePanel();
  if (!$('panel').hidden && !viewer) return;
  if (e.key === 'ArrowLeft') rotate(-0.18);
  if (e.key === 'ArrowRight') rotate(0.18);
  if (e.key === '+' || e.key === '-') magnify(e.key === '+' ? 1.1 : 1 / 1.1);
});
function drawOverlay(g) {
  g.clear();
  if (viewer) return;
  for (const c of state.cells) {
    const p = project(c, c.sp >= 0 ? 0.96 : 0.25);
    if (links && isAnimal(c.sp)) {
      const meal = source(state, c);
      if (meal) {
        const from = project(meal, 1),
          a = Math.atan2(p.y - from.y, p.x - from.x);
        g.lineStyle(10, 0x074c45, 0.56).lineBetween(from.x, from.y, p.x, p.y);
        g.lineStyle(4, 0xeaff78).lineBetween(from.x, from.y, p.x, p.y);
        g.fillStyle(0xfff08a).fillTriangle(
          p.x,
          p.y,
          p.x - 18 * Math.cos(a - 0.48),
          p.y - 18 * Math.sin(a - 0.48),
          p.x - 18 * Math.cos(a + 0.48),
          p.y - 18 * Math.sin(a + 0.48),
        );
      } else {
        g.fillStyle(0xad3220).fillCircle(p.x, p.y, 15);
        g.lineStyle(4, 0xffffff);
        g.lineBetween(p.x - 7, p.y - 7, p.x + 7, p.y + 7).lineBetween(
          p.x + 7,
          p.y - 7,
          p.x - 7,
          p.y + 7,
        );
      }
    }
    if (c.litter || c.dry) {
      g.fillStyle(c.litter ? 0x9a4123 : 0x154a99).fillCircle(p.x, p.y - 24, 12);
      g.fillStyle(0xffffff)
        .fillRect(p.x - 2, p.y - 32, 4, 10)
        .fillCircle(p.x, p.y - 18, 2);
    }
    if (data.contrast) {
      g.lineStyle(3, 0x112f3a);
      if (c.kind === 'water') g.strokeCircle(p.x, p.y, 8);
      else if (isPlant(c.sp)) g.strokeTriangle(p.x, p.y - 11, p.x - 9, p.y + 5, p.x + 9, p.y + 5);
      else if (isAnimal(c.sp)) g.strokeRect(p.x - 7, p.y - 7, 14, 14);
    }
  }
}
class Island extends Phaser.Scene {
  create() {
    appScene = this;
    this.overlay = this.add.graphics();
    this.effects = this.add.graphics();
    refresh();
    fit();
    this.input.on('pointerdown', (p) => {
      if (changing || (!$('panel').hidden && !viewer)) return;
      down = { x: p.x, y: p.y, last: p.x, moved: false };
    });
    this.input.on('pointermove', (p) => {
      if (down) {
        if (Math.hypot(p.x - down.x, p.y - down.y) > 8) down.moved = true;
        if (down.moved) {
          rotate((p.x - down.last) * 0.009);
          highlight(-1);
        }
        down.last = p.x;
      } else if (!viewer && $('panel').hidden) highlight(pick(p.x, p.y));
    });
    this.input.on('pointerup', (p) => {
      const tap = down && !down.moved;
      down = null;
      if (!tap || viewer || changing || !$('panel').hidden) return;
      const i = pick(p.x, p.y);
      if (i < 0) return;
      const selected = state.cells[i];
      if (state.stage === 5 && !state.free && selected.litter && tool === 'clean')
        return toast('Nhiệm vụ này cần nấm. Đặt nấm cạnh rác nhé!');
      const error = place(state, selected, tool);
      if (error) return toast(error);
      chirp(330, 570);
      refresh();
      highlight(i);
    });
    this.input.on('pointerupoutside', () => (down = null));
    this.input.on('wheel', (_, objs, dx, dy) => {
      if (viewer || $('panel').hidden) magnify(dy < 0 ? 1.08 : 1 / 1.08);
    });
  }
  update(time) {
    if (automatic && !changing && !document.hidden && $('panel').hidden) {
      if (!lastTick) lastTick = time;
      if (time - lastTick >= 2400) {
        lastTick = time;
        step();
      }
    }
    if (dirty) {
      paint();
      drawOverlay(this.overlay);
    }
    const g = this.effects;
    g.clear();
    if (viewer) return;
    if (night) {
      g.fillStyle(0x14224a, 0.34).fillRect(0, 0, 1440, 850);
      for (let i = 0; i < 64; i++)
        g.fillStyle(0xfff8cc, 0.8).fillCircle((i * 97) % 1440, (i * 53) % 800, 2);
    }
    if (state.weather === 1 || state.weather === 3) {
      const rain = state.weather === 1;
      for (let i = 0; i < 100; i++) {
        const x = (i * 127 + time * 0.022) % 1440,
          y = (i * 87 + time * (rain ? 0.56 : 0.062)) % 850;
        if (rain) g.lineStyle(2, 0xe2faff, 0.67).lineBetween(x, y, x - 3, y + 15);
        else g.fillStyle(0xffffff, 0.9).fillCircle(x, y, 3);
      }
    }
    for (const c of state.cells) {
      if (c.kind !== 'water' || c.litter) continue;
      const lower = nearby(state, c).find(
        (v) => v.kind === 'water' && !v.litter && height(v) < height(c) - 0.01,
      );
      if (!lower) continue;
      const p = project(c),
        q = project(lower),
        t = (time % 2100) / 2100;
      g.fillStyle(0xffffff, 0.92).fillCircle(p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t, 3);
    }
  }
}

new Phaser.Game({
  type: Phaser.CANVAS,
  transparent: true,
  parent: 'game',
  width: 1440,
  height: 850,
  scene: Island,
  banner: false,
  input: { touch: { capture: true } },
  fps: { target: 60 },
});
