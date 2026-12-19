import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_ASSETS = path.join(ROOT_DIR, 'public', 'assets');

// ============================================================================
// 1. Minimal Pure-Node RGBA PNG Encoder (CRC32 + Deflate)
// ============================================================================
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

class PixelSurface {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.data = new Uint8Array(width * height * 4);
  }

  setPixel(x, y, hex, alpha = 255) {
    const ix = x | 0;
    const iy = y | 0;
    if (ix < 0 || iy < 0 || ix >= this.width || iy >= this.height) return;
    const idx = (iy * this.width + ix) * 4;
    this.data[idx] = (hex >>> 16) & 0xff;
    this.data[idx + 1] = (hex >>> 8) & 0xff;
    this.data[idx + 2] = hex & 0xff;
    this.data[idx + 3] = alpha;
  }

  getPixelRGBA(x, y) {
    const ix = Math.max(0, Math.min(this.width - 1, x | 0));
    const iy = Math.max(0, Math.min(this.height - 1, y | 0));
    const idx = (iy * this.width + ix) * 4;
    return [
      this.data[idx],
      this.data[idx + 1],
      this.data[idx + 2],
      this.data[idx + 3],
    ];
  }

  setPixelRGBA(x, y, r, g, b, a) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
    const idx = (y * this.width + x) * 4;
    this.data[idx] = r;
    this.data[idx + 1] = g;
    this.data[idx + 2] = b;
    this.data[idx + 3] = a;
  }

  fillRect(x, y, w, h, hex, alpha = 255) {
    for (let py = y; py < y + h; py++) {
      for (let px = x; px < x + w; px++) {
        this.setPixel(px, py, hex, alpha);
      }
    }
  }

  strokeRect(x, y, w, h, hex, alpha = 255) {
    for (let px = x; px < x + w; px++) {
      this.setPixel(px, y, hex, alpha);
      this.setPixel(px, y + h - 1, hex, alpha);
    }
    for (let py = y; py < y + h; py++) {
      this.setPixel(x, py, hex, alpha);
      this.setPixel(x + w - 1, py, hex, alpha);
    }
  }

  fillCircle(cx, cy, r, hex, alpha = 255) {
    const r2 = r * r;
    for (let py = Math.floor(cy - r); py <= Math.ceil(cy + r); py++) {
      for (let px = Math.floor(cx - r); px <= Math.ceil(cx + r); px++) {
        const dx = px - cx;
        const dy = py - cy;
        if (dx * dx + dy * dy <= r2) {
          this.setPixel(px, py, hex, alpha);
        }
      }
    }
  }

  blit(src, dstX, dstY) {
    for (let y = 0; y < src.height; y++) {
      for (let x = 0; x < src.width; x++) {
        const [r, g, b, a] = src.getPixelRGBA(x, y);
        if (a > 0) {
          this.setPixelRGBA(dstX + x, dstY + y, r, g, b, a);
        }
      }
    }
  }

  toPNG() {
    const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(this.width, 0);
    ihdr.writeUInt32BE(this.height, 4);
    ihdr[8] = 8; // bit depth
    ihdr[9] = 6; // RGBA
    ihdr[10] = 0;
    ihdr[11] = 0;
    ihdr[12] = 0;

    const stride = this.width * 4 + 1;
    const raw = Buffer.alloc(stride * this.height);
    for (let y = 0; y < this.height; y++) {
      const rowStart = y * stride;
      raw[rowStart] = 0; // filter type None
      const srcStart = y * this.width * 4;
      Buffer.from(this.data.buffer, srcStart, this.width * 4).copy(raw, rowStart + 1);
    }

    const compressed = zlib.deflateSync(raw, { level: 9 });
    return Buffer.concat([
      signature,
      makeChunk('IHDR', ihdr),
      makeChunk('IDAT', compressed),
      makeChunk('IEND', Buffer.alloc(0)),
    ]);
  }
}

// ============================================================================
// 2. Extruded 32x32 Terrain Tileset Generator (margin: 1, spacing: 2)
// ============================================================================
function extrudeTile(tile32, destSurface, slotCol, slotRow) {
  const ox = slotCol * 34 + 1;
  const oy = slotRow * 34 + 1;

  // Inner 32x32
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const [r, g, b, a] = tile32.getPixelRGBA(x, y);
      destSurface.setPixelRGBA(ox + x, oy + y, r, g, b, a);
    }
  }
  // Top & bottom 1px border
  for (let x = 0; x < 32; x++) {
    const top = tile32.getPixelRGBA(x, 0);
    const bot = tile32.getPixelRGBA(x, 31);
    destSurface.setPixelRGBA(ox + x, oy - 1, ...top);
    destSurface.setPixelRGBA(ox + x, oy + 32, ...bot);
  }
  // Left & right 1px border
  for (let y = 0; y < 32; y++) {
    const left = tile32.getPixelRGBA(0, y);
    const right = tile32.getPixelRGBA(31, y);
    destSurface.setPixelRGBA(ox - 1, oy + y, ...left);
    destSurface.setPixelRGBA(ox + 32, oy + y, ...right);
  }
  // 4 corners
  destSurface.setPixelRGBA(ox - 1, oy - 1, ...tile32.getPixelRGBA(0, 0));
  destSurface.setPixelRGBA(ox + 32, oy - 1, ...tile32.getPixelRGBA(31, 0));
  destSurface.setPixelRGBA(ox - 1, oy + 32, ...tile32.getPixelRGBA(0, 31));
  destSurface.setPixelRGBA(ox + 32, oy + 32, ...tile32.getPixelRGBA(31, 31));
}

function buildTerrainTileset() {
  const cols = 8;
  const rows = 2;
  const sheet = new PixelSurface(cols * 34, rows * 34);
  const tiles = Array.from({ length: 16 }, () => new PixelSurface(32, 32));

  // Tile 0 (GID 1): Grass-topped valley earth
  {
    const t = tiles[0];
    t.fillRect(0, 0, 32, 32, 0x5c3a24);
    // Soil pebbles
    for (let y = 10; y < 31; y += 5) {
      for (let x = (y % 2) * 3; x < 30; x += 7) {
        t.fillRect(x, y, 3, 2, 0x472b19);
        t.setPixel(x + 1, y, 0x734b30);
      }
    }
    // Lush emerald top grass + overhang blades
    t.fillRect(0, 0, 32, 7, 0x22c55e);
    t.fillRect(0, 0, 32, 2, 0x86efac);
    t.fillRect(0, 6, 32, 3, 0x15803d);
    for (let x = 1; x < 31; x += 4) {
      const drop = (x % 8 === 1) ? 4 : 2;
      t.fillRect(x, 7, 2, drop, 0x16a34a);
    }
  }

  // Tile 1 (GID 2): Deep earth fill
  {
    const t = tiles[1];
    t.fillRect(0, 0, 32, 32, 0x472b19);
    for (let y = 3; y < 30; y += 6) {
      for (let x = (y % 4) + 1; x < 29; x += 8) {
        t.fillRect(x, y, 4, 3, 0x382011);
        t.setPixel(x + 1, y + 1, 0x5c3a24);
      }
    }
  }

  // Tile 2 (GID 3): Cliff slate stone brick
  {
    const t = tiles[2];
    t.fillRect(0, 0, 32, 32, 0x334155);
    t.strokeRect(0, 0, 32, 16, 0x1e293b);
    t.strokeRect(0, 16, 32, 16, 0x1e293b);
    t.fillRect(15, 0, 2, 16, 0x1e293b);
    t.fillRect(7, 16, 2, 16, 0x1e293b);
    t.fillRect(23, 16, 2, 16, 0x1e293b);
    t.fillRect(2, 2, 11, 2, 0x475569);
    t.fillRect(18, 2, 11, 2, 0x475569);
    t.fillRect(10, 18, 11, 2, 0x475569);
  }

  // Tile 3 (GID 4): Floating vine-draped stone block (Hình 1 signature platform)
  {
    const t = tiles[3];
    t.fillRect(0, 2, 32, 26, 0x475569);
    t.fillRect(2, 28, 28, 4, 0x1e293b);
    t.strokeRect(0, 4, 32, 24, 0x1e293b);
    // Mossy grass cap
    t.fillRect(0, 0, 32, 6, 0x22c55e);
    t.fillRect(0, 0, 32, 2, 0x86efac);
    // Hanging vines
    t.fillRect(4, 6, 2, 18, 0x15803d);
    t.fillRect(5, 10, 2, 10, 0x22c55e);
    t.fillRect(24, 6, 2, 20, 0x15803d);
    t.fillRect(23, 14, 2, 9, 0x22c55e);
  }

  // Tile 4 (GID 5): Peak obsidian rune block (Room 04 Boss arena)
  {
    const t = tiles[4];
    t.fillRect(0, 0, 32, 32, 0x191f34);
    t.strokeRect(0, 0, 32, 32, 0x0d111f);
    t.fillRect(0, 0, 32, 3, 0x313e63);
    // Glowing rune inlay
    t.strokeRect(8, 9, 16, 14, 0x4c1d95);
    t.fillRect(13, 14, 6, 4, 0xe11d48);
  }

  // Tile 5 (GID 6): One-way wooden moss bridge (jump UP through!)
  {
    const t = tiles[5];
    t.fillRect(0, 0, 32, 9, 0x92400e);
    t.fillRect(0, 0, 32, 3, 0xd97706);
    t.fillRect(0, 8, 32, 2, 0x451a03);
    for (let x = 7; x < 31; x += 8) {
      t.fillRect(x, 0, 1, 9, 0x451a03);
    }
    // Support struts underneath (semi-open silhouette)
    t.fillRect(4, 10, 3, 6, 0x78350f);
    t.fillRect(25, 10, 3, 6, 0x78350f);
    t.fillRect(2, 0, 5, 2, 0x4ade80);
    t.fillRect(20, 0, 6, 2, 0x4ade80);
  }

  // Tile 6 (GID 7): One-way rune stone ledge (Room 03 & Room 04 dodge ledges)
  {
    const t = tiles[6];
    t.fillRect(0, 0, 32, 10, 0x3b496b);
    t.fillRect(0, 0, 32, 2, 0x7dd3fc);
    t.fillRect(0, 9, 32, 2, 0x172038);
    t.fillRect(6, 4, 4, 2, 0x38bdf8);
    t.fillRect(22, 4, 4, 2, 0x38bdf8);
    t.fillRect(4, 11, 24, 3, 0x1e293b);
  }

  // Tile 7 (GID 8): Crystal/Iron Hazard Spikes
  {
    const t = tiles[7];
    for (let s = 0; s < 4; s++) {
      const bx = s * 8;
      for (let h = 0; h < 18; h++) {
        const half = Math.max(1, Math.floor((18 - h) / 4.5));
        t.fillRect(bx + 4 - half, 31 - h, half * 2, 1, h > 11 ? 0xfda4af : 0x94a3b8);
        t.setPixel(bx + 4 - half, 31 - h, 0xf8fafc);
        if (h > 12) t.setPixel(bx + 4, 31 - h, 0xe11d48);
      }
    }
    t.fillRect(0, 29, 32, 3, 0x334155);
  }

  // Tile 8 (GID 9): Decor wildflowers & grass tufts
  {
    const t = tiles[8];
    for (let x = 3; x < 29; x += 5) {
      const h = 6 + (x % 4) * 2;
      t.fillRect(x, 32 - h, 2, h, 0x22c55e);
    }
    t.fillRect(8, 21, 3, 3, 0xfbbf24);
    t.fillRect(21, 23, 3, 3, 0xf43f5e);
  }

  // Tile 9 (GID 10): Decor hanging ceiling vines
  {
    const t = tiles[9];
    t.fillRect(5, 0, 2, 24, 0x15803d);
    t.fillRect(6, 5, 2, 12, 0x4ade80);
    t.fillRect(16, 0, 2, 16, 0x166534);
    t.fillRect(25, 0, 2, 28, 0x15803d);
    t.fillRect(24, 10, 2, 12, 0x4ade80);
  }

  // Tile 10 (GID 11): Decor directional wooden signpost (Right)
  {
    const t = tiles[10];
    t.fillRect(14, 10, 4, 22, 0x78350f);
    t.fillRect(6, 11, 18, 8, 0xb45309);
    t.fillRect(24, 13, 3, 4, 0xb45309);
    t.fillRect(27, 14, 2, 2, 0xfbbf24);
    t.fillRect(9, 14, 11, 2, 0xfef3c7);
  }

  // Tile 11 (GID 12): Decor ancient stone pillar
  {
    const t = tiles[11];
    t.fillRect(8, 0, 16, 32, 0x27324a);
    t.fillRect(6, 0, 20, 4, 0x3b496b);
    t.fillRect(6, 28, 20, 4, 0x3b496b);
    t.fillRect(11, 4, 2, 24, 0x182032);
    t.fillRect(19, 4, 2, 24, 0x182032);
  }

  // Tile 12 (GID 13): Decor glowing cyan lantern post
  {
    const t = tiles[12];
    t.fillRect(15, 12, 2, 20, 0x334155);
    t.fillRect(12, 6, 8, 8, 0x0ea5e9);
    t.fillRect(14, 8, 4, 4, 0xe0f2fe);
    t.strokeRect(11, 5, 10, 10, 0x1e293b);
  }

  for (let i = 0; i < 16; i++) {
    extrudeTile(tiles[i], sheet, i % cols, Math.floor(i / cols));
  }
  return sheet;
}

// ============================================================================
// 3. Texture Atlas Generator (characters.png + characters.json)
// ============================================================================
function drawAdventurer(surface, ox, oy, pose, step) {
  // pose: 'idle' | 'run' | 'jump' | 'fall' | 'dash' | 'attack'
  const bob = (pose === 'idle' && (step === 1 || step === 2)) ? 1 : 0;
  const runLiftL = pose === 'run' ? [0, -3, -1, 0, 1, 0][step % 6] : 0;
  const runLiftR = pose === 'run' ? [0, 1, 0, 0, -3, -1][step % 6] : 0;
  const lean = (pose === 'run' || pose === 'dash' || pose === 'attack') ? 1 : 0;

  if (pose === 'dash') {
    // Wind streak silhouette trails
    surface.fillRect(ox + 1, oy + 10, 9, 2, 0x38bdf8, 210);
    surface.fillRect(ox + 0, oy + 16, 11, 2, 0xe0f2fe, 220);
    surface.fillRect(ox + 2, oy + 22, 8, 2, 0xe11d48, 220);
  }

  // Flowing Crimson Scarf tail behind head/shoulders (Signature detail!)
  const scarfWave = (step % 2 === 0) ? 0 : 1;
  if (pose === 'dash' || pose === 'run') {
    surface.fillRect(ox + 3, oy + 11 + scarfWave, 8, 3, 0xe11d48);
    surface.fillRect(ox + 1, oy + 12 - scarfWave, 4, 2, 0xf43f5e);
  } else if (pose === 'fall') {
    surface.fillRect(ox + 6, oy + 6 + scarfWave, 5, 5, 0xe11d48);
  } else {
    surface.fillRect(ox + 6, oy + 12 + bob + scarfWave, 5, 4, 0xe11d48);
    surface.fillRect(ox + 5, oy + 15 + bob, 3, 3, 0xbe123c);
  }

  // Boots & legs
  const legYL = oy + 24 + runLiftL + (pose === 'jump' ? -2 : 0);
  const legYR = oy + 24 + runLiftR + (pose === 'jump' ? -1 : 0);
  surface.fillRect(ox + 11 + lean, legYL, 4, 6, 0x334155);
  surface.fillRect(ox + 11 + lean, legYL + 4, 5, 3, 0x78350f);
  surface.fillRect(ox + 17 + lean, legYR, 4, 6, 0x1e293b);
  surface.fillRect(ox + 17 + lean, legYR + 4, 5, 3, 0x92400e);

  // Explorer tunic & belt
  surface.fillRect(ox + 10 + lean, oy + 14 + bob, 12, 10, 0x2563eb);
  surface.fillRect(ox + 12 + lean, oy + 15 + bob, 8, 7, 0x3b82f6);
  surface.fillRect(ox + 10 + lean, oy + 21 + bob, 12, 2, 0x78350f);
  surface.fillRect(ox + 15 + lean, oy + 21 + bob, 3, 2, 0xfbbf24);

  // Crimson Scarf collar + Head + Adventurer hair & headband
  surface.fillRect(ox + 10 + lean, oy + 12 + bob, 12, 3, 0xe11d48);
  surface.fillRect(ox + 11 + lean, oy + 4 + bob, 10, 8, 0xfdba74);
  // Hair & Crimson Headband
  surface.fillRect(ox + 10 + lean, oy + 2 + bob, 11, 3, 0x7c2d12);
  surface.fillRect(ox + 10 + lean, oy + 5 + bob, 12, 2, 0xe11d48);
  // Determined eyes facing right
  surface.fillRect(ox + 18 + lean, oy + 8 + bob, 2, 2, 0x0f172a);
  surface.setPixel(ox + 18 + lean, oy + 8 + bob, 0xffffff);

  // Arms / Sword during attack
  if (pose === 'attack') {
    surface.fillRect(ox + 21, oy + 14, 5, 3, 0xfdba74);
    // Gleaming sword blade
    surface.fillRect(ox + 24, oy + 12 - step * 2, 7, 3, 0xe2e8f0);
    surface.fillRect(ox + 23, oy + 11 - step * 2, 2, 5, 0xfbbf24);
  } else {
    const armOffset = pose === 'run' ? (step % 2 === 0 ? -1 : 1) : 0;
    surface.fillRect(ox + 9 + lean, oy + 15 + bob + armOffset, 3, 6, 0xfdba74);
    surface.fillRect(ox + 20 + lean, oy + 15 + bob - armOffset, 3, 6, 0xfdba74);
  }
}

function drawPatrolEnemy(surface, ox, oy, step, isHit = false) {
  const bob = step % 2;
  // Armored Shadow Crawler
  const shellMain = isHit ? 0xf8fafc : 0x581c87;
  const shellHi = isHit ? 0xffffff : 0x9333ea;
  const legCol = 0x1e1b4b;

  // Spiky Crystal Crest
  surface.fillRect(ox + 9, oy + 6 + bob, 14, 4, shellHi);
  surface.fillRect(ox + 12, oy + 3 + bob, 3, 4, 0xf43f5e);
  surface.fillRect(ox + 18, oy + 4 + bob, 3, 3, 0xf43f5e);

  // Carapace body
  surface.fillRect(ox + 5, oy + 10 + bob, 22, 14, shellMain);
  surface.fillRect(ox + 7, oy + 11 + bob, 18, 4, shellHi);
  surface.strokeRect(ox + 5, oy + 10 + bob, 22, 14, 0x0f172a);

  // Glowing Amber Eyes
  surface.fillRect(ox + 20, oy + 15 + bob, 4, 3, 0xfbbf24);
  surface.setPixel(ox + 22, oy + 16 + bob, 0xef4444);

  // Animated Stalker Legs
  const stride = (step % 2 === 0) ? 0 : 2;
  surface.fillRect(ox + 7 + stride, oy + 24, 3, 6, legCol);
  surface.fillRect(ox + 14, oy + 24, 3, 6 - bob, legCol);
  surface.fillRect(ox + 21 - stride, oy + 24, 3, 6, legCol);
}

function drawShadowBoss(surface, ox, oy, pose, step) {
  // 64x64 Towering Obsidian Warden
  const kneel = pose === 'cooldown' ? 6 : 0;
  const bob = pose === 'idle' ? (step % 2) * 2 : 0;
  const lean = pose === 'charge' ? 5 : 0;

  // Dark aura cape
  surface.fillRect(ox + 10 - lean, oy + 18 + bob + kneel, 36, 36 - kneel, 0x1e1b4b);
  surface.fillRect(ox + 6 - lean, oy + 26 + bob + kneel, 10, 24 - kneel, 0x312e81);

  // Heavy greaves
  const stride = pose === 'move' ? (step % 2 === 0 ? -3 : 3) : 0;
  surface.fillRect(ox + 18 + stride, oy + 48, 10, 14, 0x0f172a);
  surface.fillRect(ox + 36 - stride, oy + 48, 10, 14, 0x0f172a);
  surface.fillRect(ox + 18 + stride, oy + 58, 12, 4, 0x475569);
  surface.fillRect(ox + 36 - stride, oy + 58, 12, 4, 0x475569);

  // Obsidian Torso Armor + Glowing Crimson Core
  surface.fillRect(ox + 14 + lean, oy + 20 + bob + kneel, 34, 28 - Math.floor(kneel / 2), 0x1e293b);
  surface.strokeRect(ox + 14 + lean, oy + 20 + bob + kneel, 34, 28 - Math.floor(kneel / 2), 0x090d16);
  // Spiked Pauldrons
  surface.fillRect(ox + 9 + lean, oy + 17 + bob + kneel, 12, 10, 0x334155);
  surface.fillRect(ox + 41 + lean, oy + 17 + bob + kneel, 12, 10, 0x334155);
  // Core heart crystal
  const coreColor = pose === 'charge' ? 0xff2a55 : (pose === 'cooldown' ? 0x64748b : 0xe11d48);
  surface.fillRect(ox + 27 + lean, oy + 28 + bob + kneel, 10, 10, coreColor);
  surface.fillRect(ox + 30 + lean, oy + 31 + bob + kneel, 4, 4, 0xfecdd3);

  // Horned Crown Helmet
  surface.fillRect(ox + 20 + lean, oy + 7 + bob + kneel, 22, 15, 0x0f172a);
  // Twin curved horns
  surface.fillRect(ox + 15 + lean, oy + 2 + bob + kneel, 5, 9, 0x94a3b8);
  surface.fillRect(ox + 42 + lean, oy + 2 + bob + kneel, 5, 9, 0x94a3b8);
  // Visor eyes
  const eyeColor = pose === 'cooldown' ? 0x38bdf8 : 0xf43f5e;
  surface.fillRect(ox + 31 + lean, oy + 13 + bob + kneel, 9, 3, eyeColor);

  // Giant Shadow Greatsword / Charge Lance
  if (pose === 'charge') {
    surface.fillRect(ox + 44, oy + 27, 19, 6, 0xe11d48);
    surface.fillRect(ox + 46, oy + 29, 16, 2, 0xffffff);
  } else {
    surface.fillRect(ox + 48, oy + 12 + kneel, 6, 38 - kneel, 0x475569);
    surface.fillRect(ox + 50, oy + 14 + kneel, 2, 32 - kneel, 0xe11d48);
  }
}

function buildCharactersAtlas() {
  const atlas = new PixelSurface(512, 512);
  const frames = {};

  let cursorX = 2;
  let cursorY = 2;
  let rowMaxH = 0;

  function allocFrame(name, w, h, drawFn) {
    if (cursorX + w + 2 > 512) {
      cursorX = 2;
      cursorY += rowMaxH + 4;
      rowMaxH = 0;
    }
    const sub = new PixelSurface(w, h);
    drawFn(sub);
    atlas.blit(sub, cursorX, cursorY);
    frames[name] = {
      frame: { x: cursorX, y: cursorY, w, h },
      rotated: false,
      trimmed: false,
      spriteSourceSize: { x: 0, y: 0, w, h },
      sourceSize: { w, h },
    };
    cursorX += w + 4;
    rowMaxH = Math.max(rowMaxH, h);
  }

  // Player animations
  for (let i = 0; i < 4; i++) allocFrame(`player_idle_${i}`, 32, 32, (s) => drawAdventurer(s, 0, 0, 'idle', i));
  for (let i = 0; i < 6; i++) allocFrame(`player_run_${i}`, 32, 32, (s) => drawAdventurer(s, 0, 0, 'run', i));
  for (let i = 0; i < 2; i++) allocFrame(`player_jump_${i}`, 32, 32, (s) => drawAdventurer(s, 0, 0, 'jump', i));
  for (let i = 0; i < 2; i++) allocFrame(`player_fall_${i}`, 32, 32, (s) => drawAdventurer(s, 0, 0, 'fall', i));
  for (let i = 0; i < 2; i++) allocFrame(`player_dash_${i}`, 32, 32, (s) => drawAdventurer(s, 0, 0, 'dash', i));
  for (let i = 0; i < 3; i++) allocFrame(`player_attack_${i}`, 32, 32, (s) => drawAdventurer(s, 0, 0, 'attack', i));

  // Slash FX (40x32)
  for (let i = 0; i < 3; i++) {
    allocFrame(`slash_fx_${i}`, 40, 32, (s) => {
      const r = 14 + i * 2;
      for (let y = 3; y < 29; y++) {
        for (let x = 8; x < 38; x++) {
          const dx = x - 12;
          const dy = y - 16;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (dx > 2 && Math.abs(d - r) < 3.2 - i * 0.6) {
            s.setPixel(x, y, d > r ? 0xffffff : 0x38bdf8, 240 - i * 40);
          }
        }
      }
    });
  }

  // Patrol Enemy
  for (let i = 0; i < 4; i++) allocFrame(`enemy_walk_${i}`, 32, 32, (s) => drawPatrolEnemy(s, 0, 0, i, false));
  allocFrame('enemy_hit_0', 32, 32, (s) => drawPatrolEnemy(s, 0, 0, 0, true));

  // Shadow Boss (64x64)
  for (let i = 0; i < 4; i++) allocFrame(`boss_idle_${i}`, 64, 64, (s) => drawShadowBoss(s, 0, 0, 'idle', i));
  for (let i = 0; i < 4; i++) allocFrame(`boss_move_${i}`, 64, 64, (s) => drawShadowBoss(s, 0, 0, 'move', i));
  for (let i = 0; i < 2; i++) allocFrame(`boss_charge_${i}`, 64, 64, (s) => drawShadowBoss(s, 0, 0, 'charge', i));
  for (let i = 0; i < 2; i++) allocFrame(`boss_cooldown_${i}`, 64, 64, (s) => drawShadowBoss(s, 0, 0, 'cooldown', i));

  // Golden Coins (16x16, 4 spin frames)
  const coinWidths = [12, 8, 4, 8];
  for (let i = 0; i < 4; i++) {
    allocFrame(`coin_${i}`, 16, 16, (s) => {
      const cw = coinWidths[i];
      const left = Math.floor((16 - cw) / 2);
      s.fillRect(left, 2, cw, 12, 0xf59e0b);
      s.fillRect(left + 1, 3, Math.max(1, cw - 2), 10, 0xfbbf24);
      if (cw >= 8) {
        s.fillRect(left + 2, 4, 2, 4, 0xfef9c3);
        s.fillRect(7, 5, 2, 6, 0xd97706);
      }
      s.strokeRect(left, 2, cw, 12, 0x92400e);
    });
  }

  // Bullet Orb (16x16) for BulletPool
  for (let i = 0; i < 2; i++) {
    allocFrame(`bullet_${i}`, 16, 16, (s) => {
      s.fillCircle(8, 8, 5 + (i % 2), 0xe11d48);
      s.fillCircle(8, 8, 3, 0xfef2f2);
    });
  }

  // Checkpoint Obelisk (32x48)
  allocFrame('checkpoint_idle_0', 32, 48, (s) => {
    s.fillRect(6, 42, 20, 6, 0x334155);
    s.fillRect(10, 10, 12, 32, 0x475569);
    s.fillRect(12, 6, 8, 4, 0x64748b);
    s.strokeRect(13, 18, 6, 12, 0x1e293b);
  });
  for (let i = 0; i < 2; i++) {
    allocFrame(`checkpoint_active_${i}`, 32, 48, (s) => {
      s.fillRect(6, 42, 20, 6, 0x334155);
      s.fillRect(10, 10, 12, 32, 0x475569);
      s.fillRect(12, 6, 8, 4, 0x94a3b8);
      // Glowing cyan/gold rune crystal
      s.fillRect(13, 16, 6, 14, i === 0 ? 0x38bdf8 : 0x7dd3fc);
      s.fillRect(14, 4 - i, 4, 4, 0xfbbf24);
    });
  }

  // Hearts (24x24)
  const heartMask = [
    '..XXXX....XXXX..',
    '.XXXXXX..XXXXXX.',
    'XXXXXXXXXXXXXXXX',
    'XXXXXXXXXXXXXXXX',
    'XXXXXXXXXXXXXXXX',
    '.XXXXXXXXXXXXXX.',
    '..XXXXXXXXXXXX..',
    '...XXXXXXXXXX...',
    '....XXXXXXXX....',
    '.....XXXXXX.....',
    '......XXXX......',
    '.......XX.......',
  ];
  for (const [key, fill, hi, border] of [
    ['heart_full', 0xe11d48, 0xfda4af, 0x881337],
    ['heart_empty', 0x1e293b, 0x334155, 0x0f172a],
  ]) {
    allocFrame(key, 24, 24, (s) => {
      for (let r = 0; r < heartMask.length; r++) {
        for (let c = 0; c < 16; c++) {
          if (heartMask[r][c] === 'X') {
            s.setPixel(4 + c, 6 + r, fill);
          }
        }
      }
      s.fillRect(7, 8, 3, 2, hi);
      s.strokeRect(3, 5, 18, 14, border, 0); // keep crisp pixel silhouette
    });
  }

  // Crisp Pixel HUD Icons (24x24 - No Emojis!)
  allocFrame('icon_pause', 24, 24, (s) => {
    s.fillRect(6, 5, 4, 14, 0xf8fafc);
    s.fillRect(14, 5, 4, 14, 0xf8fafc);
  });
  allocFrame('icon_sound_on', 24, 24, (s) => {
    s.fillRect(4, 9, 4, 6, 0xf8fafc);
    s.fillRect(8, 7, 3, 10, 0xf8fafc);
    s.fillRect(11, 5, 2, 14, 0xf8fafc);
    s.fillRect(16, 8, 2, 8, 0x38bdf8);
    s.fillRect(19, 6, 2, 12, 0x38bdf8);
  });
  allocFrame('icon_sound_off', 24, 24, (s) => {
    s.fillRect(4, 9, 4, 6, 0x94a3b8);
    s.fillRect(8, 7, 3, 10, 0x94a3b8);
    s.fillRect(11, 5, 2, 14, 0x94a3b8);
    for (let i = 0; i < 8; i++) {
      s.fillRect(15 + i, 8 + i, 2, 2, 0xf43f5e);
      s.fillRect(15 + i, 15 - i, 2, 2, 0xf43f5e);
    }
  });
  allocFrame('icon_gamepad', 24, 24, (s) => {
    s.fillRect(3, 7, 18, 10, 0xe2e8f0);
    s.fillRect(6, 10, 4, 2, 0x0f172a);
    s.fillRect(7, 9, 2, 4, 0x0f172a);
    s.fillRect(15, 9, 2, 2, 0xe11d48);
    s.fillRect(17, 11, 2, 2, 0x38bdf8);
  });
  allocFrame('icon_skull', 16, 16, (s) => {
    s.fillRect(4, 2, 8, 8, 0xf43f5e);
    s.fillRect(5, 10, 6, 3, 0xf43f5e);
    s.fillRect(5, 5, 2, 2, 0x090d16);
    s.fillRect(9, 5, 2, 2, 0x090d16);
  });

  // Pooled Particle Pixels (8x8)
  for (const [name, col] of [
    ['particle_gold', 0xfbbf24],
    ['particle_crimson', 0xf43f5e],
    ['particle_cyan', 0x38bdf8],
    ['particle_dust', 0xcbd5e1],
  ]) {
    allocFrame(name, 8, 8, (s) => {
      s.fillRect(1, 1, 6, 6, col);
      s.fillRect(2, 2, 3, 3, 0xffffff);
    });
  }

  const json = {
    frames,
    meta: {
      app: 'shadow-metroidvania-asset-builder',
      version: '1.0',
      image: 'characters.png',
      format: 'RGBA8888',
      size: { w: 512, h: 512 },
      scale: '1',
    },
  };

  return { png: atlas.toPNG(), json };
}

// ============================================================================
// 4. Parallax Background Strip Images (Seamless 2.5D Layers)
// ============================================================================
function buildParallaxImages() {
  // Sky & Golden Clouds (256x256)
  const sky = new PixelSurface(256, 256);
  for (let y = 0; y < 256; y++) {
    const t = y / 255;
    const r = Math.round(28 + t * 52);
    const g = Math.round(62 + t * 94);
    const b = Math.round(115 + t * 105);
    for (let x = 0; x < 256; x++) sky.setPixelRGBA(x, y, r, g, b, 255);
  }
  // Golden warm clouds (Hình 1 reference: "trời xanh, mây vàng")
  const clouds = [
    [40, 62, 26], [62, 58, 32], [86, 64, 22],
    [168, 92, 28], [192, 86, 36], [218, 94, 24],
  ];
  for (const [cx, cy, cr] of clouds) {
    sky.fillCircle(cx, cy + 4, cr, 0xf59e0b, 180);
    sky.fillCircle(cx, cy, cr, 0xfef3c7, 235);
  }

  // Distant Mountains (256x192)
  const mountains = new PixelSurface(256, 192);
  const peaks = [
    [0, 140], [42, 72], [88, 128], [140, 48], [196, 118], [230, 78], [256, 140],
  ];
  for (let x = 0; x < 256; x++) {
    let seg = 0;
    while (seg < peaks.length - 2 && x > peaks[seg + 1][0]) seg++;
    const [x0, y0] = peaks[seg];
    const [x1, y1] = peaks[seg + 1];
    const topY = Math.round(y0 + ((y1 - y0) * (x - x0)) / Math.max(1, x1 - x0));
    for (let y = topY; y < 192; y++) {
      const shade = (x - x0 < (x1 - x0) * 0.45 && y1 < y0) ? 0x475569 : 0x334155;
      mountains.setPixel(x, y, y < topY + 12 ? 0x94a3b8 : shade);
    }
  }

  // Near Pine/Vine Forest Silhouette (256x160)
  const forest = new PixelSurface(256, 160);
  forest.fillRect(0, 118, 256, 42, 0x14332b);
  for (let tx = 8; tx < 256; tx += 22) {
    const baseH = 54 + ((tx * 7) % 28);
    const top = 122 - baseH;
    for (let tier = 0; tier < 3; tier++) {
      const ty = top + tier * 16;
      for (let h = 0; h < 24; h++) {
        const half = Math.floor(h * 0.55) + 2;
        forest.fillRect(tx - half, ty + h, half * 2, 1, tier === 0 ? 0x1f513f : 0x14332b);
      }
    }
  }

  return {
    sky: sky.toPNG(),
    mountains: mountains.toPNG(),
    forest: forest.toPNG(),
  };
}

// ============================================================================
// 5. Four-Room Interconnected Tiled Map Generator (level1.json, 80x48 tiles)
// ============================================================================
function buildLevel1Json() {
  const W = 80;
  const H = 48;
  const ground = new Array(W * H).fill(0);
  const hazards = new Array(W * H).fill(0);
  const decor = new Array(W * H).fill(0);
  const spawns = [];
  let nextObjId = 1;

  const GID = {
    GRASS: 1,
    DIRT: 2,
    STONE: 3,
    VINE_BLOCK: 4,
    OBSIDIAN: 5,
    ONEWAY_WOOD: 6,
    ONEWAY_RUNE: 7,
    SPIKE: 8,
    FLOWER: 9,
    HANG_VINE: 10,
    SIGN: 11,
    PILLAR: 12,
    LANTERN: 13,
  };

  const setTile = (arr, x, y, gid) => {
    if (x >= 0 && x < W && y >= 0 && y < H) {
      arr[y * W + x] = gid;
    }
  };

  const fillTiles = (arr, x0, y0, x1, y1, gid) => {
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        setTile(arr, x, y, gid);
      }
    }
  };

  let coinIndex = 1;
  const addCoin = (tileX, tileY) => {
    const idStr = `coin_${String(coinIndex++).padStart(2, '0')}`;
    spawns.push({
      id: nextObjId++,
      name: idStr,
      type: 'Coin',
      x: tileX * 32 + 16,
      y: tileY * 32 + 16,
      width: 16,
      height: 16,
      rotation: 0,
      visible: true,
    });
  };

  const addSpawn = (name, type, tileX, tileY, properties = []) => {
    spawns.push({
      id: nextObjId++,
      name,
      type,
      x: tileX * 32 + 16,
      y: tileY * 32 + 16,
      width: 32,
      height: 32,
      rotation: 0,
      visible: true,
      properties,
    });
  };

  // Outer perimeter walls & ceiling
  fillTiles(ground, 0, 0, W - 1, 0, GID.STONE);
  fillTiles(ground, 0, 0, 0, H - 1, GID.STONE);
  fillTiles(ground, W - 1, 0, W - 1, H - 1, GID.STONE);

  // Tier separator between Upper Rooms (04 & 03: rows 0..23) and Lower Rooms (01 & 02: rows 24..47)
  // Leave vertical shaft open at cols 68..78 so Room 02 <-> Room 03 connects seamlessly!
  fillTiles(ground, 1, 22, 67, 24, GID.STONE);
  for (let x = 3; x <= 65; x += 5) setTile(decor, x, 25, GID.HANG_VINE);

  // ==========================================================================
  // ROOM 01 · THUNG LŨNG (Cols 1..39, Rows 25..47)
  // Continuous safe valley grass floor + floating vine ledges + coin arcs
  // ==========================================================================
  fillTiles(ground, 1, 44, 34, 44, GID.GRASS);
  fillTiles(ground, 1, 45, 39, 47, GID.DIRT);
  // Gentle step-up at exit of Room 01 (cols 32..39) leading to Room 02's level (row 40)
  fillTiles(ground, 32, 42, 35, 42, GID.GRASS);
  fillTiles(ground, 32, 43, 35, 44, GID.DIRT);
  fillTiles(ground, 35, 40, 39, 40, GID.GRASS);
  fillTiles(ground, 35, 41, 39, 44, GID.DIRT);

  setTile(decor, 6, 43, GID.SIGN);
  setTile(decor, 3, 43, GID.FLOWER);
  setTile(decor, 11, 43, GID.FLOWER);
  setTile(decor, 22, 43, GID.FLOWER);
  setTile(decor, 37, 39, GID.LANTERN);

  // PlayerSpawn on far left of Room 01
  addSpawn('PlayerSpawn', 'PlayerSpawn', 3, 42);

  // Floating vine-stone platforms (Hình 1 layout!)
  fillTiles(ground, 8, 41, 12, 41, GID.VINE_BLOCK);
  fillTiles(ground, 16, 38, 21, 38, GID.VINE_BLOCK);
  fillTiles(ground, 25, 36, 30, 36, GID.VINE_BLOCK);

  // First 6 main-path coins -> 6 * 20 = SCORE: 120 (exact Hình 1 score!)
  addCoin(9, 39);
  addCoin(11, 39);
  addCoin(14, 35); // Jump apex coin!
  addCoin(17, 36); // Two landing coins!
  addCoin(19, 36);
  addCoin(23, 34); // Jump apex to 3rd ledge!

  // Additional Room 01 guiding coins + lower-path safety coin ("trượt chân vẫn nhặt được 1 đồng")
  addCoin(26, 34);
  addCoin(28, 34);
  addCoin(18, 42); // Lower grassy recovery coin

  // Backtracking Dash Bonus Ledge high in Room 01 ("dùng cú lướt vừa luyện lấy xu cao đã bỏ lỡ")
  fillTiles(ground, 23, 32, 26, 32, GID.ONEWAY_WOOD); // Launch perch reachable from Platform 3
  fillTiles(ground, 11, 31, 15, 31, GID.VINE_BLOCK);  // 8-tile dash-jump gap to the left!
  addCoin(12, 29);
  addCoin(13, 29);
  addCoin(14, 29);

  // ==========================================================================
  // ROOM 02 · VÁCH ĐÁ (Cols 40..78, Rows 25..47)
  // Observe enemy separated from first landing, visible spike hazards, staggered one-way climb
  // ==========================================================================
  // Safe entry landing ledge (cols 40..45, row 40) separated by a clean 2-tile step from patrol plateau
  fillTiles(ground, 40, 40, 45, 40, GID.GRASS);
  fillTiles(ground, 40, 41, 78, 47, GID.STONE);
  setTile(decor, 42, 39, GID.SIGN);

  // Patrol Plateau #1 (cols 47..55, row 39) with solid stone lips keeping enemy away from entry
  fillTiles(ground, 47, 39, 55, 39, GID.VINE_BLOCK);
  fillTiles(ground, 47, 40, 55, 40, GID.STONE);
  addSpawn('EnemySpawn', 'EnemySpawn', 52, 37, [
    { name: 'patrolMinX', type: 'int', value: 48 * 32 },
    { name: 'patrolMaxX', type: 'int', value: 55 * 32 },
  ]);
  addCoin(49, 37);
  addCoin(53, 37);

  // Visible spike pit #1 (cols 56..58, spikes at row 40, clearly seen before jumping!)
  fillTiles(hazards, 56, 40, 58, 40, GID.SPIKE);
  addCoin(57, 36); // Jump arc guide over spikes

  // Patrol Plateau #2 (cols 59..68, row 39) + Safe Checkpoint before shaft!
  fillTiles(ground, 59, 39, 68, 39, GID.VINE_BLOCK);
  fillTiles(ground, 59, 40, 68, 40, GID.STONE);
  addSpawn('EnemySpawn', 'EnemySpawn', 62, 37, [
    { name: 'patrolMinX', type: 'int', value: 59 * 32 + 16 },
    { name: 'patrolMaxX', type: 'int', value: 65 * 32 },
  ]);
  addSpawn('Checkpoint', 'Checkpoint', 67, 37, [
    { name: 'roomId', type: 'int', value: 2 },
  ]);
  setTile(decor, 66, 38, GID.LANTERN);

  // Staggered One-Way Climbing Shaft (cols 69..78, rows 21..39)
  // Allows jumping UP through platforms AND dropping back down through staggered gaps!
  fillTiles(ground, 69, 40, 78, 40, GID.GRASS);
  fillTiles(ground, 70, 36, 74, 36, GID.ONEWAY_WOOD);
  addCoin(72, 34);
  fillTiles(ground, 74, 33, 78, 33, GID.ONEWAY_WOOD);
  addCoin(76, 31);
  fillTiles(ground, 69, 30, 73, 30, GID.ONEWAY_WOOD);
  addCoin(71, 28);
  fillTiles(ground, 74, 27, 78, 27, GID.ONEWAY_RUNE);
  addCoin(76, 25);
  fillTiles(ground, 69, 24, 73, 24, GID.ONEWAY_RUNE);
  addCoin(71, 22);

  // ==========================================================================
  // ROOM 03 · SƯỜN NÚI (Cols 40..78, Rows 1..21)
  // Run LEFT, practice Dashing across wide chasms, touch safe Checkpoint before Boss
  // ==========================================================================
  // Arrival landing ledge at right side of Room 03 (cols 73..78, row 21)
  fillTiles(ground, 73, 21, 78, 21, GID.STONE);
  setTile(decor, 75, 20, GID.LANTERN);

  // Take-off Ledge #1 (cols 65..70, row 19)
  fillTiles(ground, 65, 19, 70, 21, GID.STONE);
  addCoin(65, 17); // Coin at launch edge!

  // Chasm #1 (cols 60..64): 5-tile Dash/Long-Jump gap with lower safety floor & spikes at row 21
  fillTiles(hazards, 61, 21, 63, 21, GID.SPIKE);
  addCoin(62, 17);

  // Mid Mountain Ledge (cols 53..59, row 19)
  fillTiles(ground, 53, 19, 59, 21, GID.STONE);
  addCoin(59, 17); // Coin at landing edge!
  addCoin(58, 17);
  addSpawn('EnemySpawn', 'EnemySpawn', 56, 17, [
    { name: 'patrolMinX', type: 'int', value: 54 * 32 },
    { name: 'patrolMaxX', type: 'int', value: 58 * 32 + 16 },
  ]);
  addCoin(53, 17); // Coin at 2nd Dash launch edge!

  // Chasm #2 (cols 48..52): 5-tile Dash gap over mountain gorge!
  fillTiles(hazards, 49, 21, 51, 21, GID.SPIKE);
  addCoin(50, 17);

  // Pre-Boss Sanctuary Plateau (cols 40..47, row 19) — solid rock, outside Boss radius!
  fillTiles(ground, 40, 19, 47, 21, GID.STONE);
  addCoin(47, 17); // Landing coin!
  addSpawn('Checkpoint', 'Checkpoint', 43, 17, [
    { name: 'roomId', type: 'int', value: 3 },
  ]);
  setTile(decor, 45, 18, GID.LANTERN);
  setTile(decor, 41, 18, GID.PILLAR);
  setTile(decor, 41, 17, GID.PILLAR);

  // ==========================================================================
  // ROOM 04 · ĐỈNH NÚI (Cols 1..39, Rows 1..21)
  // Boss Arena: Entrance buffer, low obsidian floor to Dash, elevated ledges to Dodge
  // ==========================================================================
  // Continuous arena floor across cols 1..39, rows 19..21 (matches Room 03 exit height row 19!)
  fillTiles(ground, 1, 19, 39, 21, GID.OBSIDIAN);
  // Left arena wall buttress
  fillTiles(ground, 1, 1, 2, 21, GID.OBSIDIAN);
  // Framing ceiling archways leaving wide entrance opening at cols 38..40 (rows 13..18)
  fillTiles(ground, 38, 1, 40, 12, GID.OBSIDIAN);

  // Decorative sanctuary pillars & lanterns
  for (const px of [5, 14, 24, 34]) {
    setTile(decor, px, 18, GID.PILLAR);
    setTile(decor, px, 17, GID.PILLAR);
  }
  setTile(decor, 36, 18, GID.LANTERN);
  setTile(decor, 4, 18, GID.LANTERN);

  // Elevated one-way dodge platforms (3 tiles above floor -> row 16, leavingcols 33..39 clear entrance buffer!)
  fillTiles(ground, 6, 16, 10, 16, GID.ONEWAY_RUNE);
  fillTiles(ground, 17, 16, 22, 16, GID.ONEWAY_RUNE);
  fillTiles(ground, 28, 16, 32, 16, GID.ONEWAY_RUNE);

  // Shadow Boss Spawn in Room 04 with isBoss property!
  addSpawn('EnemySpawn', 'EnemySpawn', 16, 17, [
    { name: 'isBoss', type: 'bool', value: true },
    { name: 'arenaMinX', type: 'int', value: 4 * 32 },
    { name: 'arenaMaxX', type: 'int', value: 35 * 32 },
  ]);

  return {
    compressionlevel: -1,
    height: H,
    infinite: false,
    layers: [
      {
        data: decor,
        height: H,
        id: 1,
        name: 'Decor',
        opacity: 1,
        type: 'tilelayer',
        visible: true,
        width: W,
        x: 0,
        y: 0,
      },
      {
        data: ground,
        height: H,
        id: 2,
        name: 'Ground',
        opacity: 1,
        type: 'tilelayer',
        visible: true,
        width: W,
        x: 0,
        y: 0,
      },
      {
        data: hazards,
        height: H,
        id: 3,
        name: 'Hazards',
        opacity: 1,
        type: 'tilelayer',
        visible: true,
        width: W,
        x: 0,
        y: 0,
      },
      {
        draworder: 'topdown',
        id: 4,
        name: 'Spawns',
        objects: spawns,
        opacity: 1,
        type: 'objectgroup',
        visible: true,
        x: 0,
        y: 0,
      },
    ],
    nextlayerid: 5,
    nextobjectid: nextObjId,
    orientation: 'orthogonal',
    renderorder: 'right-down',
    tiledversion: '1.10.2',
    tileheight: 32,
    tilesets: [
      {
        columns: 8,
        firstgid: 1,
        image: 'terrain_extruded.png',
        imageheight: 68,
        imagewidth: 272,
        margin: 1,
        name: 'terrain',
        spacing: 2,
        tilecount: 16,
        tileheight: 32,
        tilewidth: 32,
        tiles: [
          { id: 0, properties: [{ name: 'collides', type: 'bool', value: true }] },
          { id: 1, properties: [{ name: 'collides', type: 'bool', value: true }] },
          { id: 2, properties: [{ name: 'collides', type: 'bool', value: true }] },
          { id: 3, properties: [{ name: 'collides', type: 'bool', value: true }] },
          { id: 4, properties: [{ name: 'collides', type: 'bool', value: true }] },
          { id: 5, properties: [{ name: 'oneWay', type: 'bool', value: true }] },
          { id: 6, properties: [{ name: 'oneWay', type: 'bool', value: true }] },
        ],
      },
    ],
    tilewidth: 32,
    type: 'map',
    version: '1.10',
    width: W,
  };
}

// ============================================================================
// 6. Chiptune Audio Sprite Synthesizer (game_audio.wav + game_audio.json)
// ============================================================================
function buildAudioSprite() {
  const sampleRate = 16000;
  const totalSeconds = 14.0;
  const totalSamples = Math.floor(sampleRate * totalSeconds);
  const pcm = new Float32Array(totalSamples);

  const osc = (type, phase) => {
    const p = phase - Math.floor(phase);
    if (type === 'square') return p < 0.5 ? 1 : -1;
    if (type === 'pulse25') return p < 0.25 ? 1 : -1;
    if (type === 'triangle') return 1 - 4 * Math.abs(Math.round(p - 0.25) - (p - 0.25));
    if (type === 'noise') return Math.sin(phase * 12989.3) * Math.cos(phase * 7823.1);
    return Math.sin(2 * Math.PI * p);
  };

  function renderTone(startSec, durSec, fn) {
    const s0 = Math.floor(startSec * sampleRate);
    const count = Math.floor(durSec * sampleRate);
    for (let i = 0; i < count && s0 + i < totalSamples; i++) {
      const t = i / sampleRate;
      const norm = t / durSec;
      pcm[s0 + i] += fn(t, norm);
    }
  }

  // 1) BGM Loop (0.00 -> 6.40s, 16-step minor adventure melody + bassline, 150 BPM -> 0.2s per 8th note = 32 steps)
  const melodyHz = [
    329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 440.0, 523.25,
    493.88, 392.0, 329.63, 293.66, 329.63, 392.0, 440.0, 392.0,
    329.63, 392.0, 493.88, 659.25, 587.33, 493.88, 440.0, 523.25,
    493.88, 440.0, 392.0, 369.99, 329.63, 293.66, 246.94, 293.66,
  ];
  const bassHz = [164.81, 164.81, 130.81, 146.83, 164.81, 164.81, 130.81, 123.47];
  for (let step = 0; step < 32; step++) {
    const st = step * 0.2;
    const f = melodyHz[step];
    const bf = bassHz[Math.floor(step / 4)];
    renderTone(st, 0.19, (t, n) => {
      const env = Math.min(1, t * 50) * Math.max(0, 1 - n * 0.85);
      return osc('pulse25', f * t) * 0.12 * env + osc('triangle', bf * t) * 0.14 * env;
    });
  }

  // 2) Coin pickup (6.60 -> 6.84s)
  renderTone(6.6, 0.08, (t, n) => osc('square', 987.77 * t) * 0.28 * (1 - n * 0.3));
  renderTone(6.68, 0.16, (t, n) => osc('square', 1318.51 * t) * 0.28 * (1 - n));

  // 3) Jump (7.00 -> 7.20s)
  renderTone(7.0, 0.2, (t, n) => {
    const f = 210 + n * n * 380;
    return osc('triangle', f * t) * 0.32 * (1 - n);
  });

  // 4) Dash (7.40 -> 7.62s)
  renderTone(7.4, 0.22, (t, n) => {
    const whoosh = osc('noise', t * 440) * 0.22 * (1 - n);
    const tone = osc('pulse25', (520 - n * 240) * t) * 0.16 * (1 - n);
    return whoosh + tone;
  });

  // 5) Sword Slash (7.80 -> 8.00s)
  renderTone(7.8, 0.2, (t, n) => {
    return (osc('noise', t * 650) * 0.25 + osc('triangle', (680 - n * 480) * t) * 0.18) * (1 - n);
  });

  // 6) Hit Enemy (8.20 -> 8.42s)
  renderTone(8.2, 0.22, (t, n) => {
    return (osc('square', (190 - n * 110) * t) * 0.3 + osc('noise', t * 280) * 0.2) * (1 - n);
  });

  // 7) Hit Boss (8.65 -> 8.95s)
  renderTone(8.65, 0.3, (t, n) => {
    return (osc('square', (145 - n * 70) * t) * 0.34 + osc('pulse25', 420 * t) * 0.18 * Math.exp(-n * 5)) * (1 - n * 0.85);
  });

  // 8) Player Hurt (9.15 -> 9.50s)
  renderTone(9.15, 0.35, (t, n) => {
    const stepF = n < 0.33 ? 290 : (n < 0.66 ? 210 : 140);
    return osc('square', stepF * t) * 0.3 * (1 - n * 0.7);
  });

  // 9) Boss Red Telegraph (9.70 -> 10.20s — exact 0.5s warning cue!)
  renderTone(9.7, 0.5, (t, n) => {
    const pulse = Math.sin(n * Math.PI * 10) > 0 ? 1 : 0.35;
    const f = 310 + n * 290;
    return osc('pulse25', f * t) * 0.26 * pulse;
  });

  // 10) Checkpoint Shrine Saved (10.40 -> 10.96s)
  const shrineNotes = [523.25, 659.25, 783.99, 1046.5];
  shrineNotes.forEach((f, idx) => {
    renderTone(10.4 + idx * 0.11, 0.22, (t, n) => osc('triangle', f * t) * 0.3 * (1 - n));
  });

  // 11) Game Over (11.15 -> 12.10s)
  [392.0, 349.23, 311.13, 261.63].forEach((f, idx) => {
    renderTone(11.15 + idx * 0.22, 0.25, (t, n) => osc('square', f * t) * 0.24 * (1 - n * 0.8));
  });

  // 12) Victory Fanfare (12.35 -> 13.75s)
  [
    [12.35, 0.15, 523.25],
    [12.51, 0.15, 659.25],
    [12.67, 0.15, 783.99],
    [12.84, 0.85, 1046.5],
  ].forEach(([st, dur, f]) => {
    renderTone(st, dur, (t, n) => (osc('pulse25', f * t) * 0.24 + osc('triangle', (f * 0.5) * t) * 0.18) * (1 - n * 0.7));
  });

  // Encode 16-bit Mono PCM WAV
  const dataBytes = totalSamples * 2;
  const wav = Buffer.alloc(44 + dataBytes);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(36 + dataBytes, 4);
  wav.write('WAVE', 8);
  wav.write('fmt ', 12);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); // PCM
  wav.writeUInt16LE(1, 22); // Mono
  wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(sampleRate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(dataBytes, 40);

  for (let i = 0; i < totalSamples; i++) {
    const clamped = Math.max(-0.95, Math.min(0.95, pcm[i]));
    wav.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }

  const spriteJson = {
    resources: ['assets/audio/game_audio.wav'],
    spritemap: {
      bgm_loop: { start: 0.0, end: 6.4, loop: true },
      coin: { start: 6.6, end: 6.84, loop: false },
      jump: { start: 7.0, end: 7.2, loop: false },
      dash: { start: 7.4, end: 7.62, loop: false },
      slash: { start: 7.8, end: 8.0, loop: false },
      hit_enemy: { start: 8.2, end: 8.42, loop: false },
      hit_boss: { start: 8.65, end: 8.95, loop: false },
      player_hurt: { start: 9.15, end: 9.5, loop: false },
      boss_telegraph: { start: 9.7, end: 10.2, loop: false },
      checkpoint: { start: 10.4, end: 10.96, loop: false },
      gameover: { start: 11.15, end: 12.1, loop: false },
      victory: { start: 12.35, end: 13.75, loop: false },
    },
  };

  return { wav, spriteJson };
}

// ============================================================================
// Execute Pipeline
// ============================================================================
function main() {
  const atlasDir = path.join(PUBLIC_ASSETS, 'atlas');
  const mapsDir = path.join(PUBLIC_ASSETS, 'maps');
  const audioDir = path.join(PUBLIC_ASSETS, 'audio');

  fs.mkdirSync(atlasDir, { recursive: true });
  fs.mkdirSync(mapsDir, { recursive: true });
  fs.mkdirSync(audioDir, { recursive: true });

  // 1. Atlas
  const { png: charsPng, json: charsJson } = buildCharactersAtlas();
  fs.writeFileSync(path.join(atlasDir, 'characters.png'), charsPng);
  fs.writeFileSync(path.join(atlasDir, 'characters.json'), JSON.stringify(charsJson));

  // 2. Extruded Tileset & Parallax Backgrounds
  const terrainSheet = buildTerrainTileset();
  fs.writeFileSync(path.join(mapsDir, 'terrain_extruded.png'), terrainSheet.toPNG());

  const parallax = buildParallaxImages();
  fs.writeFileSync(path.join(mapsDir, 'bg_sky.png'), parallax.sky);
  fs.writeFileSync(path.join(mapsDir, 'bg_mountains.png'), parallax.mountains);
  fs.writeFileSync(path.join(mapsDir, 'bg_forest.png'), parallax.forest);

  // 3. Tiled Map JSON
  const level1 = buildLevel1Json();
  fs.writeFileSync(path.join(mapsDir, 'level1.json'), JSON.stringify(level1));

  // 4. Audio Sprite
  const { wav, spriteJson } = buildAudioSprite();
  fs.writeFileSync(path.join(audioDir, 'game_audio.wav'), wav);
  fs.writeFileSync(path.join(audioDir, 'game_audio.json'), JSON.stringify(spriteJson, null, 2));

  console.log('[generate-assets] Generated all pixel-art, tilemap, and audio assets successfully.');
}

main();
