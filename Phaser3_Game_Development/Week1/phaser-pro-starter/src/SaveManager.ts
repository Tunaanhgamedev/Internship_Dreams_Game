import { upgrades } from "./EvolutionSystem";
import { BOSS_REWARD } from "./StageManager";

const KEY = "astroSaveV1";
// Only store the start of a stage. Stats and evolutions derive from card ranks.
export type Checkpoint = {
  stage: number;
  score: number;
  ranks: number[];
};

export function freshRun(): Checkpoint {
  return { stage: 1, score: 0, ranks: upgrades.map(() => 0) };
}

export function threshold(level: number) {
  return 100 + (level - 1) * 50 + 15 * (level * (level + 1) - 2);
}

function valid(value: Checkpoint) {
  const { stage, score, ranks } = value;
  if (
    !Number.isSafeInteger(stage) ||
    stage < 1 ||
    !Number.isSafeInteger(score) ||
    score % 10 !== 0 ||
    !Array.isArray(ranks) ||
    ranks.length !== upgrades.length ||
    !ranks.every(
      (n, i) => Number.isSafeInteger(n) && n >= 0 && n <= upgrades[i][2],
    )
  )
    return false;
  const xp = score - (stage - 1) * BOSS_REWARD;
  const level = 1 + ranks.reduce((total, n) => total + n, 0);
  return (
    xp >= (level === 1 ? 0 : threshold(level - 1)) && xp < threshold(level)
  );
}

// Keep retries and the menu working even if the browser blocks storage.
let unsaved: Checkpoint | undefined;
export function loadCheckpoint(): Checkpoint | undefined {
  if (unsaved) return unsaved;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    return data && valid(data) ? data : undefined;
  } catch {
    return;
  }
}

export function saveCheckpoint(data: Checkpoint) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    unsaved = undefined;
  } catch {
    // A full quota can leave a readable but stale checkpoint in storage.
    unsaved = data;
  }
}
