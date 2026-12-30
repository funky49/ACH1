import { readCash, writeCash, STARTING_CASH } from "./wallet";

const KEY = "adriatic-progress";

export const CARRY_LIMIT = 9;
export const STARTING_HEALTH = 10;

export type TreatId = "taffy" | "pretzel" | "scrapple";

export const TREATS: { id: TreatId; name: string; min: number; max: number }[] = [
  { id: "taffy", name: "Taffy", min: 10, max: 60 },
  { id: "pretzel", name: "Pretzels", min: 70, max: 250 },
  { id: "scrapple", name: "Scrapple", min: 300, max: 900 },
];

export const WEAPONS = [
  { rank: 1, name: "Ketchup", damage: 2 },
  { rank: 2, name: "Squeezable butter", damage: 3 },
  { rank: 3, name: "Cigarette butt", damage: 4 },
  { rank: 4, name: "Beer bottle", damage: 5 },
  { rank: 5, name: "Pool stick", damage: 6 },
];

export type FishCatch = { name: string; size: number; date: string };

export type Progress = {
  health: number;
  weaponRank: number;
  treats: Record<TreatId, number>;
  prices: Record<string, Record<TreatId, number>>;
  wins: number;
  fish: FishCatch[];
  treatDay: string;
  shoeTown: string;
  shoesFound: boolean;
  shoesDone: boolean;
  steakDone: boolean;
  hasSteak: boolean;
  pendingComp: null | { cash: number; treats: Record<TreatId, number> };
};

const emptyTreats = (): Record<TreatId, number> => ({ taffy: 0, pretzel: 0, scrapple: 0 });

function fresh(): Progress {
  return {
    health: STARTING_HEALTH,
    weaponRank: 1,
    treats: emptyTreats(),
    prices: {},
    wins: 0,
    fish: [],
    treatDay: "",
    shoeTown: "",
    shoesFound: false,
    shoesDone: false,
    steakDone: false,
    hasSteak: false,
    pendingComp: null,
  };
}

function canStore(): boolean {
  return typeof localStorage !== "undefined";
}

export function readProgress(): Progress {
  if (!canStore()) return fresh();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const next = fresh();
      writeProgress(next);
      return next;
    }
    const parsed = JSON.parse(raw) as Progress;
    return { ...fresh(), ...parsed, treats: { ...emptyTreats(), ...parsed.treats } };
  } catch {
    return fresh();
  }
}

export function writeProgress(progress: Progress): Progress {
  if (canStore()) localStorage.setItem(KEY, JSON.stringify(progress));
  return progress;
}

export function weapon() {
  const rank = readProgress().weaponRank;
  return WEAPONS.find((item) => item.rank === rank) ?? WEAPONS[0];
}

export function treatCount(progress = readProgress()): number {
  return TREATS.reduce((sum, treat) => sum + (progress.treats[treat.id] || 0), 0);
}

export function addTreat(id: TreatId, amount = 1): boolean {
  const progress = readProgress();
  if ((progress.treats[id] || 0) + amount > CARRY_LIMIT) return false;
  progress.treats[id] = (progress.treats[id] || 0) + amount;
  writeProgress(progress);
  return true;
}

export function rollPrices(placeId: string): Record<TreatId, number> {
  const progress = readProgress();
  const next = {} as Record<TreatId, number>;
  for (const treat of TREATS) {
    next[treat.id] = treat.min + Math.floor(Math.random() * (treat.max - treat.min + 1));
  }
  progress.prices[placeId] = next;
  writeProgress(progress);
  return next;
}

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export function beginningLoad(): void {
  writeCash(STARTING_CASH);
  const progress = readProgress();
  progress.health = STARTING_HEALTH;
  progress.weaponRank = 1;
  progress.treats = emptyTreats();
  progress.pendingComp = null;
  writeProgress(progress);
}
