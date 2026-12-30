import { type EventDefinition, RpgPlayer } from "@rpgjs/server";
import { readCash, writeCash } from "./wallet";
import {
  addTreat,
  beginningLoad,
  readProgress,
  rollPrices,
  today,
  TREATS,
  weapon,
  writeProgress,
  type TreatId,
} from "./progress";

export const TOWNS: { id: string; name: string; tileY: number }[] = [
  { id: "brigantine", name: "Brigantine", tileY: 4 },
  { id: "ventnor", name: "Ventnor", tileY: 14 },
  { id: "margate", name: "Margate", tileY: 17 },
  { id: "longport", name: "Longport", tileY: 20 },
  { id: "ocean-city", name: "Ocean City", tileY: 30 },
  { id: "sea-isle-city", name: "Sea Isle City", tileY: 40 },
  { id: "avalon", name: "Avalon", tileY: 50 },
  { id: "stone-harbor", name: "Stone Harbor", tileY: 56 },
  { id: "wildwood", name: "Wildwood", tileY: 63 },
  { id: "cape-may", name: "Cape May", tileY: 72 },
];

export const BUS_STOPS: { id: string; name: string }[] = [
  { id: "new-york-city", name: "New York City" },
  { id: "philadelphia", name: "Philadelphia" },
];

const AC_TILE_Y = 11;
const CAPE_TILE_Y = 72;

function talk(graphic: string, lines: string[]): EventDefinition {
  return {
    onInit() {
      this.setGraphic(graphic);
    },
    async onAction(player: RpgPlayer) {
      for (const line of lines) await player.showText(line);
    },
  };
}

function exitTo(mapId: string, x: number, y: number, graphic: string, label: string): EventDefinition {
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

function currentMapId(player: RpgPlayer): string {
  return String(player.getCurrentMap()?.id || "lobby").replace(/^map-/, "");
}

function fightChance(tileY: number): number {
  const dist = Math.min(Math.abs(tileY - AC_TILE_Y), Math.abs(tileY - CAPE_TILE_Y));
  if (dist <= 0) return 0;
  return Math.min(50, 20 + (dist - 1) * 10);
}

function makeFoes() {
  const count = Math.random() < 0.35 ? 2 : 1;
  return Array.from({ length: count }, () => {
    if (Math.random() < 0.5) return { name: "Wildfire", hp: 2, damage: 1 };
    return { name: "Jersey Devil", hp: 5, damage: 2 };
  });
}

async function openBattle(player: RpgPlayer, practice: boolean) {
  const progress = readProgress();
  const arms = weapon();
  const result = await player.gui("battle").open(
    {
      title: practice ? "Boxing gym" : "Fight",
      health: practice ? 10 : progress.health,
      weaponName: arms.name,
      weaponDamage: arms.damage,
      foes: makeFoes(),
    },
    { waitingAction: true, blockPlayerInput: true },
  ) as { result?: string; health?: number } | null;
  return result;
}

async function handleLoss(player: RpgPlayer) {
  const progress = readProgress();
  progress.pendingComp = { cash: readCash(), treats: { ...progress.treats } };
  progress.treats = { taffy: 0, pretzel: 0, scrapple: 0 };
  progress.health = 10;
  writeProgress(progress);
  writeCash(0);
  await player.showText("Mike the EMT takes you back to the hotel.");
  await player.changeMap("lobby", { x: 400, y: 420 });
}

export function Joanne(): EventDefinition {
  return talk("joanne", [
    "Joanne, front desk.",
    "Welcome back to The Adriatic. Your room is upstairs.",
  ]);
}

export function HollyAnn(): EventDefinition {
  return {
    onInit() {
      this.setGraphic("holly");
    },
    async onAction(player: RpgPlayer) {
      const progress = readProgress();
      await player.showText("Holly Ann, concierge.");
      if (progress.pendingComp) {
        const snap = progress.pendingComp;
        if (Math.random() < 0.5) {
          writeCash(snap.cash);
          progress.treats = { ...snap.treats };
          await player.showText("The casino comps everything you lost.");
        } else {
          beginningLoad();
          await player.showText("The casino gives you the beginning load again.");
          return;
        }
        progress.pendingComp = null;
        writeProgress(progress);
      }
      const choice = await player.showChoices("Concierge.", [
        { text: "Daily treat", value: "treat" },
        { text: "Miss America shoes", value: "shoes" },
        { text: "Cheesesteak", value: "steak" },
        { text: "Stay here", value: "stay" },
      ]);
      if (!choice || choice.value === "stay") return;
      if (choice.value === "treat") {
        const latest = readProgress();
        if (latest.treatDay === today()) {
          await player.showText("You already got today's treat.");
          return;
        }
        const treat = TREATS[Math.floor(Math.random() * TREATS.length)];
        if (!addTreat(treat.id)) {
          await player.showText("You are carrying 9 " + treat.name + ".");
          return;
        }
        const next = readProgress();
        next.treatDay = today();
        writeProgress(next);
        await player.showText("Holly Ann gives you " + treat.name + ".");
        return;
      }
      if (choice.value === "shoes") {
        const latest = readProgress();
        if (latest.shoesDone) {
          await player.showText("The shoes are already back.");
          return;
        }
        if (!latest.shoeTown) {
          const spots = TOWNS.filter((town) => Math.abs(town.tileY - AC_TILE_Y) >= 2);
          latest.shoeTown = spots[Math.floor(Math.random() * spots.length)].id;
          writeProgress(latest);
        }
        const town = TOWNS.find((item) => item.id === latest.shoeTown);
        if (latest.shoesFound) {
          latest.shoesDone = true;
          writeProgress(latest);
          const reward = TREATS[Math.floor(Math.random() * TREATS.length)];
          addTreat(reward.id);
          await player.showText("Miss America has her shoes. One " + reward.name + ".");
          return;
        }
        await player.showText("Find Miss America's shoes before the pageant. They are in " + (town?.name || "a shore town") + ".");
        return;
      }
      if (choice.value === "steak") {
        const latest = readProgress();
        if (latest.steakDone) {
          await player.showText("Miss America already has the cheesesteak.");
          return;
        }
        if (latest.hasSteak) {
          latest.steakDone = true;
          latest.hasSteak = false;
          writeProgress(latest);
          const reward = TREATS[Math.floor(Math.random() * TREATS.length)];
          addTreat(reward.id);
          await player.showText("Miss America has the cheesesteak. One " + reward.name + ".");
          return;
        }
        await player.showText("Miss America needs a cheesesteak from Philadelphia.");
      }
    },
  };
}

export function CasinoExit(): EventDefinition {
  return exitTo("casino", 400, 520, "door-casino", "Casino floor.");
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

export function SteelPierExit(): EventDefinition {
  return exitTo("steel-pier", 400, 360, "door-boardwalk", "Steel Pier.");
}

export function SteelPierReturn(): EventDefinition {
  return exitTo("boardwalk", 600, 420, "door-boardwalk", "Back to the Boardwalk.");
}

export function CasinoGame(game: string, title: string, graphic = "table", bet?: number): EventDefinition {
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
      await player.gui("arcade").open({ game, title }, { waitingAction: true, blockPlayerInput: true });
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
  return exitTo("coast", 640, 220, "door-street", "South Jersey map. Bridge lines show the connections.");
}

export function CoastReturn(): EventDefinition {
  return exitTo("street", 240, 280, "door-street", "Back to the street.");
}

async function openTrade(player: RpgPlayer, placeId: string, title: string) {
  const prices = rollPrices(placeId);
  const progress = readProgress();
  const result = await player.gui("trade").open(
    {
      title,
      cash: readCash(),
      treats: TREATS.map((treat) => ({
        id: treat.id,
        name: treat.name,
        price: prices[treat.id],
        have: progress.treats[treat.id] || 0,
      })),
    },
    { waitingAction: true, blockPlayerInput: true },
  ) as { cash?: number; treats?: Record<TreatId, number> } | null;
  if (!result) return;
  if (typeof result.cash === "number") writeCash(result.cash);
  if (result.treats) {
    const next = readProgress();
    next.treats = { ...next.treats, ...result.treats };
    writeProgress(next);
  }
}

export function TradeStand(placeId: string, title: string): EventDefinition {
  return {
    onInit() {
      this.setGraphic("table");
    },
    async onAction(player: RpgPlayer) {
      await openTrade(player, placeId, title);
    },
  };
}

async function jitneyTo(player: RpgPlayer, mapId: string, placeName: string, tileY: number | null) {
  const from = currentMapId(player);
  const fromX = player.x();
  const fromY = player.y();
  await player.showText("The jitney takes you toward " + placeName + ".");
  if (tileY != null && Math.random() * 100 < fightChance(tileY)) {
    await player.showText("Bad guys stop the jitney.");
    const fight = await openBattle(player, false);
    const progress = readProgress();
    if (fight?.result === "lose") {
      await handleLoss(player);
      return;
    }
    if (fight?.result === "run") {
      await player.showText("You run back to where you left.");
      await player.changeMap(from, { x: fromX, y: fromY });
      return;
    }
    if (typeof fight?.health === "number") {
      progress.health = fight.health;
    }
    progress.wins += 1;
    writeProgress(progress);
    await player.showText("Fight win recorded.");
  } else if (tileY != null && Math.random() < 0.1) {
    if (Math.random() < 0.5) {
      writeCash(readCash() + 20);
      await player.showText("Lucky find: $20.");
    } else {
      const treat = TREATS[Math.floor(Math.random() * TREATS.length)];
      if (addTreat(treat.id)) await player.showText("Lucky find: one " + treat.name + ".");
    }
  }
  await player.changeMap(mapId, { x: 400, y: 360 });
}

export function TownJitney(townName: string, townId: string): EventDefinition {
  return {
    onInit() {
      this.setGraphic("jitney");
    },
    async onAction(player: RpgPlayer) {
      const places = [
        { id: "lobby", name: "Atlantic City", tileY: AC_TILE_Y },
        ...TOWNS.filter((town) => town.id !== townId),
      ];
      const choice = await player.showChoices(townName + " jitney.", [
        ...places.map((place) => ({ text: place.name, value: place.id })),
        { text: "Stay here", value: "stay" },
      ]);
      if (!choice || choice.value === "stay") return;
      if (choice.value === "lobby") {
        await jitneyTo(player, "lobby", "Atlantic City", AC_TILE_Y);
        return;
      }
      const town = TOWNS.find((item) => item.id === choice.value);
      if (!town) return;
      await jitneyTo(player, town.id, town.name, town.tileY);
    },
  };
}

export function ShoeSpot(townId: string): EventDefinition {
  return {
    onInit() {
      this.setGraphic("door-street");
    },
    async onAction(player: RpgPlayer) {
      const progress = readProgress();
      if (progress.shoeTown !== townId || progress.shoesDone) {
        await player.showText("Nothing here.");
        return;
      }
      progress.shoesFound = true;
      writeProgress(progress);
      await player.showText("You found Miss America's shoes.");
    },
  };
}

export function CheesesteakStand(): EventDefinition {
  return talk("table", ["A Philadelphia counter.", "Use the concierge quest, then take the steak here."]);
}

export function SteakPickup(): EventDefinition {
  return {
    onInit() {
      this.setGraphic("table");
    },
    async onAction(player: RpgPlayer) {
      const progress = readProgress();
      if (progress.steakDone) {
        await player.showText("The cheesesteak is already delivered.");
        return;
      }
      progress.hasSteak = true;
      writeProgress(progress);
      await player.showText("You have a cheesesteak from Philadelphia.");
    },
  };
}

export function CouponDesk(placeName: string): EventDefinition {
  return talk("table", [
    placeName + " weapon desk.",
    "Upgrade coupons wait until performance rules are set.",
  ]);
}

export function BoxingGym(): EventDefinition {
  return {
    onInit() {
      this.setGraphic("machine");
    },
    async onAction(player: RpgPlayer) {
      await player.showText("Boxing gym. Practice fight. No risk.");
      const fight = await openBattle(player, true);
      if (fight?.result === "win") {
        const treat = TREATS[Math.floor(Math.random() * TREATS.length)];
        if (addTreat(treat.id)) await player.showText("Practice win. One " + treat.name + ".");
        else await player.showText("Practice win.");
        return;
      }
      await player.showText("Practice over. You keep your cash and treats.");
    },
  };
}

export function FishingSpot(): EventDefinition {
  return {
    onInit() {
      this.setGraphic("door-boardwalk");
    },
    async onAction(player: RpgPlayer) {
      const names = ["Bluefish", "Fluke", "Striped bass", "Sea robin"];
      const name = names[Math.floor(Math.random() * names.length)];
      const size = 8 + Math.floor(Math.random() * 28);
      const progress = readProgress();
      progress.fish.unshift({ name, size, date: today() });
      progress.fish = progress.fish.slice(0, 12);
      writeProgress(progress);
      await player.showText(name + ", " + size + " inches. " + today() + ".");
    },
  };
}

export function PierBoard(): EventDefinition {
  return {
    onInit() {
      this.setGraphic("table");
    },
    async onAction(player: RpgPlayer) {
      const progress = readProgress();
      await player.showText("Fight wins: " + progress.wins + ".");
      if (!progress.fish.length) {
        await player.showText("No fish recorded.");
        return;
      }
      for (const fish of progress.fish.slice(0, 5)) {
        await player.showText(fish.name + ", " + fish.size + " inches, " + fish.date + ".");
      }
    },
  };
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
        const choice = await player.showChoices("Jitney to a South Jersey town.", [
          ...TOWNS.map((town) => ({ text: town.name, value: town.id })),
          { text: "Stay here", value: "stay" },
        ]);
        if (!choice || choice.value === "stay") return;
        const town = TOWNS.find((item) => item.id === choice.value);
        if (!town) return;
        await jitneyTo(player, town.id, town.name, town.tileY);
        return;
      }
      if (mode.value === "bus") {
        const choice = await player.showChoices("Bus from the hotel.", [
          ...BUS_STOPS.map((stop) => ({ text: stop.name, value: stop.id })),
          { text: "Stay here", value: "stay" },
        ]);
        if (!choice || choice.value === "stay") return;
        const stop = BUS_STOPS.find((item) => item.id === choice.value);
        if (!stop) return;
        await player.showText("The bus takes you to " + stop.name + ".");
        await player.changeMap(stop.id, { x: 400, y: 360 });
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

export function BusReturn(placeName: string): EventDefinition {
  return {
    onInit() {
      this.setGraphic("jitney");
    },
    async onAction(player: RpgPlayer) {
      const choice = await player.showChoices("Bus back to Atlantic City.", [
        { text: "Atlantic City", value: "lobby" },
        { text: "Stay here", value: "stay" },
      ]);
      if (!choice || choice.value === "stay") return;
      await player.showText("The bus takes you back to the hotel.");
      await player.changeMap("lobby", { x: 400, y: 420 });
    },
  };
}
