import { RpgPlayer, type RpgPlayerHooks } from "@rpgjs/server";
import { normalizeMapId, readSavedPosition, writeSavedPosition } from "./save";
import { readCash } from "./wallet";
import { readProgress, writeProgress } from "./progress";

function savePlayerPosition(player: RpgPlayer) {
  const map = player.getCurrentMap();
  if (!map) return;
  writeSavedPosition({
    map: normalizeMapId(map.id),
    x: player.x(),
    y: player.y(),
  });
}

export const player: RpgPlayerHooks = {
  async onConnected(player: RpgPlayer) {
    player.name = "Uncle Bill";
    player.setGraphic("hero");
    readCash();
    const saved = readSavedPosition();
    if (saved) {
      await player.changeMap(saved.map, { x: saved.x, y: saved.y });
      return;
    }
    await player.changeMap("lobby", {
      x: 400,
      y: 360,
    });
  },
  onJoinMap(player: RpgPlayer) {
    const mapId = normalizeMapId(player.getCurrentMap()?.id);
    const viewingCoast = mapId === "coast";
    player.through = viewingCoast;
    player.throughEvent = viewingCoast;
    player.setGraphic("hero");
    if (mapId === "lobby") {
      const progress = readProgress();
      if (progress.health < 10) {
        progress.health = 10;
        writeProgress(progress);
      }
    }
    savePlayerPosition(player);
  },
  onMove(player: RpgPlayer) {
    savePlayerPosition(player);
  },
  onInput(player: RpgPlayer, data) {
    const action = typeof data === "string" ? data : data?.action;
    if (action == "escape") {
      player.callMainMenu();
    }
    if (action === "action" && !(data as { interactedWithEvent?: boolean })?.interactedWithEvent) {
      const now = Date.now();
      if (now < nearbyLockUntil) return;
      nearbyLockUntil = now + 450;
      void useNearbyEvent(player, data);
    }
  },
};

let nearbyLockUntil = 0;

async function useNearbyEvent(player: RpgPlayer, data: unknown) {
  const map = player.getCurrentMap();
  if (!map) return;
  let nearest: { x: () => number; y: () => number; runHook: (name: string, args: unknown[]) => unknown } | null = null;
  let nearestDist = 72;
  for (const event of map.getEvents()) {
    const hooks = event as unknown as { onAction?: unknown; x: () => number; y: () => number; runHook: (name: string, args: unknown[]) => unknown };
    if (typeof hooks.onAction !== "function" && typeof (event as { runHook?: unknown }).runHook !== "function") continue;
    const dist = Math.hypot(event.x() - player.x(), event.y() - player.y());
    if (dist < nearestDist) {
      nearest = event as typeof nearest;
      nearestDist = dist;
    }
  }
  if (!nearest) return;
  const event = nearest as unknown as { onAction?: unknown; runHook: (name: string, args: unknown[]) => Promise<unknown> | unknown };
  if (typeof event.onAction !== "function") return;
  await event.runHook("onAction", [player, data]);
}
