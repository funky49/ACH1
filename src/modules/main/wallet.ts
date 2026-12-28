const WALLET_KEY = "adriatic-wallet";
const SCORE_KEY = "adriatic-high-scores";

export const STARTING_CASH = 1000;

export type HighScores = Record<string, number>;

function canStore(): boolean {
  return typeof localStorage !== "undefined";
}

export function readCash(): number {
  if (!canStore()) return STARTING_CASH;
  const raw = localStorage.getItem(WALLET_KEY);
  if (raw == null) {
    writeCash(STARTING_CASH);
    return STARTING_CASH;
  }
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) {
    writeCash(STARTING_CASH);
    return STARTING_CASH;
  }
  return Math.floor(value);
}

export function writeCash(amount: number): number {
  const next = Math.max(0, Math.floor(amount));
  if (canStore()) localStorage.setItem(WALLET_KEY, String(next));
  return next;
}

export function readHighScores(): HighScores {
  if (!canStore()) return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(SCORE_KEY) || "{}") as HighScores;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function recordHighScore(game: string, score: number): number {
  const scores = readHighScores();
  const next = Math.max(scores[game] || 0, Math.floor(score));
  scores[game] = next;
  if (canStore()) localStorage.setItem(SCORE_KEY, JSON.stringify(scores));
  return next;
}
