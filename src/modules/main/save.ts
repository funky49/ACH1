const SAVE_KEY = "adriatic-position";

export type SavedPosition = {
  map: string;
  x: number;
  y: number;
};

export function normalizeMapId(mapId: string | undefined | null): string {
  if (!mapId) return "lobby";
  return String(mapId).replace(/^map-/, "");
}

export function readSavedPosition(): SavedPosition | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedPosition;
    if (!parsed || typeof parsed.map !== "string") return null;
    if (typeof parsed.x !== "number" || typeof parsed.y !== "number") return null;
    return {
      map: normalizeMapId(parsed.map),
      x: parsed.x,
      y: parsed.y,
    };
  } catch {
    return null;
  }
}

export function writeSavedPosition(position: SavedPosition): void {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(
    SAVE_KEY,
    JSON.stringify({
      map: normalizeMapId(position.map),
      x: position.x,
      y: position.y,
    }),
  );
}
