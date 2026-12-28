import { type EventDefinition, RpgPlayer } from "@rpgjs/server";

export const TOWNS: { id: string; name: string }[] = [
  { id: "brigantine", name: "Brigantine" },
  { id: "ventnor", name: "Ventnor" },
  { id: "margate", name: "Margate" },
  { id: "longport", name: "Longport" },
  { id: "ocean-city", name: "Ocean City" },
  { id: "sea-isle-city", name: "Sea Isle City" },
  { id: "avalon", name: "Avalon" },
  { id: "stone-harbor", name: "Stone Harbor" },
  { id: "wildwood", name: "Wildwood" },
  { id: "cape-may", name: "Cape May" },
];

function talk(graphic: string, lines: string[]): EventDefinition {
  return {
    onInit() {
      this.setGraphic(graphic);
    },
    async onAction(player: RpgPlayer) {
      for (const line of lines) {
        await player.showText(line);
      }
    },
  };
}

function exitTo(
  mapId: string,
  x: number,
  y: number,
  graphic: string,
  label: string,
): EventDefinition {
  return {
    onInit() {
      this.setGraphic(graphic);
    },
    async onAction(player: RpgPlayer) {
      await player.showText(label);
      await player.changeMap(mapId, { x, y });
    },
  };
}

export function Joanne(): EventDefinition {
  return talk("joanne", [
    "Joanne, front desk.",
    "Welcome back to The Adriatic. Your room is upstairs.",
  ]);
}

export function HollyAnn(): EventDefinition {
  return talk("holly", [
    "Holly Ann, concierge.",
    "Daily check-in is with me.",
    "Casino, bowling alley, Boardwalk, and the street are off the lobby.",
  ]);
}

export function CasinoExit(): EventDefinition {
  return exitTo("casino", 400, 520, "door-casino", "Casino floor.");
}

export function BowlingExit(): EventDefinition {
  return exitTo("bowling", 400, 520, "door-bowling", "Bowling alley and arcade.");
}

export function BoardwalkExit(): EventDefinition {
  return exitTo("boardwalk", 80, 176, "door-boardwalk", "Boardwalk doors.");
}

export function StreetExit(): EventDefinition {
  return exitTo("street", 400, 520, "door-street", "Street doors.");
}

export function LobbyReturn(): EventDefinition {
  return exitTo("lobby", 400, 360, "door-lobby", "Back to the lobby.");
}

export function BoardwalkLobbyReturn(): EventDefinition {
  return exitTo("lobby", 240, 520, "door-lobby", "Back to the lobby.");
}

export function TableMarker(name: string, detail: string, graphic = "table"): EventDefinition {
  return talk(graphic, [name, detail]);
}

export function ArcadeShop(game: string, title: string, graphic: string): EventDefinition {
  return {
    onInit() {
      this.setGraphic(graphic);
    },
    async onAction(player: RpgPlayer) {
      await player.showText(`${title}.`);
      await player.gui("arcade").open(
        { game, title },
        { waitingAction: true, blockPlayerInput: true },
      );
    },
  };
}

export function CoastLabel(graphic: string): EventDefinition {
  return {
    onInit() {
      this.setGraphic(graphic);
    },
  };
}

export function CoastLook(): EventDefinition {
  return exitTo(
    "coast",
    768,
    200,
    "door-street",
    "Coast map. This shows the shoreline. Towns are reached by jitney.",
  );
}

export function CoastReturn(): EventDefinition {
  return exitTo("street", 240, 280, "door-street", "Back to the street.");
}

async function rideJitney(player: RpgPlayer, mapId: string, townName: string) {
  await player.showText("The jitney can take you there. The fare is not set yet.");
  await player.changeMap(mapId, { x: 400, y: 360 });
  await player.showText(`${townName}.`);
}

export function JitneyStop(): EventDefinition {
  return {
    onInit() {
      this.setGraphic("jitney");
    },
    async onAction(player: RpgPlayer) {
      const choice = await player.showChoices(
        "Atlantic City jitney. The fare is not set yet.",
        [
          ...TOWNS.map((town) => ({ text: town.name, value: town.id })),
          { text: "Stay here", value: "stay" },
        ],
      );
      if (!choice || choice.value === "stay") {
        await player.showText("You stay on the street.");
        return;
      }
      const town = TOWNS.find((entry) => entry.id === choice.value);
      if (!town) return;
      await rideJitney(player, town.id, town.name);
    },
  };
}

export function TownJitney(townName: string): EventDefinition {
  return {
    onInit() {
      this.setGraphic("jitney");
    },
    async onAction(player: RpgPlayer) {
      await player.showText(`${townName}.`);
      const choice = await player.showChoices(
        "Jitney back to Atlantic City. The fare is not set yet.",
        [
          { text: "Atlantic City", value: "street" },
          { text: "Stay here", value: "stay" },
        ],
      );
      if (!choice || choice.value === "stay") {
        await player.showText(`You stay in ${townName}.`);
        return;
      }
      await player.showText("The jitney can take you there. The fare is not set yet.");
      await player.changeMap("street", { x: 400, y: 360 });
    },
  };
}

export function TownStub(townName: string): EventDefinition {
  return talk("door-street", [
    townName,
    "This town is a stub for now.",
  ]);
}
