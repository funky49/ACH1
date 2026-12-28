import { type EventDefinition, RpgPlayer } from "@rpgjs/server";
import { readCash, writeCash } from "./wallet";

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

export const BUS_STOPS: { id: string; name: string }[] = [
  { id: "new-york-city", name: "New York City" },
  { id: "philadelphia", name: "Philadelphia" },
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

export function CasinoGame(
  game: string,
  title: string,
  graphic = "table",
  bet?: number,
): EventDefinition {
  return {
    onInit() {
      this.setGraphic(graphic);
    },
    async onAction(player: RpgPlayer) {
      const cash = readCash();
      if (cash <= 0) {
        await player.showText("You're out of cash. You can keep walking the hotel.");
        return;
      }
      await player.showText(`${title}. Cash $${cash}.`);
      const result = await player.gui("casino").open(
        { game, title, money: cash, bet },
        { waitingAction: true, blockPlayerInput: true },
      ) as { money?: number } | null;
      if (result && typeof result.money === "number") writeCash(result.money);
      await player.showText(`Cash $${readCash()}.`);
    },
  };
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
    640,
    220,
    "door-street",
    "South Jersey map. Bridge lines show the connections.",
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
    `Postcard from ${townName}.`,
    "The jitney can take you back to Atlantic City.",
  ]);
}

async function travelTo(player: RpgPlayer, mapId: string, placeName: string, how: string) {
  await player.showText(`${how} to ${placeName}.`);
  await player.changeMap(mapId, { x: 400, y: 360 });
  await player.showText(`Postcard from ${placeName}.`);
}

async function choosePlace(
  player: RpgPlayer,
  prompt: string,
  places: { id: string; name: string }[],
) {
  const choice = await player.showChoices(prompt, [
    ...places.map((place) => ({ text: place.name, value: place.id })),
    { text: "Stay here", value: "stay" },
  ]);
  if (!choice || choice.value === "stay") return null;
  return places.find((place) => place.id === choice.value) ?? null;
}

export function HotelTravel(): EventDefinition {
  return {
    onInit() {
      this.setGraphic("jitney");
    },
    async onAction(player: RpgPlayer) {
      const mode = await player.showChoices("Hotel travel.", [
        { text: "Jitney", value: "jitney" },
        { text: "Bus", value: "bus" },
        { text: "Surf with Dougie", value: "dougie" },
        { text: "South Jersey map", value: "map" },
        { text: "Stay here", value: "stay" },
      ]);
      if (!mode || mode.value === "stay") {
        await player.showText("You stay at the hotel.");
        return;
      }
      if (mode.value === "map") {
        await player.showText("South Jersey map. Bridge lines show the connections.");
        await player.changeMap("coast", { x: 640, y: 220 });
        return;
      }
      if (mode.value === "jitney") {
        const town = await choosePlace(player, "Jitney to a South Jersey town.", TOWNS);
        if (!town) return;
        await travelTo(player, town.id, town.name, "The jitney takes you");
        return;
      }
      if (mode.value === "bus") {
        const stop = await choosePlace(player, "Bus from the hotel.", BUS_STOPS);
        if (!stop) return;
        await travelTo(player, stop.id, stop.name, "The bus takes you");
        return;
      }
      if (mode.value === "dougie") {
        const place = await choosePlace(player, "Surf with Dougie. Anywhere.", [
          ...TOWNS,
          ...BUS_STOPS,
        ]);
        if (!place) return;
        await travelTo(player, place.id, place.name, "Dougie takes you");
      }
    },
  };
}

export function CapeMayFerry(): EventDefinition {
  return talk("door-boardwalk", [
    "Cape May ferry to Delaware.",
    "Delaware is on the map. It is not a destination yet.",
  ]);
}

export function ReturnTravel(placeName: string): EventDefinition {
  return {
    onInit() {
      this.setGraphic("jitney");
    },
    async onAction(player: RpgPlayer) {
      await player.showText(`Postcard from ${placeName}.`);
      const choice = await player.showChoices("Return to the hotel in Atlantic City.", [
        { text: "Atlantic City", value: "lobby" },
        { text: "Stay here", value: "stay" },
      ]);
      if (!choice || choice.value === "stay") {
        await player.showText(`You stay in ${placeName}.`);
        return;
      }
      await player.changeMap("lobby", { x: 400, y: 420 });
    },
  };
}
