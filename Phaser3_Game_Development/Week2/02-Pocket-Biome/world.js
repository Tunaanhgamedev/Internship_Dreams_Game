'use strict';
const T = THREE;
const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(1440, 850);
document.getElementById('world').append(renderer.domElement);
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-10, 10, 850 / 144, -850 / 144, 0.1, 100);
const sun = new T.DirectionalLight(0xffefcd, 2.15);
sun.position.set(-7, 12, 6);
scene.add(sun, new T.HemisphereLight(0xfff9f0, 0xaec6ed, 1.94));
const shapes = {
  ball: new T.DodecahedronGeometry(1),
  rock: new T.IcosahedronGeometry(1),
  box: new T.BoxGeometry(),
  hex: new T.CylinderGeometry(1, 1, 1, 6),
  cone: new T.ConeGeometry(1, 1, 7),
  root: new T.CylinderGeometry(1, 0.72, 1, 6),
  water: new T.CylinderGeometry(1, 1, 1, 6),
  shadow: new T.CylinderGeometry(1, 1, 1, 12),
};
const batches = {},
  matrix = new T.Object3D(),
  origin = new T.Object3D(),
  ray = new T.Raycaster();
const grassColors = ['#78be32', '#3ba84e', '#86c63d', '#45ad45', '#8db24c', '#8fba83'];
const coats = [
  ['#fff5e1', '#c17a3e', '#f49c25', '#f26d2a'],
  ['#a98162', '#d48c48', '#8b9c7b', '#85614b'],
  ['#855635', '#84513b', '#537aca', '#88552f'],
  ['#9d6135', '#c77443', '#65c4d4', '#d99540'],
  ['#ceb48c', '#eddbc0', '#e0a858', '#edb968'],
  ['#f8faff', '#aa9177', '#f08979', '#f0f3ff'],
];
let angle = 0.24,
  zoom = 1,
  viewer = null,
  hover = -1,
  dirty = true;
let pickMesh,
  pickCells = [],
  worldScale = 1;
const pickMaterial = new T.MeshBasicMaterial();
const ringLine = new T.LineLoop(
  new T.BufferGeometry().setFromPoints(
    Array.from(
      { length: 6 },
      (_, i) => new T.Vector3(0.96 * Math.sin((i * Math.PI) / 3), 0, 0.96 * Math.cos((i * Math.PI) / 3)),
    ),
  ),
  new T.LineBasicMaterial({ color: 0xffffda, depthTest: false }),
);
ringLine.renderOrder = 8;
scene.add(ringLine);
function part(key, color, x, y, z, w, h = w, d = w, tilt = 0, lean = 0) {
  matrix.position.set(x, y, z);
  matrix.scale.set(w, h, d);
  matrix.rotation.set(lean, 0, tilt);
  matrix.updateMatrix();
  (batches[key] ??= []).push([
    new T.Matrix4().multiplyMatrices(origin.matrix, matrix.matrix),
    new T.Color(color),
  ]);
}
function base(x = 0, y = 0, z = 0, scale = 1, yaw = 0) {
  origin.position.set(x, y, z);
  origin.rotation.y = yaw;
  origin.scale.setScalar(scale);
  origin.updateMatrix();
}
function flush() {
  for (const [key, items] of Object.entries(batches)) {
    let obj = scene.getObjectByName(key);
    if (!obj || obj.instanceMatrix.count < items.length) {
      if (obj) {
        scene.remove(obj);
        obj.dispose();
        obj.material.dispose();
      }
      const opacity = key === 'water' ? 0.72 : key === 'shadow' ? 0.19 : 1;
      const material = new T.MeshStandardMaterial({
        flatShading: true,
        roughness: 0.94,
        transparent: opacity < 1,
        opacity,
        depthWrite: opacity === 1,
      });
      obj = new T.InstancedMesh(shapes[key], material, Math.max(64, items.length * 2));
      obj.name = key;
      obj.frustumCulled = false;
      scene.add(obj);
    }
    obj.count = items.length;
    items.forEach(([m, c], i) => {
      obj.setMatrixAt(i, m);
      obj.setColorAt(i, c);
    });
    obj.instanceMatrix.needsUpdate = true;
    if (obj.instanceColor) obj.instanceColor.needsUpdate = true;
    obj.boundingSphere = null;
    items.length = 0;
  }
  dirty = true;
}
function specimen(k, z, dry = false) {
  const leaf = dry ? '#dc9f27' : grassColors[z];
  const [rabbit, deer, fish, fox] = coats[z];
  const oak = '#905135',
    white = '#fff8dd',
    black = '#2c2025';
  if (k === 0 && [1, 2].includes(z)) {
    for (let j = -2; j <= 2; j++) {
      const x = j * 0.14,
        y = 0.65 + 0.17 * Math.cos(j * 3);
      part('root', leaf, x, y / 2, 0, 0.035, y, 0.035);
      part(z === 1 ? 'hex' : 'ball', z === 1 ? '#935534' : '#dfac37', x, y, 0, 0.072, 0.21, 0.072);
    }
  } else if (k === 0 && z === 3) {
    for (let j = 0; j < 10; j++) {
      const a = (j * Math.PI) / 5;
      part(
        'ball',
        j % 2 ? leaf : '#a1ce2e',
        Math.sin(a) * 0.32,
        0.34,
        Math.cos(a) * 0.32,
        0.13,
        0.44,
        0.14,
        -Math.sin(a) * 0.89,
        Math.cos(a) * 0.89,
      );
    }
  } else if (k === 1 && z === 2) {
    part('hex', leaf, 0, 0.07, 0, 0.79, 0.1, 0.79);
    part('root', leaf, 0, 0.32, 0, 0.045, 0.62, 0.045);
    for (let j = 0; j < 9; j++) {
      const a = (j * 2 * Math.PI) / 9;
      part(
        'ball',
        j % 2 ? '#ff8fb7' : '#ffe0ef',
        Math.sin(a) * 0.27,
        0.68,
        Math.cos(a) * 0.27,
        0.16,
        0.35,
        0.16,
        -Math.sin(a),
        Math.cos(a),
      );
    }
    part('ball', '#ffbd27', 0, 0.78, 0, 0.2);
  } else if (k === 0) {
    for (let j = -3; j <= 3; j++)
      part(
        'cone',
        j % 2 ? leaf : dry ? '#efa640' : '#a5d447',
        j * 0.11,
        0.27,
        Math.cos(j * 3) * 0.17,
        0.14,
        0.63 - 0.045 * Math.abs(j),
        0.13,
        -j * 0.21,
      );
    for (let i = 0; i < 3; i++)
      part(
        'ball',
        z === 5 ? white : ['#fff3ba', '#ffad27', '#ff779b'][i],
        0.33 * (i - 1),
        0.54 - 0.08 * (i % 2),
        0.11,
        0.1,
      );
  } else if (k === 1 || k === 8) {
    const bark = z === 5 ? '#806257' : oak;
    part('root', bark, 0, 0.5, 0, 0.13, 1, 0.13);
    if (z === 1)
      for (let i = -1; i <= 1; i += 2)
        part('root', bark, i * 0.2, 0.25, 0.1, 0.06, 0.72, 0.06, i * 0.55);
    if (z === 5 && k === 8) {
      for (let j = -2; j <= 2; j++) {
        part('root', bark, j * 0.17, 0.43, 0, 0.05, 0.8, 0.05, -j * 0.36);
        part('ball', dry ? leaf : '#90b591', j * 0.3, 0.78, 0.15 * Math.sin(j), 0.31, 0.24, 0.24);
      }
    } else if (k === 8 && z === 0) {
      for (let i = 0; i < 3; i++) {
        const r = 0.77 - i * 0.15;
        part(
          'cone',
          dry ? leaf : ['#136f4b', '#239557', '#60bb54'][i],
          0,
          0.76 + 0.41 * i,
          0,
          r,
          1.13,
          r,
        );
      }
    } else if (z === 4 || (z === 2 && k === 8)) {
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        part(
          'ball',
          i % 2 ? leaf : dry ? leaf : '#45943a',
          Math.sin(a) * 0.45,
          1.28,
          Math.cos(a) * 0.45,
          0.23 + Math.abs(Math.sin(a)) * 0.36,
          0.19,
          0.23 + Math.abs(Math.cos(a)) * 0.36,
          -0.34 * Math.sin(a),
          0.34 * Math.cos(a),
        );
      }
    } else {
      for (const [x, y, r] of [
        [-0.32, 1.07, 0.53],
        [0.31, 1.04, 0.56],
        [0, 1.48, 0.56],
      ])
        part(
          'ball',
          dry ? leaf : y > 1.3 ? '#8fce37' : k === 1 ? leaf : '#2a9958',
          x,
          y,
          0,
          r,
          r * 0.92,
          r,
        );
    }
    if (k === 1 && !dry)
      for (let i = 0; i < 7; i++) {
        const a = i * 2.4;
        part(
          'ball',
          ['#f84232', '#f4ab36', '#ff8bb3', '#ffba26', '#ac5727', '#ff863a'][z],
          Math.sin(a) * 0.58,
          1.08 + (i % 3) * 0.16,
          Math.cos(a) * 0.58,
          0.13,
        );
      }
  } else if (k === 7) {
    for (const i of [-1, 1]) {
      const y = i === 1 ? 0.48 : 0.28;
      part('root', white, i * 0.23, y / 2, 0, 0.12, y, 0.12);
      part(
        'ball',
        ['#de5532', '#fdc679', '#704134', '#b76a30', '#e1bb95', '#d1b8a1'][z],
        i * 0.23,
        y,
        0,
        y * 0.86,
        y * 0.48,
        y * 0.86,
      );
      for (let j = -1; j < 2; j++) part('ball', white, i * 0.23 + j * 0.12, y * 1.37, 0.06, 0.046);
    }
  } else if (k === 9) {
    const wing = ['#fffce5', '#4bdbce', '#ffb141', '#179ef2', '#ffdb00', '#efd98c'][z];
    for (const i of [-1, 1]) {
      part('ball', '#382c3f', i * 0.37, 0.87, -0.13, 0.43, 0.17, 0.4, i * 0.61);
      part('ball', wing, i * 0.37, 0.909, -0.13, 0.39, 0.17, 0.34, i * 0.61);
      part('ball', wing, i * 0.28, 0.8, 0.29, 0.29, 0.13, 0.26, i * 0.46);
      part('ball', '#383029', i * 0.48, 1.119, -0.16, 0.075);
      part('root', '#3f3333', i * 0.1, 0.91, 0.42, 0.022, 0.26, 0.022, -i * 0.49);
    }
    part('ball', '#392c2f', 0, 0.76, 0, 0.107, 0.11, 0.53);
  } else if (k === 2) {
    part(
      'ball',
      ['#ffa916', '#f58b1b', '#ffe49b', '#77412d', '#263453', '#ffb92d'][z],
      0,
      0.68,
      0,
      0.34,
      0.33,
      0.5,
    );
    if (z === 2 || z === 5) part('ball', white, 0, 0.68, -0.39, 0.22);
    for (const i of [-1, 1]) {
      part('ball', black, 0, 0.68, i * 0.14, 0.346, 0.337, 0.097);
      part('ball', '#e5fcff', i * 0.32, 0.99, 0, 0.35, 0.11, 0.23, i * 0.55);
      part('ball', black, i * 0.125, 0.77, 0.43, 0.055);
      part('root', black, i * 0.14, 1.03, 0.35, 0.019, 0.23, 0.019, -i * 0.42);
    }
  } else if (k === 5) {
    part('ball', fish, 0, 0.21, 0, 0.27, 0.32, 0.58);
    part('cone', fish, 0, 0.23, -0.55, 0.31, 0.4, 0.14, 0, Math.PI / 2);
    part('cone', fish, 0, 0.52, 0, 0.12, 0.24, 0.23);
    for (const i of [-1, 1]) {
      part('ball', black, i * 0.17, 0.29, 0.36, 0.06);
      part('ball', '#ffe2a7', i * 0.24, 0.17, 0, 0.15, 0.08, 0.18);
    }
  } else {
    const fur = k === 3 ? rabbit : k === 4 ? deer : fox;
    const h = k === 4 ? 0.94 : k === 6 && z === 2 ? 0.45 : 0.61;
    if ((k === 3 && z === 3) || (k === 6 && [1, 3].includes(z))) {
      for (const sign of [-1, 1])
        for (let j = -1; j <= 1; j++)
          part('ball', '#503427', sign * 0.3, h * 0.76, j * 0.21, 0.064, 0.095, 0.06);
    }
    for (let i of [-1, 1]) {
      for (let j of [-1, 1]) part('box', fur, 0.18 * i, h * 0.27, 0.25 * j, 0.17, h * 0.56, 0.19);
      if (k === 4) {
        part('root', oak, 0.26 * i, h + 0.66, 0.32, 0.043, 0.59, 0.043, -0.36 * i);
        if (z !== 4) part('root', oak, 0.37 * i, h + 0.71, 0.32, 0.036, 0.23, 0.036, -1.02 * i);
        if (z === 2 || z === 5) part('ball', oak, 0.38 * i, h + 0.71, 0.32, 0.16, 0.22, 0.055);
      }
      const long = k === 3 && z !== 2;
      const short = (k === 6 && [1, 2, 5].includes(z)) || (k === 3 && z === 2);
      const earHeight = short ? 0.15 : long ? 0.42 : k === 6 && z === 4 ? 0.74 : 0.44;
      part(
        long || short ? 'ball' : 'cone',
        fur,
        i * 0.21,
        h + 0.4,
        0.43,
        0.13,
        earHeight,
        0.13,
        -i * 0.24,
      );
      if (!short)
        part('ball', '#ffa69b', i * 0.21, h + 0.46, 0.525, 0.06, long ? 0.26 : 0.1, 0.04, -i * 0.24);
    }
    part('ball', fur, 0, h * 0.66, 0, 0.36, 0.36, 0.55);
    part('ball', fur, 0, h, 0.38, 0.41, 0.39, 0.41);
    part('ball', white, 0, h - 0.09, 0.69, 0.24, 0.16, 0.16);
    part('ball', black, 0, h - 0.03, 0.84, 0.073);
    for (let i of [-1, 1]) part('ball', black, i * 0.205, h + 0.078, 0.69, 0.061);
    part('ball', k === 6 ? fur : white, 0, h * 0.84, -0.52, 0.2, 0.2, k === 6 ? 0.48 : 0.19, 0, 0.38);
    if (k === 6 && [0, 4, 5].includes(z)) part('ball', white, 0, h * 0.99, -0.88, 0.15);
    if (k === 6 && z === 2)
      for (const i of [-1, 1])
        part('box', white, i * 0.23, h - 0.04, 0.77, 0.32, 0.019, 0.025, i * 0.09);
  }
}
function rebuild(moves = [], t = 1) {
  pickCells = [];
  const z = viewer ? viewer.z : state.zone;
  if (viewer) {
    base(0, -0.85, 0, 1.22);
    specimen(viewer.k, z);
    part('hex', biomes[z][1], 0, -0.11, 0, 1.05, 0.21, 1.05);
  } else {
    const region = biomes[z];
    worldScale = Math.sqrt(37 / state.cells.length);
    for (const [i, c] of state.cells.entries()) {
      const top = height(c);
      base(c.x, top, c.z);
      const soil = 0.58 + ((i * 73) % 7) * 0.075;
      part('hex', region[3], 0, -0.22 - soil / 2, 0, 0.975, soil, 0.975);
      part('root', '#845a50', 0, -0.27 - soil, 0, 0.97, 0.34, 0.97);
      const green = new T.Color(c.kind === 'forest' ? region[2] : region[1]).multiplyScalar(
        0.9 + 0.04 * (i % 5),
      );
      part(
        'hex',
        c.kind === 'water' ? '#168ccc' : c.kind === 'hill' ? '#969b97' : green,
        0,
        -0.13,
        0,
        0.993,
        0.26,
        0.993,
      );
      pickCells.push(c);
      if (c.kind === 'water') {
        part('water', '#47e1ff', 0, 0.03, 0, 0.993, 0.13, 0.993);
        for (let j = 0; j < 3; j++)
          part(
            'box',
            '#b5ffff',
            Math.sin(i + j) * 0.43,
            0.108,
            j * 0.34 - 0.32,
            0.15 + j * 0.09,
            0.014,
            0.043,
          );
        const lower = nearby(state, c).find((v) => v.kind === 'water' && height(v) < top - 0.01);
        if (lower) {
          const dx = lower.x - c.x,
            dz = lower.z - c.z;
          base(c.x + dx * 0.5, top, c.z + dz * 0.5, 1, Math.atan2(dx, dz));
          part('water', '#63e5fc', 0, -0.02, 0, 0.38, 0.22, 0.34);
          part('box', '#e1ffff', 0, 0.105, -0.04, 0.045, 0.018, 0.32);
          for (const sign of [-1, 1]) {
            base(c.x + dx * 0.5, top, c.z + dz * 0.5, 1, Math.atan2(dx, dz));
            const wing = new T.Object3D();
            wing.position.set(sign * 0.068, 0.11, 0.09);
            wing.rotation.y = -sign * 0.75;
            wing.updateMatrix();
            origin.matrix.multiply(wing.matrix);
            part('box', '#e1ffff', 0, 0, 0, 0.047, 0.018, 0.215);
          }
        } else if (c.r === state.cells.at(-1).ring) {
          for (let j = -2; j <= 2; j++)
            part(
              'water',
              j % 2 ? '#79f5ff' : '#3bdafe',
              j * 0.165,
              -1.04,
              0.88 - Math.abs(j) * 0.05,
              0.112,
              2.32 - 0.1 * Math.abs(j),
              0.18,
            );
        }
      } else if (c.kind === 'hill') {
        part('rock', '#81869a', 0, 0.4, 0, 0.78, 0.94, 0.69);
        part('cone', '#f7faff', 0, 1.01, 0, 0.46, 0.65, 0.46);
        part('rock', '#abaeab', 0.43, 0.21, 0.28, 0.38);
      } else {
        for (let j = 0; j < 4; j++) {
          const a = i * 1.94 + j * 0.7;
          part(
            'cone',
            z === 5 ? '#cbdced' : j % 2 ? '#76ac36' : '#bacc4d',
            0.64 * Math.sin(a),
            0.1,
            0.64 * Math.cos(a),
            0.065,
            0.24,
            0.06,
            0.24,
          );
          if ((j + i) % 5 === 0)
            part(
              'ball',
              i % 2 ? '#fff7cd' : '#ffbf31',
              0.64 * Math.sin(a),
              0.24,
              0.64 * Math.cos(a),
              0.067,
            );
        }
      }
      base(c.x, top, c.z);
      if (c.sp >= 0) {
        part('shadow', '#18211e', 0.08, 0.02, 0.06, 0.56, 0.02, 0.4);
        const scale = isPlant(c.sp) ? 0.48 + 0.15 * Math.min(c.age, 4) : 0.92;
        const travel = t < 1 && moves.find((move) => move.to === c);
        if (travel) {
          const from = travel.from;
          const hop = c.sp === 5 ? 0 : Math.sin(t * Math.PI) * 0.37;
          base(
            from.x + (c.x - from.x) * t,
            height(from) * (1 - t) + top * t + 0.03 + hop,
            from.z + (c.z - from.z) * t,
            scale,
            Math.atan2(c.x - from.x, c.z - from.z),
          );
        } else base(c.x, top + 0.03, c.z, scale, ((i % 3) - 1) * 0.57 + 0.26);
        specimen(c.sp, z, c.dry > 0);
        if (c.kind === 'forest') {
          base(c.x - 0.45, top, c.z + 0.4, scale * 0.54);
          specimen(8, z, c.dry > 0);
        }
      }
      if (c.litter) {
        base(c.x + 0.39, top + 0.14, c.z + 0.42);
        part('box', '#a05135', 0, 0, 0, 0.46, 0.17, 0.29, 0.32);
        part('box', '#ff8357', -0.12, 0.15, 0, 0.22, 0.07, 0.37, -0.4);
      }
    }
  }
  flush();
  if (t < 1) {
    paint();
    return;
  }
  if (pickMesh) pickMesh.dispose();
  pickMesh = new T.InstancedMesh(shapes.hex, pickMaterial, pickCells.length);
  pickCells.forEach((c, i) =>
    pickMesh.setMatrixAt(i, new T.Matrix4().makeTranslation(c.x, height(c) - 0.5, c.z)),
  );
  hover = -1;
  ringLine.visible = false;
  paint();
}
function paint() {
  const a = viewer ? viewer.angle : angle;
  camera.zoom = viewer ? viewer.zoom * 3.2 : zoom * worldScale * 0.81;
  const y = viewer ? 0 : -0.33;
  const distance = viewer ? 1 : 1 / worldScale;
  camera.far = 100 * distance;
  camera.position.set(
    22 * Math.sin(a) * distance,
    y + (viewer ? 9 : 15) * distance,
    22 * Math.cos(a) * distance,
  );
  camera.lookAt(0, y, 0);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  camera.setViewOffset(1440, 850, viewer ? 255 : -57, viewer ? -12 : 28, 1440, 850);
  renderer.render(scene, camera);
  dirty = false;
}
function project(c, dy = 0.15) {
  const p = new T.Vector3(c.x, height(c) + dy, c.z).project(camera);
  return { x: 720 * (1 + p.x), y: 425 * (1 - p.y) };
}
function pick(x, y) {
  ray.setFromCamera(new T.Vector2(x / 720 - 1, 1 - y / 425), camera);
  return ray.intersectObject(pickMesh, false)[0]?.instanceId ?? -1;
}
function highlight(i) {
  if (i === hover) return;
  hover = i;
  ringLine.visible = i >= 0;
  if (i >= 0) {
    const c = pickCells[i];
    ringLine.position.set(c.x, height(c) + 0.14, c.z);
  }
  dirty = true;
}
