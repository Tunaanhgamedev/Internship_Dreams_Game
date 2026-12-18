export const upgrades = [
  ["Twin Cannons", "+1 shot per volley", 4],
  ["Rapid Fire", "+20% fire rate", 8],
  ["Armor Piercing", "+1 damage per hit", Infinity],
  ["Power Core", "+1 max HP and full heal", Infinity],
  ["Thrusters", "+15% flight speed", 4],
  ["Overdrive", "+50% damage for 20s", Infinity],
] as const;

export const recipes = [
  {
    name: "Echo Barrage",
    needs: [
      [0, 2],
      [1, 2],
    ],
    effect: "Every 4th volley repeats",
  },
  {
    name: "Plasma Cannon",
    needs: [
      [2, 3],
      [0, 2],
    ],
    effect: "Center shot pierces 2 more targets",
  },
  {
    name: "Energy Shield",
    needs: [
      [3, 2],
      [4, 2],
    ],
    effect: "Blocks one hit every 20s",
  },
  {
    name: "Lightning Core",
    needs: [
      [1, 3],
      [2, 3],
    ],
    effect: "Every 6th volley chains lightning",
  },
] as const;

export class EvolutionSystem {
  readonly ranks: number[];
  readonly active = new Set<string>();
  shieldReady = 0;
  overdriveUntil = 0;
  volleys = 0;
  echoAt = Infinity;

  constructor(ranks: number[]) {
    this.ranks = ranks.slice();
    this.unlock();
  }

  get level() {
    return 1 + this.ranks.reduce((total, n) => total + n, 0);
  }
  get guns() {
    return 1 + this.ranks[0];
  }
  get rate() {
    return Math.max(65, 260 / 1.2 ** this.ranks[1]);
  }
  get damage() {
    return 1 + this.ranks[2];
  }
  get maxHp() {
    return 5 + this.ranks[3];
  }
  get speed() {
    return 270 * 1.15 ** this.ranks[4];
  }

  choices() {
    const ids = [0, 1, 2, 3, 4].filter((i) => this.ranks[i] < upgrades[i][2]);
    if (ids.length < 3) ids.push(5);
    return ids;
  }

  upgrade(id: number, now: number) {
    this.ranks[id]++;
    if (id === 5)
      this.overdriveUntil = Math.max(now, this.overdriveUntil) + 20_000;
    return this.unlock();
  }

  private unlock() {
    const newlyActive: string[] = [];
    for (const { name, needs } of recipes) {
      if (this.active.has(name) || !needs.every(([i, n]) => this.ranks[i] >= n))
        continue;
      this.active.add(name);
      newlyActive.push(name);
    }
    return newlyActive;
  }

  hasShield(now: number) {
    return this.active.has("Energy Shield") && now >= this.shieldReady;
  }
}
