export const STAGE_TIME = 180_000;
export const BOSS_REWARD = 1_000;

// Each backdrop offset selects an existing landmark in the seamless panorama.
const sectors = [
  {
    name: "Earth Orbit",
    boss: "Mothership",
    frame: "boss",
    hp: 300,
    x: 0,
    y: 0,
  },
  {
    name: "Asteroid Belt",
    boss: "Iron Crusher",
    frame: "crusher",
    hp: 900,
    x: 1380,
    y: 0,
  },
  {
    name: "Frozen Nebula",
    boss: "Frost Reaper",
    frame: "reaper",
    hp: 1800,
    x: 0,
    y: 365,
  },
  {
    name: "Crimson Galaxy",
    boss: "Blood Titan",
    frame: "titan",
    hp: 3200,
    x: 120,
    y: 685,
  },
  {
    name: "Black Hole",
    boss: "Void Emperor",
    frame: "emperor",
    hp: 5000,
    x: 680,
    y: 360,
  },
] as const;
export const CAMPAIGN_LENGTH = sectors.length;

export class StageManager {
  readonly number: number;
  readonly sector: (typeof sectors)[number];
  readonly endless: boolean;
  readonly bossMax: number;
  readonly extraHp: number;
  readonly enemyDamage: number;
  readonly bossDamage: number;
  readonly speed: number;
  readonly density: number;
  elapsed = 0;
  private nextSpawn = 0;

  constructor(stage: number) {
    this.number = stage;
    this.sector = sectors[(stage - 1) % CAMPAIGN_LENGTH];
    const extra = Math.max(0, stage - CAMPAIGN_LENGTH);
    this.endless = extra > 0;
    this.bossMax = extra ? 5000 + 1500 * extra : this.sector.hp;
    this.extraHp = 2 * (stage - 1) + extra;
    this.enemyDamage = Math.ceil(stage / 2);
    this.bossDamage = 1 + Math.floor(stage / 2);
    this.speed = Math.min(1.4, 1 + (stage - 1) * 0.05);
    this.density = Math.min(2, 1 + (stage - 1) * 0.1);
  }

  get wave() {
    return Math.min(3, 1 + Math.floor(this.elapsed / 60_000));
  }

  get bossTime() {
    return this.elapsed >= STAGE_TIME;
  }

  get enemyHp() {
    return 1 + this.extraHp + Math.min(2, Math.floor(this.elapsed / 75_000));
  }

  spawnDue() {
    if (this.elapsed < this.nextSpawn) return false;
    const interval = this.bossTime
      ? 490
      : Math.max(220, 780 - this.elapsed * 0.0035);
    this.nextSpawn = this.elapsed + Math.max(145, interval / this.density);
    return true;
  }
}
