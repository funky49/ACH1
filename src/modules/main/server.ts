import { defineModule } from "@rpgjs/common";
import { RpgServer } from "@rpgjs/server";
import { player } from "./player";
import {
  ArcadeShop,
  BoardwalkExit,
  BoardwalkLobbyReturn,
  BowlingExit,
  CasinoExit,
  CoastLabel,
  CoastLook,
  CoastReturn,
  HollyAnn,
  JitneyStop,
  Joanne,
  LobbyReturn,
  StreetExit,
  TableMarker,
  TOWNS,
  TownJitney,
  TownStub,
} from "./events";

const coastLabels = [
  { id: "brigantine", name: "Brigantine", x: 768, y: 160 },
  { id: "atlantic-city", name: "Atlantic City", x: 704, y: 512 },
  { id: "ventnor", name: "Ventnor", x: 704, y: 704 },
  { id: "margate", name: "Margate", x: 704, y: 896 },
  { id: "longport", name: "Longport", x: 704, y: 1120 },
  { id: "ocean-city", name: "Ocean City", x: 736, y: 1568 },
  { id: "sea-isle-city", name: "Sea Isle City", x: 768, y: 2048 },
  { id: "avalon", name: "Avalon", x: 736, y: 2496 },
  { id: "stone-harbor", name: "Stone Harbor", x: 736, y: 2752 },
  { id: "wildwood", name: "Wildwood", x: 704, y: 3168 },
  { id: "cape-may", name: "Cape May", x: 640, y: 3648 },
  { id: "pleasantville", name: "Pleasantville", x: 64, y: 544 },
  { id: "somers-point", name: "Somers Point", x: 64, y: 1600 },
  { id: "ocean", name: "Ocean", x: 1344, y: 768 },
  { id: "beach", name: "Beach", x: 1024, y: 832 },
  { id: "bay", name: "Bay", x: 576, y: 832 },
  { id: "bridge", name: "Bridge", x: 576, y: 576 },
  { id: "inlet", name: "Inlet", x: 832, y: 1344 },
];

export default defineModule<RpgServer>({
  player,
  maps: [
    {
      id: "lobby",
      events: [
        { id: "joanne", x: 336, y: 176, event: Joanne() },
        { id: "holly", x: 624, y: 240, event: HollyAnn() },
        { id: "to-casino", x: 64, y: 320, event: CasinoExit() },
        { id: "to-bowling", x: 736, y: 320, event: BowlingExit() },
        { id: "to-boardwalk", x: 240, y: 576, event: BoardwalkExit() },
        { id: "to-street", x: 560, y: 576, event: StreetExit() },
      ],
    },
    {
      id: "casino",
      events: [
        { id: "casino-lobby", x: 400, y: 576, event: LobbyReturn() },
        {
          id: "slots-cheap",
          x: 128,
          y: 160,
          event: TableMarker("Cheap slots", "Bet limits are not set yet.", "machine"),
        },
        {
          id: "slots-mid",
          x: 256,
          y: 160,
          event: TableMarker("Mid slots", "Bet limits are not set yet.", "machine"),
        },
        {
          id: "slots-high",
          x: 384,
          y: 160,
          event: TableMarker("High roller slots", "Bet limits are not set yet.", "machine"),
        },
        {
          id: "video-poker",
          x: 560,
          y: 160,
          event: TableMarker("Video poker", "The machine is marked. Not playable yet.", "machine"),
        },
        {
          id: "holdem",
          x: 192,
          y: 320,
          event: TableMarker("Texas Hold'em", "The table is marked. Not playable yet."),
        },
        {
          id: "blackjack",
          x: 368,
          y: 320,
          event: TableMarker("Blackjack", "The table is marked. Not playable yet."),
        },
        {
          id: "baccarat",
          x: 544,
          y: 320,
          event: TableMarker("Baccarat", "The table is marked. Not playable yet."),
        },
      ],
    },
    {
      id: "bowling",
      events: [
        { id: "bowling-lobby", x: 400, y: 576, event: LobbyReturn() },
        {
          id: "lane",
          x: 240,
          y: 220,
          event: TableMarker("Bowling lane", "Finger bowling is marked. Not playable yet.", "lane"),
        },
        {
          id: "arcade",
          x: 520,
          y: 220,
          event: TableMarker(
            "Arcade",
            "Match-3, solitaire, Sudoku, 2048, and the word game.",
            "machine",
          ),
        },
      ],
    },
    {
      id: "boardwalk",
      events: [
        { id: "boardwalk-lobby", x: 80, y: 80, event: BoardwalkLobbyReturn() },
        { id: "shop-match3", x: 352, y: 80, event: ArcadeShop("match3", "Match-3 shop", "shop-match3") },
        { id: "shop-solitaire", x: 864, y: 80, event: ArcadeShop("solitaire", "Solitaire shop", "shop-solitaire") },
        { id: "shop-sudoku", x: 1376, y: 80, event: ArcadeShop("sudoku", "Sudoku shop", "shop-sudoku") },
        { id: "shop-2048", x: 1888, y: 80, event: ArcadeShop("2048", "2048 shop", "shop-2048") },
        { id: "shop-word", x: 2400, y: 80, event: ArcadeShop("word", "Word shop", "shop-word") },
      ],
    },
    {
      id: "street",
      events: [
        { id: "street-lobby", x: 400, y: 576, event: LobbyReturn() },
        { id: "jitney", x: 400, y: 240, event: JitneyStop() },
        { id: "coast-look", x: 240, y: 240, event: CoastLook() },
      ],
    },
    {
      id: "coast",
      events: [
        { id: "coast-street", x: 768, y: 280, event: CoastReturn() },
        ...coastLabels.map((label) => ({
          id: `label-${label.id}`,
          x: label.x,
          y: label.y,
          event: CoastLabel(`label-${label.id}`),
        })),
      ],
    },
    ...TOWNS.map((town) => ({
      id: town.id,
      events: [
        { id: `${town.id}-name`, x: 320, y: 80, event: CoastLabel(`label-${town.id}`) },
        { id: `${town.id}-jitney`, x: 400, y: 240, event: TownJitney(town.name) },
        { id: `${town.id}-stub`, x: 240, y: 240, event: TownStub(town.name) },
      ],
    })),
  ],
});
