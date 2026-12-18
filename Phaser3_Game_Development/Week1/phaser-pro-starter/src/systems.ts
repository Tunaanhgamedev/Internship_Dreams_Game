import Phaser from "phaser";
export type Mode = "play" | "pause" | "cards" | "lost" | "clear" | "won";
type Events = {
  mode: Mode;
  score: number;
  hp: number;
  clock: number;
  level: number;
  boss: { hp: number; max: number; enraged: boolean };
  stage: { number: number; name: string; wave: number };
  evolution: string[];
};
const bus = new Phaser.Events.EventEmitter();
export function emit<K extends keyof Events>(key: K, value: Events[K]) {
  bus.emit(key, value);
}
export function listen<K extends keyof Events>(
  s: Phaser.Scene,
  key: K,
  fn: (value: Events[K]) => void,
) {
  bus.on(key, fn);
  s.events.once("shutdown", () => bus.off(key, fn));
}
export function best(score = 0) {
  try {
    const record = Math.max(
      score,
      Number(localStorage.getItem("astroBest")) || 0,
    );
    localStorage.setItem("astroBest", String(record));
    return record;
  } catch {
    return score;
  }
}
let ctx: AudioContext | undefined;
export let muted = false;
export function toggle() {
  muted = !muted;
  tone(660);
}
export function tone(freq: number, duration = 0.09) {
  if (muted || !globalThis.AudioContext) return;
  ctx ??= new AudioContext();
  const o = ctx.createOscillator(),
    g = ctx.createGain();
  o.type = "triangle";
  o.frequency.value = freq;
  o.frequency.exponentialRampToValueAtTime(
    freq * 0.45,
    ctx.currentTime + duration,
  );
  g.gain.value = 0.065;
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + duration);
}
export type Ship = Phaser.Physics.Arcade.Sprite;
export class Pool<T extends Ship = Ship> extends Phaser.Physics.Arcade.Group {
  constructor(s: Phaser.Scene, frame: string, count: number) {
    super(s.physics.world, s, { maxSize: count });
    this.createMultiple({
      key: "atlas",
      frame,
      quantity: count,
      active: false,
      visible: false,
    });
    for (const item of this.getChildren())
      (item as Phaser.Physics.Arcade.Sprite).disableBody(true, true);
  }
  take(x: number, y: number) {
    const item = this.getFirstDead(false) as T | null;
    return item?.enableBody(true, x, y, true, true);
  }
  get items() {
    return this.getChildren() as T[];
  }
}
