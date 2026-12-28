import { RpgPlayer, type RpgPlayerHooks } from "@rpgjs/server";
import { normalizeMapId, readSavedPosition, writeSavedPosition } from "./save";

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
    savePlayerPosition(player);
  },
  onMove(player: RpgPlayer) {
    savePlayerPosition(player);
  },
  onInput(player: RpgPlayer, { action }) {
    if (action == "escape") {
      player.callMainMenu();
    }
  },
};
