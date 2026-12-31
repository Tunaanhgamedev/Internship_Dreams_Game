'use strict';
function menu() {
  show(
    'Xưởng Bánh Phân Số',
    grid(
      button('map', '🗺️ Chiến dịch'),
      button('free', '🍰 Tự do'),
      button('class', '🏆 Thi đấu lớp'),
      button('book', '📖 Sổ tay'),
      button('shop', '🌻 Trang trí'),
      button('report', '📊 Tiến độ'),
      button('share', '🎁 Chia sẻ đề'),
      button('settings', '⚙ Cài đặt'),
      button('help', '💡 Cách chơi'),
    ) + row(button('resume', 'Vào tiệm', 'primary')),
    !won,
  );
}
function map() {
  show(
    'Chọn đơn hàng',
    zones
      .map((name, z) => {
        const entries = levels.slice(z * 12, z * 12 + 12);
        return (
          '<h3>' +
          name +
          ' • ' +
          skills[z] +
          '</h3><div class="map">' +
          entries
            .map((o) =>
              button(
                'level:' + o.id,
                o.id + 1,
                saveData.wins.includes(o.id) ? 'won' : o === order ? 'selected' : '',
              ),
            )
            .join('') +
          '</div>'
        );
      })
      .join('') + row('Màu vàng • Đã nhận sao', button('menu', 'Menu')),
    !won,
  );
}
function shop() {
  show(
    'Trang trí tiệm',
    grid(
      ...decorations.map((item, i) => {
        const cost = [0, 1, 5, 10, 20, 40][i];
        return button(
          'decor:' + i,
          (item || 'Cất') + ' ' + (cost > saveData.wins.length ? '🔒 ' + cost + ' ⭐' : '✓'),
          saveData.decor === i ? 'selected' : '',
        );
      }),
    ) +
      '<p>Thu thập sao để mở vị mới trong chế độ tự do.</p>' +
      grid(
        ...flavors.map(
          (f, i) =>
            '<div>' +
            symbols[i] +
            ' ' +
            f +
            ' ' +
            (i < 2 || saveData.wins.length >= (i - 1) * 3 ? '✓' : (i - 1) * 3 + ' ⭐') +
            '</div>',
        ),
      ),
  );
}
function report() {
  const rows = skills
    .map((s, i) => {
      const { hits = 0, attempts = 0 } = saveData.stats[i] || {};
      return (
        '<tr><td>' +
        s +
        '</td><td>' +
        hits +
        ' / ' +
        attempts +
        '</td><td>' +
        (attempts ? Math.round((hits / attempts) * 100) + '%' : '—') +
        '</td></tr>'
      );
    })
    .join('');
  show(
    'Tiến độ • Toán học',
    '<p>' +
      saveData.wins.length +
      '/60 màn • Hồ sơ trên thiết bị này</p><table><tr><th>Kỹ năng</th><th>Đúng / Số lần thử</th><th>Chính xác</th></tr>' +
      rows +
      '</table><p>' +
      profile.badges.join(' · ') +
      '</p>' +
      row(button('export', 'Tải báo cáo'), button('menu', 'Menu')),
  );
}
function exportReport() {
  const file = new Blob(
    [
      '\ufeff' +
        document.querySelector('table').innerText +
        '\n' +
        profile.badges.join('\n') +
        '\n' +
        profile.notes.join('\n'),
    ],
    { type: 'text/plain' },
  );
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = 'Tien-do-toan.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}
function book() {
  const names = ['Pizza ngọt', 'Bánh kem', 'Kem que', 'Bánh mousse', 'Bánh tart', 'Bánh flan'];
  const pages = names.map((n, i) => button('page:' + i, n, i === bookPage ? 'selected' : ''));
  const cards = flavors.map((f, i) => {
    const a = [1, 1, 2, 1, 3, 5][i],
      d = [2, 3, 3, 4, 4, 6][i],
      m = [4, 6, 12, 8, 12, 12][(i + bookPage) % 6];
    const common = m % d === 0 && m > d ? m : d * 2;
    const name = names[bookPage] + ' ' + f.toLowerCase();
    const note = name + ' • ' + a + '/' + d + ' = ' + (a * common) / d + '/' + common;
    return (
      '<div class="card">' +
      name +
      row(pie(a, d, colors[i]), '=', pie((a * common) / d, common, colors[i])) +
      '<div>' +
      note.split(' • ')[1] +
      '</div>' +
      button('note:' + i, profile.notes.includes(note) ? '✓ Đã lưu' : '♡ Lưu') +
      '</div>'
    );
  });
  show(
    'Sổ tay đầu bếp • 36 món',
    row(...pages) +
      '<p>Chia mỗi lát nhỏ hơn theo cùng tỉ lệ. Nhân cả tử và mẫu với cùng một số để giữ nguyên lượng bánh.</p>' +
      grid(...cards) +
      row(button('notes', 'Món đã lưu'), button('menu', 'Menu')),
  );
}
let recipe = [],
  size = 4;
function free() {
  show(
    'Sáng tạo công thức',
    '<p>Chọn khuôn, thêm ít nhất hai vị để làm tròn một bánh.</p>' +
      row(...moulds.map((d) => button('size:' + d, d, size === d ? 'selected' : ''))) +
      row(recipePie(recipe, size)) +
      '<div>' +
      recipe.length +
      ' / ' +
      size +
      ' lát</div>' +
      grid(
        ...flavors.map((f, i) =>
          button(
            'add:' + i,
            symbols[i] + ' ' + f + (i >= 2 && saveData.wins.length < (i - 1) * 3 ? ' 🔒' : ''),
          ),
        ),
      ) +
      row(
        button('remove', 'Bớt lát'),
        button('create', 'Tạo thử thách', 'primary'),
        button('share', 'Nhập mã'),
      ),
  );
}
function share(o) {
  const code = encodeOrder(o);
  show(
    'Chia sẻ đề bánh',
    '<p>Gửi mã này cho bạn hoặc lớp. Nhập mã ở Menu → Chia sẻ đề trên thiết bị khác.</p><code>' +
      code +
      '</code>' +
      row(button('copy', 'Sao chép mã'), button('playCode', 'Chơi đề này', 'primary')) +
      '<hr>' +
      row(
        '<input id="code" aria-label="Mã đề" placeholder="Nhập mã đề" maxlength="45">',
        button('load', 'Mở đề'),
      ) +
      '<p id="feedback"></p>',
  );
}
function settings() {
  show(
    'Cài đặt',
    row(
      button('mute', 'Âm thanh ' + (saveData.muted ? '○' : '✓')),
      button('music', 'Nhạc nền ' + (saveData.quiet ? '○' : '✓')),
    ) +
      row(
        button('large', 'Chữ lớn ' + (saveData.large ? '✓' : '○')),
        button('contrast', 'Màu dễ phân biệt ' + (saveData.contrast ? '✓' : '○')),
      ) +
      row(button('full', 'Toàn màn hình'), button('menu', 'Menu')),
  );
}
function classroom() {
  show(
    'Thi đấu lớp',
    '<p>2–4 đội thay phiên trên một thiết bị. Mỗi đội có 3 lượt với cùng bộ đề. Đúng ngay nhận 2 điểm, tự sửa đúng nhận 1 điểm.</p>' +
      row(
        'Số đội',
        '<select id="teams"><option>2</option><option>3</option><option>4</option></select>',
      ) +
      row(
        'Chủ đề',
        '<select id="topic">' +
          zones.map((n, i) => '<option value="' + i + '">' + n + '</option>').join('') +
          '</select>',
      ) +
      row(button('begin', 'Bắt đầu', 'primary')),
  );
}
function act(action) {
  const [name, value] = action.split(':'),
    i = Number(value);
  clearInterval(demoTimer);
  swipe = null;
  switch (name) {
    case 'close':
      if (won) menu();
      else closePanel();
      break;
    case 'menu':
      menu();
      break;
    case 'help':
      show(
        'Cách chơi',
        '<p>Đọc đơn. Chọn số phần bằng nhau, kéo ngang qua tâm bánh để cắt. Chạm từng lát hoặc kéo sang hộp.</p><p>Chọn vị khác hoặc khuôn khác để lấy bánh mới. Chạm hộp để bớt lát cuối. Hộp thứ hai mở khi cần hơn một bánh.</p><p>Nhấn Gợi ý lần lượt để xem lưới, mẫu số và cắt mẫu. Dùng ↶ để quay lại một bước. Phím C cắt, X xếp một lát, Z hoàn tác.</p>' +
          row(button('close', 'Đã hiểu', 'primary')),
      );
      break;
    case 'map':
      map();
      break;
    case 'level':
      team = null;
      start(levels[i]);
      break;
    case 'resume':
      if (won) {
        team = null;
        start(levels[saveData.current]);
      } else closePanel();
      break;
    case 'replay':
      team = null;
      start(order);
      break;
    case 'reset':
      start(order);
      break;
    case 'next':
      if (order.id === undefined) {
        start(order);
        free();
      } else if (saveData.wins.length === 60) map();
      else start(levels[saveData.current]);
      break;
    case 'mould':
      choose(i, flavor);
      break;
    case 'flavor':
      choose(denom, i);
      break;
    case 'undo':
      undo();
      break;
    case 'hint':
      giveHint();
      break;
    case 'deliver':
      deliver();
      break;
    case 'mixed': {
      recordResult(i === amount(pieces));
      if (i === amount(pieces)) {
        finish();
      } else {
        if (team) team.missed = true;
        save();
        show(
          'Thử tính lại',
          comparison() +
            '<p>Một hộp đầy là 1. Hãy cộng thêm phần ở hộp thứ hai.</p>' +
            row(button('deliver', 'Chọn lại', 'primary')),
        );
      }
      break;
    }
    case 'settings':
      settings();
      break;
    case 'mute':
      saveData.muted = !saveData.muted;
      save();
      settings();
      break;
    case 'music':
      saveData.quiet = !saveData.quiet;
      save();
      settings();
      break;
    case 'large':
      saveData.large = !saveData.large;
      update();
      save();
      settings();
      break;
    case 'contrast':
      saveData.contrast = !saveData.contrast;
      applyPalette();
      save();
      update();
      settings();
      break;
    case 'full':
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.();
      break;
    case 'shop':
      shop();
      break;
    case 'decor':
      if (saveData.wins.length >= [0, 1, 5, 10, 20, 40][i]) {
        saveData.decor = i;
        save();
        update();
        closePanel();
      }
      break;
    case 'report':
      report();
      break;
    case 'export':
      exportReport();
      break;
    case 'book':
      book();
      break;
    case 'page':
      bookPage = i;
      book();
      break;
    case 'note': {
      const card = document.querySelectorAll('.card')[i];
      const note = card.firstChild.textContent + ' • ' + card.children[1].textContent;
      const idx = profile.notes.indexOf(note);
      if (idx < 0) profile.notes.push(note);
      else profile.notes.splice(idx, 1);
      save();
      book();
      break;
    }
    case 'notes': {
      show('Món đã lưu', '<div id="notes"></div>' + row(button('book', 'Sổ tay')));
      $('notes').innerText = profile.notes.join('\n') || 'Chọn ♡ Lưu bên dưới món yêu thích.';
      break;
    }
    case 'class':
      classroom();
      break;
    case 'begin': {
      const topic = Number($('topic').value);
      team = {
        points: Array(Number($('teams').value)).fill(0),
        turn: 0,
        round: 0,
        topic,
        missed: false,
      };
      start(levels[topic * 12]);
      break;
    }
    case 'endTeam':
      team = null;
      start(levels[saveData.current]);
      break;
    case 'nextTeam':
      start(levels[team.topic * 12 + team.round * 4]);
      break;
    case 'free':
      free();
      break;
    case 'size':
      recipe = [];
      size = i;
      free();
      break;
    case 'remove':
      recipe.pop();
      free();
      break;
    case 'add':
      if (i >= 2 && saveData.wins.length < (i - 1) * 3) {
        show(
          'Mở nguyên liệu',
          'Cần ' + (i - 1) * 3 + ' sao để mở vị ' + flavors[i] + row(button('free', 'Quay lại')),
        );
        break;
      }
      if (recipe.length < size) recipe.push(i);
      free();
      break;
    case 'create': {
      if (recipe.length !== size || new Set(recipe).size < 2) {
        show(
          'Thêm nguyên liệu',
          'Cần đủ ' + size + ' lát và ít nhất hai vị.' + row(button('free', 'Quay lại')),
        );
        break;
      }
      const targets = [...new Set(recipe)].map((f) => ({
        flavor: f,
        qty: (recipe.filter((v) => v === f).length * 24) / size,
      }));
      share({ targets, denom: size });
      break;
    }
    case 'share':
      share(order);
      break;
    case 'copy':
      if (!navigator.clipboard) {
        $('feedback').textContent = 'Chọn mã phía trên để sao chép.';
        break;
      }
      navigator.clipboard
        .writeText(document.querySelector('code').textContent)
        .then(() => ($('feedback').textContent = 'Đã sao chép.'))
        .catch(() => ($('feedback').textContent = 'Chọn mã phía trên để sao chép.'));
      break;
    case 'playCode':
    case 'load': {
      const o = decodeOrder(
        name === 'load' ? $('code').value : document.querySelector('code').textContent,
      );
      if (o) {
        team = null;
        start(o);
      } else $('feedback').textContent = 'Mã chưa đúng. Kiểm tra lại nhé!';
      break;
    }
  }
}
const originalPalette = colors.slice();
function applyPalette() {
  colors.splice(
    0,
    6,
    ...(saveData.contrast
      ? ['#dc6224', '#f4df4b', '#36547a', '#009982', '#aa73af', '#52b4e4']
      : originalPalette),
  );
}
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-act]');
  if (target && (!$('modal').open || target.closest('dialog'))) act(target.dataset.act);
});
document.addEventListener('keydown', (e) => {
  if ($('modal').open) {
    if (e.key === 'Escape' && !won) closePanel();
    return;
  }
  if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key.toLowerCase() === 'c' && !cut) doCut();
  if (e.key.toLowerCase() === 'x' && cut) {
    const i = Array.from({ length: denom }, (_, i) => i).find((i) => !used.includes(i));
    if (i !== undefined) addSlice(i);
  }
  if (e.key.toLowerCase() === 'z') undo();
});
applyPalette();
start(levels[saveData.current] || levels[0]);
const game = new Phaser.Game({
  type: Phaser.CANVAS,
  parent: 'world',
  width: 1280,
  height: 760,
  transparent: true,
  scene: Bakery,
  banner: false,
  fps: { target: 60 },
  input: { touch: { capture: true } },
});
document.fonts.ready.then(() => render());
